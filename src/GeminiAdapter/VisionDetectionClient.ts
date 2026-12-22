import { GeminiLive, type LiveTool } from '@codingpheonix/gemini-live-wrapper';
import {
  toBase64Frame,
  validateVisualIdentification,
  type VisualIdentificationInput,
} from '../utils/videoFrame';

export interface VisionToolOptions {
  onIdentified: (plantName: 'Potato', diseaseName: 'Early Blight' | 'Late Blight') => void | Promise<void>;
  onOutOfScope: (message: string) => void;
}

export function createVisionIdentificationTools(options: VisionToolOptions): LiveTool[] {
  return [
    {
      name: 'submit_plant_disease_identification',
      description:
        'Submits the visual identification result from camera video frames. Only Potato with Early Blight or Late Blight is accepted; any other plant or disease must set identified=false.',
      parameters: {
        type: 'OBJECT',
        properties: {
          identified: {
            type: 'boolean',
            description: 'True only if the plant is Potato and the disease is Early Blight or Late Blight; otherwise false.',
          },
          plantName: {
            type: 'string',
            description: 'Identified plant name ("Potato" when identified, or "Unknown").',
          },
          diseaseName: {
            type: 'string',
            description: 'Identified disease name ("Early Blight" or "Late Blight" when identified, or "Out of scope").',
          },
          reason: {
            type: 'string',
            description: 'Explanation when the plant/disease is not identified or out of scope.',
          },
        },
        required: ['identified', 'plantName', 'diseaseName'],
      },
      handler: async (args: VisualIdentificationInput) => {
        const validation = validateVisualIdentification(args);

        if (!validation.accepted || !validation.plantName || !validation.diseaseName) {
          options.onOutOfScope(validation.message);
          return {
            status: 'out_of_scope',
            identified: false,
            message: validation.message,
          };
        }

        await options.onIdentified(validation.plantName, validation.diseaseName);
        return {
          status: 'accepted',
          identified: true,
          plantName: validation.plantName,
          diseaseName: validation.diseaseName,
          message: validation.message,
        };
      },
    },
  ];
}

export class VisionDetectionClient {
  private geminiLive: GeminiLive | null = null;
  private readonly backendUrl: string;
  private readonly userId: string;
  private hasTriggeredInitialAnalysis = false;

  public onStatusChange?: (status: string, details?: any) => void;
  public onIdentified?: (plantName: 'Potato', diseaseName: 'Early Blight' | 'Late Blight') => void | Promise<void>;
  public onOutOfScope?: (message: string) => void;
  public onError?: (message: string) => void;

  constructor(
    backendUrl: string = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000',
    userId: string
  ) {
    if (!userId?.trim()) {
      throw new Error('userId is required to initialize VisionDetectionClient');
    }
    this.backendUrl = backendUrl;
    this.userId = userId;
  }

  async connect(): Promise<void> {
    this.hasTriggeredInitialAnalysis = false;

    const tokenRes = await fetch(`${this.backendUrl}/api/live/token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: this.userId, mode: 'vision_scan' }),
    });

    if (!tokenRes.ok) {
      const errData = await tokenRes.json().catch(() => ({}));
      throw new Error(errData.error || `Failed to fetch vision ephemeral token: ${tokenRes.statusText}`);
    }

    const { token, model, systemPrompt } = await tokenRes.json();

    const tools = createVisionIdentificationTools({
      onIdentified: async (plantName, diseaseName) => {
        await this.onIdentified?.(plantName, diseaseName);
      },
      onOutOfScope: (message) => {
        this.onOutOfScope?.(message);
      },
    });

    this.geminiLive = new GeminiLive(
      '',
      model || 'gemini-3.1-flash-live-preview',
      true,
      token,
      systemPrompt,
      tools,
      true,
      false,
      true
    );

    this.geminiLive.onStatusChange = (status, details) => {
      this.onStatusChange?.(status, details);
      if (status === 'Error') {
        this.onError?.('Live vision connection encountered an error.');
      }
    };

    this.geminiLive.connect();
  }

  get isConnected(): boolean {
    return Boolean(this.geminiLive?.isConnected);
  }

  sendVideoFrame(frame: string | ArrayBuffer | Uint8Array, mimeType: string = 'image/jpeg'): void {
    if (!this.geminiLive?.isConnected) return;
    this.geminiLive.sendVideo(toBase64Frame(frame), mimeType);
  }

  requestLeafIdentification(force: boolean = false): void {
    if (!this.geminiLive?.isConnected) return;
    if (!force && this.hasTriggeredInitialAnalysis) return;

    this.hasTriggeredInitialAnalysis = true;
    this.geminiLive.sendText(
      '[SYSTEM EVENT]: Evaluate the incoming camera video frames of the plant leaf now. ' +
        'Remember: you must ONLY identify Potato with Early Blight or Late Blight and call ' +
        '"submit_plant_disease_identification" with JSON { identified, plantName, diseaseName, reason }. ' +
        'For any other plant, healthy leaf, or other disease, respond that it is not identified and currently out of scope and set identified=false.'
    );
  }

  disconnect(): void {
    if (this.geminiLive) {
      this.geminiLive.disconnect();
      this.geminiLive = null;
    }
    this.hasTriggeredInitialAnalysis = false;
  }
}
