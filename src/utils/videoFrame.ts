export interface VisionConfigResponse {
  videoDetection?: boolean;
  rawDefined?: boolean;
}

export interface VisualIdentificationInput {
  identified?: boolean;
  plantName?: string;
  diseaseName?: string;
  reason?: string;
}

export interface VisualIdentificationValidation {
  accepted: boolean;
  plantName?: 'Potato';
  diseaseName?: 'Early Blight' | 'Late Blight';
  message: string;
}

export const OUT_OF_SCOPE_MESSAGE =
  'Not identified and currently out of scope. This scanner only supports Potato plants with Early Blight or Late Blight.';

const SUPPORTED_PLANT = 'potato';
const SUPPORTED_DISEASES: Record<string, 'Early Blight' | 'Late Blight'> = {
  'early blight': 'Early Blight',
  early_blight: 'Early Blight',
  'late blight': 'Late Blight',
  late_blight: 'Late Blight',
};

/**
 * Converts a raw ArrayBuffer, Uint8Array, or base64 string into a base64 string.
 * Required because @codingpheonix/gemini-live-wrapper calls `frame.toString('base64')`,
 * which only produces base64 in browsers when `frame` is already a base64 string.
 */
export function toBase64Frame(frame: string | ArrayBuffer | Uint8Array): string {
  if (typeof frame === 'string') {
    const commaIdx = frame.indexOf(',');
    return frame.startsWith('data:') && commaIdx !== -1 ? frame.slice(commaIdx + 1) : frame;
  }

  const bytes = frame instanceof Uint8Array ? frame : new Uint8Array(frame);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const chunk = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...chunk);
  }
  return btoa(binary);
}

/**
 * Determines whether camera-based visual detection is enabled.
 * Priority: explicit frontend env (`VIDEO_DETECTION`), then backend `/api/live/config`, else `false`.
 */
export function resolveVideoDetectionEnabled(
  frontendEnv?: string,
  backendConfig?: VisionConfigResponse | null
): boolean {
  const normalizedFrontend = (frontendEnv || '').trim().toLowerCase();
  if (normalizedFrontend === 'true') {
    return true;
  }
  if (normalizedFrontend === 'false') {
    return false;
  }
  if (backendConfig?.rawDefined) {
    return Boolean(backendConfig.videoDetection);
  }
  return Boolean(backendConfig?.videoDetection);
}

/**
 * Strictly enforces the 1-plant (Potato) / 2-disease (Early Blight, Late Blight) recognition scope.
 */
export function validateVisualIdentification(
  input: VisualIdentificationInput
): VisualIdentificationValidation {
  if (input.identified === false) {
    return {
      accepted: false,
      message: input.reason?.trim() || OUT_OF_SCOPE_MESSAGE,
    };
  }

  const normalizedPlant = (input.plantName || '').trim().toLowerCase();
  const normalizedDiseaseKey = (input.diseaseName || '').trim().toLowerCase();
  const canonicalDisease = SUPPORTED_DISEASES[normalizedDiseaseKey];

  if (normalizedPlant !== SUPPORTED_PLANT || !canonicalDisease) {
    return {
      accepted: false,
      message: input.reason?.trim() || OUT_OF_SCOPE_MESSAGE,
    };
  }

  return {
    accepted: true,
    plantName: 'Potato',
    diseaseName: canonicalDisease,
    message: `Identified Potato with ${canonicalDisease}.`,
  };
}
