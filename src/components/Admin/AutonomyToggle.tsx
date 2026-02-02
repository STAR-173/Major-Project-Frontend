import { Hexagon } from "lucide-react";

type SystemMode = "MONITOR" | "ADVICE" | "AUTO";

interface AutonomyToggleProps {
    currentMode: SystemMode;
    onChange: (mode: SystemMode) => void;
}

export default function AutonomyToggle({ currentMode, onChange }: AutonomyToggleProps) {
    const modes: { id: SystemMode; label: string; desc: string }[] = [
        { id: "MONITOR", label: "Monitor", desc: "Human executes" },
        { id: "ADVICE", label: "Advice", desc: "Human confirms" },
        { id: "AUTO", label: "Auto", desc: "Full autonomy" },
    ];

    return (
        <div className="bg-surface border border-border rounded-xl p-6 shadow-soft transition-colors duration-300">
            <div className="flex items-center gap-2 mb-4">
                <Hexagon className="w-5 h-5 text-cta fill-cta/20" />
                <h3 className="text-lg font-semibold text-text">Autonomy Level</h3>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-background p-1 rounded-lg border border-border">
                {modes.map((mode) => {
                    const isActive = currentMode === mode.id;
                    const gradientClass = mode.id === 'AUTO'
                        ? 'bg-gradient-to-br from-purple-700 to-blue-700'
                        : mode.id === 'ADVICE'
                            ? 'bg-gradient-to-br from-amber-600 to-orange-700'
                            : 'bg-gradient-to-br from-blue-600 to-blue-800';

                    return (
                        <button
                            key={mode.id}
                            onClick={() => onChange(mode.id)}
                            className={`
                                py-2 px-3 rounded-md text-sm font-medium transition-all duration-200
                                ${isActive
                                    ? `text-white shadow-lg ${gradientClass}`
                                    : "text-text-muted hover:text-text hover:bg-border/50"}
                            `}
                        >
                            {mode.label}
                        </button>
                    );
                })}
            </div>
            <p className="text-xs text-center text-text-muted mt-3 font-mono">
                Active: {modes.find(m => m.id === currentMode)?.desc}
            </p>
        </div>
    );
}
