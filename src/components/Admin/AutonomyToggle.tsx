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
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
            <div className="flex items-center gap-2 mb-4">
                <Hexagon className="w-5 h-5 text-orange-500 fill-orange-500/20" />
                <h3 className="text-lg font-semibold text-white">Autonomy Level</h3>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-gray-950 p-1 rounded-lg border border-gray-800">
                {modes.map((mode) => {
                    const isActive = currentMode === mode.id;
                    return (
                        <button
                            key={mode.id}
                            onClick={() => onChange(mode.id)}
                            className={`
                relative py-2 px-3 rounded-md text-sm font-medium transition-all duration-200
                ${isActive ? "text-white shadow-lg" : "text-gray-500 hover:text-gray-300"}
              `}
                        >
                            {isActive && (
                                <div className={`
                   absolute inset-0 rounded-md bg-gradient-to-br opacity-100 -z-10
                   ${mode.id === 'AUTO' ? 'from-purple-600 to-blue-600' :
                                        mode.id === 'ADVICE' ? 'from-amber-600 to-orange-600' :
                                            'from-gray-700 to-gray-600'}
                `} />
                            )}
                            <span className="block mb-0.5">{mode.label}</span>
                        </button>
                    );
                })}
            </div>
            <p className="text-xs text-center text-gray-500 mt-3 font-mono">
                Active: {modes.find(m => m.id === currentMode)?.desc}
            </p>
        </div>
    );
}
