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
                    return (
                        <button
                            key={mode.id}
                            onClick={() => onChange(mode.id)}
                            className={`
                relative py-2 px-3 rounded-md text-sm font-medium transition-all duration-200
                ${isActive ? "text-white shadow-lg" : "text-text-muted hover:text-text"}
              `}
                        >
                            {isActive && (
                                <div className={`
                   absolute inset-0 rounded-md bg-gradient-to-br opacity-100 -z-10
                   ${mode.id === 'AUTO' ? 'from-purple-600 to-blue-600' :
                                        mode.id === 'ADVICE' ? 'from-amber-500 to-orange-600' :
                                            'from-slate-700 to-slate-600'}
                `} />
                            )}
                            <span className="block mb-0.5">{mode.label}</span>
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
