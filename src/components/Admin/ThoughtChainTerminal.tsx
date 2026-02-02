"use client";

import { useState } from "react";
import { Terminal, Eye, EyeOff } from "lucide-react";

interface LogEntry {
    timestamp: string;
    level: string;
    message: string;
}

interface ThoughtChainTerminalProps {
    logs: LogEntry[];
}

export default function ThoughtChainTerminal({ logs }: ThoughtChainTerminalProps) {
    const [revealPII, setRevealPII] = useState(false);

    return (
        <div className="bg-[var(--terminal-bg)] rounded-lg border border-[var(--terminal-border)] overflow-hidden flex flex-col h-full shadow-inner transition-colors duration-300">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-[var(--terminal-bg-header)] border-b border-[var(--terminal-border)]">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[var(--terminal-accent)]" />
                    <span className="text-xs font-mono text-[var(--terminal-text-muted)]">thought_chain.log</span>
                </div>
                <button
                    onClick={() => setRevealPII(!revealPII)}
                    className="flex items-center gap-1.5 text-xs text-[var(--terminal-text-muted)] hover:text-[var(--terminal-text)] transition-colors"
                >
                    {revealPII ? (
                        <>
                            <EyeOff className="w-3 h-3" />
                            <span>Hide PII</span>
                        </>
                    ) : (
                        <>
                            <Eye className="w-3 h-3" />
                            <span>Reveal PII</span>
                        </>
                    )}
                </button>
            </div>

            {/* Terminal Content */}
            <div className="p-4 font-mono text-xs overflow-y-auto flex-1 space-y-1">
                {logs.length === 0 ? (
                    <span className="text-[var(--terminal-text-muted)] italic">No logs available...</span>
                ) : (
                    logs.map((log, i) => (
                        <div key={i} className="flex gap-3">
                            <span className="text-[var(--terminal-text-muted)] shrink-0 select-none">[{log.timestamp}]</span>
                            <span className={`
                ${log.level === 'WARN' ? 'text-[var(--terminal-warn)]' :
                                    log.level === 'DEBUG' ? 'text-[var(--terminal-debug)]' : 'text-[var(--terminal-accent)]'}
                font-bold shrink-0 w-12
              `}>
                                {log.level}
                            </span>
                            <span className="text-[var(--terminal-text)] break-all leading-relaxed">
                                {revealPII ? log.message.replace("[EMAIL_MASKED]", "admin@company.com") : log.message}
                            </span>
                        </div>
                    ))
                )}
                <div className="w-2 h-4 bg-[var(--terminal-accent)] animate-pulse mt-2" />
            </div>
        </div>
    );
}
