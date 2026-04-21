import { useState, useEffect } from 'react';
import { router } from '@inertiajs/react';
import DialogShell from '@/Components/Global/DialogShell';

interface RejectArticleDialogProps {
    open: boolean;
    onClose: () => void;
    articleId: number;
    articleTitle: string;
}

export default function RejectArticleDialog({
    open,
    onClose,
    articleId,
    articleTitle,
}: RejectArticleDialogProps) {
    const [reason, setReason] = useState('');
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        if (!open) {
            setReason('');
            setProcessing(false);
        }
    }, [open]);

    function handleSubmit() {
        setProcessing(true);
        router.post(
            `/admin/articles/${articleId}/reject`,
            { rejection_reason: reason },
            {
                preserveScroll: true,
                onSuccess: () => onClose(),
                onError: () => setProcessing(false),
            },
        );
    }

    return (
        <DialogShell open={open} onClose={onClose} labelId="reject-dialog-title">
            <h2 id="reject-dialog-title" className="font-serif-display text-lg sm:text-xl font-bold text-ink">
                Reject Article
            </h2>
            <p className="font-serif-display text-ink mt-2">{articleTitle}</p>

            <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Explain why this article was rejected..."
                aria-label="Rejection reason"
                className="w-full mt-4 min-h-[100px] bg-cream border border-rule text-ink p-3 text-sm placeholder:text-ink-muted focus:outline-none focus:border-masthead resize-y"
            />

            <div className="flex justify-end gap-3 mt-4">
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
                    onClick={handleSubmit}
                    disabled={processing || reason.trim().length === 0}
                    className="bg-status-rejected text-cream-light uppercase tracking-wide text-sm px-4 py-2 sm:px-6 sm:py-2.5 hover:opacity-90 transition disabled:opacity-50"
                >
                    {processing ? 'REJECTING...' : 'REJECT'}
                </button>
            </div>
        </DialogShell>
    );
}
