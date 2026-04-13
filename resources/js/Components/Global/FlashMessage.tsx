import { useState, useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { CheckCircle, XCircle, X } from 'lucide-react';
import type { SharedProps } from '@/types/shared';

export default function FlashMessage() {
    const { flash } = usePage<SharedProps>().props;
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (flash.success || flash.error) {
            setVisible(true);
            const timer = setTimeout(() => setVisible(false), 4000);
            return () => clearTimeout(timer);
        }
    }, [flash.success, flash.error]);

    if (!visible || (!flash.success && !flash.error)) return null;

    return (
        <div className="fixed top-4 right-4 z-50 space-y-2">
            {flash.success && (
                <div className="flex items-center gap-2 bg-cream-light border border-status-approved/30 text-status-approved px-4 py-3 shadow-sm">
                    <CheckCircle className="size-4 shrink-0" />
                    <span className="text-sm uppercase tracking-wide font-medium">{flash.success}</span>
                    <button onClick={() => setVisible(false)} className="ml-2 hover:opacity-70">
                        <X className="size-3.5" />
                    </button>
                </div>
            )}
            {flash.error && (
                <div className="flex items-center gap-2 bg-cream-light border border-status-rejected/30 text-status-rejected px-4 py-3 shadow-sm">
                    <XCircle className="size-4 shrink-0" />
                    <span className="text-sm uppercase tracking-wide font-medium">{flash.error}</span>
                    <button onClick={() => setVisible(false)} className="ml-2 hover:opacity-70">
                        <X className="size-3.5" />
                    </button>
                </div>
            )}
        </div>
    );
}
