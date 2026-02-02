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
        <div className="bg-slate-950 rounded-lg border border-slate-800 overflow-hidden flex flex-col h-full shadow-inner">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-emerald-500" />
                    <span className="text-xs font-mono text-slate-400">thought_chain.log</span>
                </div>
                <button
                    onClick={() => setRevealPII(!revealPII)}
                    className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-50 transition-colors"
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
                    <span className="text-slate-600 italic">No logs available...</span>
                ) : (
                    logs.map((log, i) => (
                        <div key={i} className="flex gap-3">
                            <span className="text-slate-600 shrink-0 select-none">[{log.timestamp}]</span>
                            <span className={`
                ${log.level === 'WARN' ? 'text-yellow-500' :
                                    log.level === 'DEBUG' ? 'text-blue-500' : 'text-emerald-400'} 
                font-bold shrink-0 w-12
              `}>
                                {log.level}
                            </span>
                            <span className="text-slate-300 break-all leading-relaxed">
                                {revealPII ? log.message.replace("[EMAIL_MASKED]", "admin@company.com") : log.message}
                            </span>
                        </div>
                    ))
                )}
                <div className="w-2 h-4 bg-emerald-500 animate-pulse mt-2" />
            </div>
        </div>
    );
}
