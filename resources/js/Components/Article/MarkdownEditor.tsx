import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

interface MarkdownEditorProps {
    value: string;
    onChange: (value: string) => void;
    error?: string;
}

export default function MarkdownEditor({ value, onChange, error }: MarkdownEditorProps) {
    const [mode, setMode] = useState<'write' | 'preview'>('write');

    return (
        <div>
            <div className="flex border-b border-rule">
                <button
                    type="button"
                    onClick={() => setMode('write')}
                    className={`px-4 py-2 text-xs uppercase tracking-widest transition ${
                        mode === 'write'
                            ? 'text-ink border-b-2 border-masthead'
                            : 'text-ink-muted hover:text-ink'
                    }`}
                >
                    Write
                </button>
                <button
                    type="button"
                    onClick={() => setMode('preview')}
                    className={`px-4 py-2 text-xs uppercase tracking-widest transition ${
                        mode === 'preview'
                            ? 'text-ink border-b-2 border-masthead'
                            : 'text-ink-muted hover:text-ink'
                    }`}
                >
                    Preview
                </button>
            </div>

            {mode === 'write' ? (
                <textarea
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="bg-cream border border-rule text-ink px-4 py-3 w-full text-sm font-mono focus:border-ink-muted focus:outline-none min-h-[400px] resize-y"
                    placeholder="Write your article in Markdown..."
                />
            ) : (
                <div className="bg-cream border border-rule px-6 py-4 min-h-[400px] prose prose-sm max-w-none font-serif text-ink">
                    {value ? (
                        <ReactMarkdown>{value}</ReactMarkdown>
                    ) : (
                        <p className="text-ink-muted italic">Nothing to preview yet.</p>
                    )}
                </div>
            )}

            {error && (
                <p className="text-status-rejected text-sm mt-1">{error}</p>
            )}
        </div>
    );
}
