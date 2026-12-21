"use client";

import { useEffect, useState } from "react";
import { deleteProjectAction } from "@/app/admin/actions";

interface DeleteProjectModalProps {
  isOpen: boolean;
  projectId: string;
  projectTitle: string;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function DeleteProjectModal({
  isOpen,
  projectId,
  projectTitle,
  onClose,
  onSuccess,
}: DeleteProjectModalProps) {
  const [deleting, setDeleting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !deleting) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, deleting, onClose]);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setDeleting(true);
    setErrorMsg(null);

    const res = await deleteProjectAction(projectId);
    setDeleting(false);

    if (res.success) {
      onClose();
      if (onSuccess) onSuccess();
    } else {
      setErrorMsg(res.message || "Failed to delete project.");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px] animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget && !deleting) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-md">
        <span className="dither absolute inset-0 translate-1 rounded-[18px]" />
        <div className="relative border border-[#0b0b0c]/15 bg-[#ffffff] rounded-[18px] p-6 sm:p-7 shadow-xl space-y-5">
          {/* Header */}
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-red-50 border border-red-200 flex items-center justify-center shrink-0 text-red-600">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                <line x1="10" y1="11" x2="10" y2="17" />
                <line x1="14" y1="11" x2="14" y2="17" />
              </svg>
            </div>

            <div>
              <h2
                id="delete-modal-title"
                className="font-['Funnel_Display',sans-serif] text-xl font-bold tracking-[-0.02em] text-[#0b0b0c]"
              >
                Delete Project?
              </h2>
              <p className="text-sm text-[#0b0b0c]/70 mt-1 leading-relaxed">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-[#0b0b0c]">
                  &quot;{projectTitle}&quot;
                </span>
                ? This will remove the case study and revalidate the portfolio cache.
              </p>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {errorMsg}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              disabled={deleting}
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-[#0b0b0c]/70 hover:text-[#0b0b0c] hover:bg-[#0b0b0c]/5 border border-transparent transition-colors cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={deleting}
              onClick={handleConfirm}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-red-600 text-white hover:bg-red-700 active:scale-[0.98] transition-all cursor-pointer shadow-sm disabled:opacity-50 flex items-center gap-2"
            >
              {deleting ? (
                <>
                  <svg
                    className="w-3.5 h-3.5 animate-spin"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                    <path d="M12 2a10 10 0 0 1 10 10" />
                  </svg>
                  <span>Deleting...</span>
                </>
              ) : (
                "Delete Project"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
