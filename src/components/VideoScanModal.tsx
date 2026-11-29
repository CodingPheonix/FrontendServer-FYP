import { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, AlertCircle, CheckCircle2, Loader2, RefreshCw, Sparkles } from 'lucide-react';
import { VisionDetectionClient } from '../GeminiAdapter/VisionDetectionClient';

interface VideoScanModalProps {
  isOpen: boolean;
  backendUrl: string;
  userId: string;
  onClose: () => void;
  onSessionCreated: (sessionId: string) => void;
}

const FRAME_INTERVAL_MS = 1000;
const INITIAL_SCAN_DELAY_MS = 1500;
const MAX_FRAME_WIDTH = 640;

export default function VideoScanModal({
  isOpen,
  backendUrl,
  userId,
  onClose,
  onSessionCreated,
}: VideoScanModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const clientRef = useRef<VisionDetectionClient | null>(null);
  const intervalRef = useRef<number | null>(null);
  const initialTimerRef = useRef<number | null>(null);
  const isCreatingRef = useRef(false);
  const onSessionCreatedRef = useRef(onSessionCreated);
  onSessionCreatedRef.current = onSessionCreated;

  const [connectionStatus, setConnectionStatus] = useState<string>('Starting camera...');
  const [cameraReady, setCameraReady] = useState(false);
  const [scanFeedback, setScanFeedback] = useState<string>(
    'Point your camera at a Potato leaf (Early Blight or Late Blight supported).'
  );
  const [outOfScopeMessage, setOutOfScopeMessage] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [identifiedResult, setIdentifiedResult] = useState<{
    plantName: string;
    diseaseName: string;
  } | null>(null);
  const [isCreatingSession, setIsCreatingSession] = useState(false);

  const cleanupResources = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (initialTimerRef.current !== null) {
      window.clearTimeout(initialTimerRef.current);
      initialTimerRef.current = null;
    }
    if (clientRef.current) {
      clientRef.current.disconnect();
      clientRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const captureAndSendFrame = () => {
    const video = videoRef.current;
    const client = clientRef.current;
    if (!video || !client || !client.isConnected) return;
    if (video.readyState < 2 || video.videoWidth === 0 || video.videoHeight === 0) return;

    if (!canvasRef.current) {
      canvasRef.current = document.createElement('canvas');
    }
    const canvas = canvasRef.current;
    const scale = Math.min(1, MAX_FRAME_WIDTH / video.videoWidth);
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.8);
    client.sendVideoFrame(jpegDataUrl, 'image/jpeg');
  };

  const startSessionFromIdentification = useCallback(
    async (plantName: 'Potato', diseaseName: 'Early Blight' | 'Late Blight') => {
      if (isCreatingRef.current) return;
      isCreatingRef.current = true;
      setIsCreatingSession(true);
      setOutOfScopeMessage('');
      setErrorMessage('');
      setIdentifiedResult({ plantName, diseaseName });
      setScanFeedback(`Identified ${plantName} (${diseaseName}). Creating consultation session...`);

      cleanupResources();

      try {
        let resolvedPlant = plantName;
        let resolvedDisease = diseaseName;

        // Align with DB canonical names when Crop/Disease records exist
        try {
          const checkRes = await fetch(
            `${backendUrl}/api/sessions/check?plantName=${encodeURIComponent(plantName)}&diseaseName=${encodeURIComponent(diseaseName)}`
          );
          if (checkRes.ok) {
            const checkData = await checkRes.json();
            if (checkData.found) {
              resolvedPlant = checkData.crop?.name || plantName;
              resolvedDisease = checkData.disease?.name || diseaseName;
            }
          }
        } catch {
          // Proceed with validated canonical names if /check cannot be reached
        }

        const newSessionId = crypto.randomUUID();
        const startRes = await fetch(`${backendUrl}/api/sessions/start`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId,
            sessionId: newSessionId,
            initialData: {
              plantName: resolvedPlant,
              diseaseName: resolvedDisease,
            },
          }),
        });

        if (!startRes.ok) {
          const startErr = await startRes.json().catch(() => ({}));
          throw new Error(startErr.error || 'Failed to initialize session');
        }

        onSessionCreatedRef.current(newSessionId);
      } catch (err: any) {
        isCreatingRef.current = false;
        setIsCreatingSession(false);
        setIdentifiedResult(null);
        setErrorMessage(err?.message || 'Failed to start session after identification.');
      }
    },
    [backendUrl, userId]
  );

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    isCreatingRef.current = false;
    setCameraReady(false);
    setErrorMessage('');
    setOutOfScopeMessage('');
    setIdentifiedResult(null);
    setIsCreatingSession(false);
    setConnectionStatus('Starting camera...');
    setScanFeedback('Point your camera at a Potato leaf (Early Blight or Late Blight supported).');

    const startVisionScan = async () => {
      try {
        let stream: MediaStream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: 'environment',
              width: { ideal: 640 },
              height: { ideal: 480 },
            },
          });
        } catch {
          stream = await navigator.mediaDevices.getUserMedia({ video: true });
        }

        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        mediaStreamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        setCameraReady(true);
        setConnectionStatus('Connecting to Gemini Vision...');

        const client = new VisionDetectionClient(backendUrl, userId);
        clientRef.current = client;

        client.onStatusChange = (status) => {
          if (cancelled) return;
          setConnectionStatus(status);

          if (status === 'Connected') {
            setScanFeedback('Camera live. Streaming leaf frames to Gemini for identification...');
            if (intervalRef.current === null) {
              intervalRef.current = window.setInterval(captureAndSendFrame, FRAME_INTERVAL_MS);
            }
            if (initialTimerRef.current === null) {
              initialTimerRef.current = window.setTimeout(() => {
                captureAndSendFrame();
                client.requestLeafIdentification(false);
              }, INITIAL_SCAN_DELAY_MS);
            }
          }
        };

        client.onIdentified = async (plantName, diseaseName) => {
          if (cancelled) return;
          await startSessionFromIdentification(plantName, diseaseName);
        };

        client.onOutOfScope = (message) => {
          if (cancelled || isCreatingRef.current) return;
          setOutOfScopeMessage(message);
          setScanFeedback('Not identified / out of scope. Adjust the leaf and tap Identify Leaf.');
        };

        client.onError = (message) => {
          if (cancelled) return;
          setErrorMessage(message);
        };

        await client.connect();
      } catch (err: any) {
        if (!cancelled) {
          setErrorMessage(
            err?.message || 'Unable to access camera or connect to Gemini Vision. Check camera permissions.'
          );
          setConnectionStatus('Unavailable');
        }
      }
    };

    startVisionScan();

    return () => {
      cancelled = true;
      cleanupResources();
    };
  }, [isOpen, backendUrl, userId, startSessionFromIdentification]);

  if (!isOpen) return null;

  const handleManualIdentify = () => {
    setOutOfScopeMessage('');
    setErrorMessage('');
    captureAndSendFrame();
    clientRef.current?.requestLeafIdentification(true);
    setScanFeedback('Analyzing current leaf frame...');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-[#0a2319] border border-white/15 rounded-3xl p-6 sm:p-7 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-white">
            <Sparkles className="w-5 h-5 text-[#42d369]" />
            <h2 className="text-xl font-bold">Visual Leaf Scan</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              cleanupResources();
              onClose();
            }}
            disabled={isCreatingSession}
            className="text-white/50 hover:text-white transition-colors cursor-pointer text-xl leading-none disabled:opacity-40"
          >
            &times;
          </button>
        </div>

        <p className="text-xs text-[#a3b899] mb-4">
          Show a <span className="text-white font-semibold">Potato</span> leaf with{' '}
          <span className="text-white font-semibold">Early Blight</span> or{' '}
          <span className="text-white font-semibold">Late Blight</span>. Other plants or diseases are currently out of scope.
        </p>

        {/* Camera Viewport */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black/60 border border-white/10 mb-4 flex items-center justify-center">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />

          {!cameraReady && !errorMessage && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[#a3b899] bg-black/50">
              <Loader2 className="w-6 h-6 animate-spin text-[#42d369]" />
              <span className="text-xs">{connectionStatus}</span>
            </div>
          )}

          {/* Status Pill */}
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-white/15 text-[11px] text-white backdrop-blur-md">
            <Camera className="w-3.5 h-3.5 text-[#42d369]" />
            <span>{connectionStatus}</span>
          </div>
        </div>

        {/* Status / Feedback Notices */}
        {identifiedResult && (
          <div className="mb-4 p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-start gap-2.5 text-emerald-200 text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#42d369]" />
            <div>
              <p className="font-semibold">
                {identifiedResult.plantName} — {identifiedResult.diseaseName}
              </p>
              <p className="text-emerald-200/80 mt-0.5">Starting consultation session...</p>
            </div>
          </div>
        )}

        {outOfScopeMessage && (
          <div className="mb-4 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-amber-200 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
            <span>{outOfScopeMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="mb-4 p-3.5 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-red-300 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {!identifiedResult && !errorMessage && !outOfScopeMessage && (
          <p className="text-xs text-[#c8d5bd] mb-4">{scanFeedback}</p>
        )}

        <div className="flex gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              cleanupResources();
              onClose();
            }}
            disabled={isCreatingSession}
            className="flex-1 py-3 rounded-2xl border border-white/10 text-white/70 hover:text-white hover:bg-white/5 text-sm font-medium transition-colors cursor-pointer disabled:opacity-40"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleManualIdentify}
            disabled={!cameraReady || isCreatingSession || connectionStatus !== 'Connected'}
            className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-[#42d369] to-[#28a745] hover:from-[#3ec261] hover:to-[#218838] text-white font-semibold text-sm shadow-md shadow-[#42d369]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isCreatingSession ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <RefreshCw className="w-4 h-4" />
                <span>Identify Leaf</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
