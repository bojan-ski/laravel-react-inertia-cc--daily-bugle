import { useEffect, useCallback, useRef } from 'react';

interface ConfirmDialogProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmLabel?: string;
    processingLabel?: string;
    processing?: boolean;
}

export default function ConfirmDialog({
    open,
    onClose,
    onConfirm,
    title,
    message,
    confirmLabel = 'CONFIRM',
    processingLabel,
    processing = false,
}: ConfirmDialogProps) {
    const dialogRef = useRef<HTMLDivElement>(null);

    const handleKeyDown = useCallback(
        (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        },
        [onClose],
    );

    useEffect(() => {
        if (open) {
            document.addEventListener('keydown', handleKeyDown);
            dialogRef.current?.focus();
            return () => document.removeEventListener('keydown', handleKeyDown);
        }
    }, [open, handleKeyDown]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 bg-ink/30 flex items-center justify-center z-50"
            onClick={onClose}
        >
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="confirm-dialog-title"
                tabIndex={-1}
                className="bg-cream-light border border-rule p-6 max-w-md w-full mx-4 focus:outline-none"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 id="confirm-dialog-title" className="font-serif-display text-lg sm:text-xl font-bold text-ink">
                    {title}
                </h2>
                <p className="text-ink-light text-sm mt-2">{message}</p>
                <div className="flex justify-end gap-3 mt-6">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={processing}
                        className="border border-ink text-ink uppercase tracking-wide text-sm px-4 py-2 sm:px-6 sm:py-2.5 hover:opacity-90 transition disabled:opacity-50"
                    >
                        CANCEL
                    </button>
                    <button
                        type="button"
                        onClick={onConfirm}
                        disabled={processing}
                        className="bg-status-rejected text-cream-light uppercase tracking-wide text-sm px-4 py-2 sm:px-6 sm:py-2.5 hover:opacity-90 transition disabled:opacity-50"
                    >
                        {processing ? (processingLabel ?? `${confirmLabel}...`) : confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}
