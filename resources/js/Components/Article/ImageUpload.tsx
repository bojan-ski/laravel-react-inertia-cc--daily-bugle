import { useRef, useState, useEffect } from 'react';
import { ImagePlus, X } from 'lucide-react';

interface ImageUploadProps {
    value: File | null;
    existingImage: string | null;
    onChange: (file: File | null) => void;
    onRemove?: () => void;
    error?: string;
    fillHeight?: boolean;
}

export default function ImageUpload({ value, existingImage, onChange, onRemove, error, fillHeight = false }: ImageUploadProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        if (!value) {
            setPreview(null);
            return;
        }

        const url = URL.createObjectURL(value);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [value]);

    const displayImage = preview || existingImage;

    function handleFileChange(file: File | null) {
        if (file && !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            return;
        }
        onChange(file);
    }

    function handleDragOver(e: React.DragEvent) {
        e.preventDefault();
        setIsDragging(true);
    }

    function handleDragLeave(e: React.DragEvent) {
        e.preventDefault();
        setIsDragging(false);
    }

    function handleDrop(e: React.DragEvent) {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0] || null;
        handleFileChange(file);
    }

    function handleRemove(e: React.MouseEvent) {
        e.stopPropagation();
        onChange(null);
        if (inputRef.current) {
            inputRef.current.value = '';
        }
        if (onRemove) {
            onRemove();
        }
    }

    return (
        <div className={fillHeight ? 'flex flex-col' : ''}>
            <div
                onClick={() => inputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border border-dashed text-center cursor-pointer transition flex flex-col items-center justify-center ${fillHeight ? 'max-h-125' : 'p-4'} ${
                    error
                        ? 'border-status-rejected'
                        : isDragging
                            ? 'border-ink'
                            : 'border-rule hover:border-ink-muted'
                }`}
            >
                <input
                    ref={inputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                    className="hidden"
                />

                {displayImage ? (
                    <img
                        src={displayImage}
                        alt="Featured image preview"
                        className={fillHeight ? 'w-full h-full object-contain' : 'max-h-48 object-cover w-full'}
                    />
                ) : (
                    <div className={fillHeight ? '' : 'py-8'}>
                        <ImagePlus className="size-10 text-ink-muted mx-auto mb-3" />
                        <p className="text-sm text-ink-muted">
                            Click or drag to upload
                        </p>
                    </div>
                )}
            </div>

            <div className="flex items-center justify-between mt-2">
                <p className="text-xs text-ink-muted">
                    JPG, PNG, or WebP &middot; Max 2MB
                </p>
                {displayImage && (
                    <button
                        type="button"
                        onClick={handleRemove}
                        className="text-xs uppercase tracking-wide text-status-rejected hover:underline inline-flex items-center gap-1"
                    >
                        <X className="size-3" />
                        Remove
                    </button>
                )}
            </div>

            {error && (
                <p className="text-status-rejected text-sm mt-1">{error}</p>
            )}
        </div>
    );
}
