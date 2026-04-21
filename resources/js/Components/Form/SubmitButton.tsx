interface SubmitButtonProps {
    processing: boolean;
    label: string;
    processingLabel: string;
}

export default function SubmitButton({ processing, label, processingLabel }: SubmitButtonProps) {
    return (
        <button
            type="submit"
            disabled={processing}
            className="w-full bg-masthead text-cream-light uppercase tracking-wide text-sm px-4 py-2.5 sm:px-6 sm:py-3 hover:bg-highlight transition disabled:opacity-50"
        >
            {processing ? processingLabel : label}
        </button>
    );
}
