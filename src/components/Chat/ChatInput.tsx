import { Send, Lock, Loader2 } from "lucide-react";
import { useState } from "react";

interface ChatInputProps {
    isLocked: boolean;
    onSend: (text: string) => Promise<void>;
}

export default function ChatInput({ isLocked, onSend }: ChatInputProps) {
    const [text, setText] = useState("");
    const [sending, setSending] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim() || isLocked || sending) return;

        setSending(true);
        await onSend(text);
        setText("");
        setSending(false);
    };

    return (
        <div className="mt-4 p-4 bg-surface border-t border-border rounded-b-xl">
            {isLocked ? (
                <div className="flex items-center justify-center p-4 bg-background rounded-lg border border-border text-text-muted">
                    <Lock className="w-4 h-4 mr-2" />
                    <span className="text-sm font-medium">UI: Input Blocked (AI Active)</span>
                    <Loader2 className="w-4 h-4 ml-2 animate-spin text-cta" />
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="flex gap-2">
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Type your message..."
                        aria-label="Message input"
                        className="flex-1 input bg-background focus:bg-surface transition-colors"
                        disabled={sending}
                    />
                    <button
                        type="submit"
                        disabled={!text.trim() || sending}
                        aria-label="Send message"
                        className="btn-primary w-12 flex items-center justify-center p-0 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {sending ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <Send className="w-5 h-5" />
                        )}
                    </button>
                </form>
            )}
        </div>
    );
}
