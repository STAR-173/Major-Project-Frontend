"use client";

import { useEffect } from "react";
import { useAppStore, Ticket } from "@/state/store";
import { MockService } from "@/lib/api";
import { Monitor, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

import LiveStats from "@/components/Admin/LiveStats";
import ActiveTicketTable from "@/components/Admin/ActiveTicketTable";
import AutonomyToggle from "@/components/Admin/AutonomyToggle";
import ResetSystem from "@/components/Admin/ResetSystem";

export default function AdminDashboard() {
    const {
        stats, setStats,
        activeTickets, setActiveTickets,
        systemMode, setSystemMode
    } = useAppStore();

    const POLL_INTERVAL = 2000;

    // Initial Fetch & Polling
    useEffect(() => {
        const fetchAll = async () => {
            try {
                const [statsRes, ticketsRes] = await Promise.all([
                    MockService.fetchStats(),
                    MockService.fetchActiveTickets()
                ]);
                setStats(statsRes.data);
                setActiveTickets(ticketsRes.data as Ticket[]); // Correctly cast using imported Ticket interface
            } catch {
                console.error("Failed to fetch admin data");
            }
        };

        fetchAll();

        const interval = setInterval(fetchAll, POLL_INTERVAL);
        return () => clearInterval(interval);
    }, [setStats, setActiveTickets]);

    const handleModeChange = async (mode: "MONITOR" | "ADVICE" | "AUTO") => {
        try {
            await MockService.setSystemMode(mode);
            setSystemMode(mode);
            toast.success("Mode Updated", { description: `System now in ${mode} mode` });
        } catch {
            toast.error("Failed to update mode");
        }
    };

    const handleReset = async () => {
        await MockService.resetSystem();
        // Re-fetch to clear
        setActiveTickets([]);
    };

    const handleViewTicket = (id: string) => {
        // In real app, open modal or navigate
        console.log("View ticket", id);
        toast.info(`Viewing logs for ${id}`);
    };

    return (
        <div className="min-h-screen p-6 md:p-8 bg-slate-950">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <Link
                        href="/"
                        className="inline-flex items-center text-slate-400 hover:text-white transition-colors mb-2 text-sm"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Role Selection
                    </Link>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <div className="p-2 bg-purple-500/10 rounded-lg">
                            <Monitor className="w-8 h-8 text-purple-400" />
                        </div>
                        NetOps Console
                    </h1>
                </div>
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm text-green-400 font-mono">System Online</span>
                </div>
            </div>

            {/* Grid Layout */}
            <div className="space-y-6 max-w-[1600px] mx-auto">
                {/* Top Row: Stats */}
                <LiveStats stats={stats} />

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[600px]">
                    {/* Main Column: Ticket Table (8 cols) */}
                    <div className="lg:col-span-8 h-full">
                        <ActiveTicketTable tickets={activeTickets} onView={handleViewTicket} />
                    </div>

                    {/* Side Column: Controls (4 cols) */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <AutonomyToggle currentMode={systemMode} onChange={handleModeChange} />
                        <ResetSystem onReset={handleReset} />

                        {/* Context Widget */}
                        <div className="flex-1 bg-gray-900 border border-gray-800 rounded-xl p-6 text-sm text-gray-400">
                            <h3 className="text-white font-semibold mb-2">System Logs</h3>
                            <div className="font-mono space-y-1 opacity-70">
                                <p>&gt; Initializing Neural Net...</p>
                                <p>&gt; Loaded 14 active nodes</p>
                                <p>&gt; Polling intervals synced (2000ms)</p>
                                <p className="text-blue-400">&gt; AI Agent Active (v2.4)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
