import DialogShell from '@/Components/Global/DialogShell';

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
    return (
        <DialogShell open={open} onClose={onClose} labelId="confirm-dialog-title">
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
        </DialogShell>
    );
}
