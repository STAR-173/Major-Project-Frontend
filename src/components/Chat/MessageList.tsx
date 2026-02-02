import { MessageCircle } from "lucide-react";
import { ChatMessage } from "@/lib/api";

interface MessageListProps {
    messages: ChatMessage[];
}

export default function MessageList({ messages }: MessageListProps) {
    return (
        <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-[300px] max-h-[500px]">
            {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-text-muted opacity-50">
                    <MessageCircle className="w-8 h-8 mb-2" />
                    <p>No messages yet. Start the conversation!</p>
                </div>
            )}

            {messages.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                    <div
                        key={msg.id}
                        className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}
                    >
                        <div className={`
              max-w-[80%] rounded-2xl p-4 shadow-sm relative group
              ${isUser ? "bg-cta text-white" : "bg-surface border border-border shadow-soft"}
            `}>
                            <div className="flex items-center space-x-2 mb-1">
                                {isUser ? (
                                    <span className="text-xs font-semibold text-white/90">You</span>
                                ) : (
                                    <>
                                        <div className="w-5 h-5 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                                            <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400">AI</span>
                                        </div>
                                        <span className="text-xs font-semibold text-primary">Support Agent</span>
                                    </>
                                )}
                                <span className={`text-[10px] ${isUser ? "text-white/70" : "text-text-muted"}`}>
                                    {msg.timestamp}
                                </span>
                            </div>
                            <p className={`text-sm leading-relaxed ${isUser ? "text-white" : "text-text"}`}>
                                {msg.text}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
