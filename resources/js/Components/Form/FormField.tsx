import { type InputHTMLAttributes } from 'react';

interface FormFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
    id: string;
    label: string;
    error?: string;
    wrapperClassName?: string;
}

export default function FormField({
    id,
    label,
    error,
    wrapperClassName = 'mb-4',
    readOnly,
    ...inputProps
}: FormFieldProps) {
    const inputClassName = readOnly
        ? 'bg-cream-dark border border-rule text-ink-muted px-4 py-2.5 w-full text-sm cursor-not-allowed'
        : 'bg-cream border border-rule text-ink px-4 py-2.5 w-full text-sm focus:border-ink-muted focus:outline-none';

    return (
        <div className={wrapperClassName}>
            <label htmlFor={id} className="text-xs uppercase tracking-widest text-ink-muted mb-1.5 block">
                {label}
            </label>
            <input
                id={id}
                name={inputProps.name ?? id}
                readOnly={readOnly}
                className={inputClassName}
                {...inputProps}
            />
            {error && <p className="text-status-rejected text-sm mt-1">{error}</p>}
        </div>
    );
}
