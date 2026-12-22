import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Sprout, Calendar, History, ArrowRight, CheckCircle2, Clock } from 'lucide-react';

export interface PastSessionItem {
  date: string;
  suggestions: string[];
}

export interface SessionRagInfo {
  queries?: string[];
  context?: string;
  retrievedAt?: string;
}

export interface SessionDetailData {
  sessionId: string;
  userId: string;
  plant: {
    cropName: string;
    diseaseName?: string;
  };
  rag?: SessionRagInfo;
  pastSessions?: PastSessionItem[];
  createdAt: string;
  lastActivityAt: string;
}

interface SessionDetailsModalProps {
  session: SessionDetailData | null;
  onClose: () => void;
  onResume: (sessionId: string) => void;
}

export default function SessionDetailsModal({
  session,
  onClose,
  onResume,
}: SessionDetailsModalProps) {
  useEffect(() => {
    if (!session) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [session, onClose]);

  if (!session) return null;

  const pastSessions = session.pastSessions || [];
  const latestPlan = pastSessions.length > 0 ? pastSessions[pastSessions.length - 1] : null;
  const earlierPlans = pastSessions.length > 1 ? pastSessions.slice(0, -1).reverse() : [];

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="session-analysis-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[82vh] bg-[#0a2319] border border-white/15 rounded-3xl shadow-2xl shadow-black/60 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 flex items-start justify-between gap-4 px-6 py-5 border-b border-white/10 bg-[#0d2b1e]/80">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#55df7d] font-semibold mb-1.5">
              <Sprout className="w-3.5 h-3.5" />
              <span>Session Analysis</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 id="session-analysis-title" className="text-xl sm:text-2xl font-bold text-white">
                {session.plant?.cropName || 'Unknown Plant'}
              </h2>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 border border-emerald-500/30 text-[#55df7d]">
                {session.plant?.diseaseName || 'General Health'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close session analysis"
            className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 py-5 space-y-5">
          {/* Metadata Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#a3b899] mb-1">
                <Calendar className="w-3.5 h-3.5 text-[#42d369]" />
                <span>Created</span>
              </div>
              <p className="text-sm font-medium text-white">
                {new Date(session.createdAt).toLocaleDateString()}
              </p>
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#a3b899] mb-1">
                <Clock className="w-3.5 h-3.5 text-[#42d369]" />
                <span>Last Activity</span>
              </div>
              <p className="text-sm font-medium text-white">
                {new Date(session.lastActivityAt || session.createdAt).toLocaleDateString()}
              </p>
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#a3b899] mb-1">
                <History className="w-3.5 h-3.5 text-[#42d369]" />
                <span>Action Plans</span>
              </div>
              <p className="text-sm font-medium text-white">{pastSessions.length}</p>
            </div>
          </div>

          {/* Latest Action Plan (Full Text) */}
          <section className="rounded-2xl bg-emerald-500/[0.06] border border-emerald-500/20 p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <CheckCircle2 className="w-4 h-4 text-[#42d369]" />
                <span>Latest Action Plan</span>
              </h3>
              {latestPlan && (
                <span className="text-xs text-[#a3b899]">
                  {new Date(latestPlan.date).toLocaleString()}
                </span>
              )}
            </div>

            {latestPlan && latestPlan.suggestions.length > 0 ? (
              <ul className="space-y-2.5 text-sm text-[#f4f1e8] leading-relaxed">
                {latestPlan.suggestions.map((suggestion, index) => (
                  <li key={index} className="flex items-start gap-2.5">
                    <span className="text-[#42d369] font-bold mt-0.5 shrink-0">{index + 1}.</span>
                    <span className="whitespace-pre-wrap break-words">{suggestion}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-[#a3b899]">
                No action plan has been saved for this session yet. Resume the consultation to generate one.
              </p>
            )}
          </section>

          {/* Earlier Action Plan History */}
          {earlierPlans.length > 0 && (
            <section className="space-y-3">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <History className="w-4 h-4 text-[#42d369]" />
                <span>Previous Action Plans</span>
              </h3>

              <div className="space-y-3">
                {earlierPlans.map((entry, entryIndex) => (
                  <div
                    key={entryIndex}
                    className="rounded-2xl bg-white/[0.03] border border-white/10 p-4"
                  >
                    <p className="text-xs text-[#a3b899] font-medium mb-2">
                      {new Date(entry.date).toLocaleString()}
                    </p>
                    <ul className="space-y-1.5 text-sm text-white/80 leading-relaxed">
                      {entry.suggestions.map((suggestion, suggIndex) => (
                        <li key={suggIndex} className="flex items-start gap-2">
                          <span className="text-[#42d369] mt-0.5 shrink-0">•</span>
                          <span className="whitespace-pre-wrap break-words">{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Footer */}
        <div className="shrink-0 flex items-center justify-end gap-3 px-6 py-4 border-t border-white/10 bg-[#071c14]/80">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-2xl border border-white/10 text-white/75 hover:text-white hover:bg-white/5 text-sm font-medium transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onResume(session.sessionId)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#42d369] to-[#28a745] hover:from-[#3ec261] hover:to-[#218838] text-white text-sm font-semibold shadow-md shadow-[#42d369]/20 transition-all cursor-pointer"
          >
            <span>Resume Session</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
