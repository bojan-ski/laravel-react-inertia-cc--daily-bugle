import { type ReactNode, useCallback, useEffect, useRef } from 'react';

interface DialogShellProps {
    open: boolean;
    onClose: () => void;
    labelId: string;
    children: ReactNode;
}

export default function DialogShell({ open, onClose, labelId, children }: DialogShellProps) {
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
        <div className="fixed inset-0 bg-ink/30 flex items-center justify-center z-50" onClick={onClose}>
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={labelId}
                tabIndex={-1}
                className="bg-cream-light border border-rule p-6 max-w-md w-full mx-4 focus:outline-none"
                onClick={(e) => e.stopPropagation()}
            >
                {children}
            </div>
        </div>
    );
}
