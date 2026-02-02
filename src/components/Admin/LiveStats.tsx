import { BarChart3, Activity, Zap, CheckCircle } from "lucide-react";
import { SystemStats } from "@/lib/api";

interface LiveStatsProps {
    stats: SystemStats | null;
}

export default function LiveStats({ stats }: LiveStatsProps) {
    if (!stats) return <div className="h-32 animate-pulse bg-surface rounded-xl" />;

    const items = [
        { label: "Active Tickets", value: stats.activeTickets, icon: Activity, color: "text-blue-600 dark:text-blue-400" },
        { label: "Avg Response", value: stats.avgResponseTime, icon: Zap, color: "text-amber-600 dark:text-amber-400" },
        { label: "AI Resolution", value: stats.aiResolutionRate, icon: BarChart3, color: "text-purple-600 dark:text-purple-400" },
        { label: "System Health", value: stats.systemHealth, icon: CheckCircle, color: "text-green-600 dark:text-green-400" },
    ];

    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {items.map((item) => (
                <div key={item.label} className="p-4 bg-surface border border-border rounded-xl shadow-soft">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-text-muted text-sm font-medium">{item.label}</span>
                        <item.icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <div className="text-2xl font-bold text-text">{item.value}</div>
                </div>
            ))}
        </div>
    );
}
