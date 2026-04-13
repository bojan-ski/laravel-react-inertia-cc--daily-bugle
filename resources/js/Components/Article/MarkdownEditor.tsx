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
                <div className="bg-cream border border-rule px-6 py-4 min-h-[400px] max-w-none font-serif-body text-ink text-sm leading-relaxed [&_h1]:font-serif-display [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:mt-6 [&_h1]:mb-3 [&_h2]:font-serif-display [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-6 [&_h2]:mb-2 [&_h3]:font-serif-display [&_h3]:text-lg [&_h3]:font-bold [&_h3]:mt-4 [&_h3]:mb-2 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-3 [&_blockquote]:border-l-4 [&_blockquote]:border-rule [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-ink-light [&_blockquote]:my-3 [&_code]:bg-cream-dark [&_code]:px-1 [&_code]:text-xs [&_code]:font-mono [&_a]:text-highlight [&_a]:underline [&_hr]:border-t [&_hr]:border-rule [&_hr]:my-4">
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
