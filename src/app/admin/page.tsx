"use client";

import { useEffect, useState } from "react";
import { useAppStore, Ticket } from "@/state/store";
import { MockService } from "@/lib/api";
import { toast } from "sonner";

import LiveStats from "@/components/Admin/LiveStats";
import ActiveTicketTable from "@/components/Admin/ActiveTicketTable";
import AutonomyToggle from "@/components/Admin/AutonomyToggle";
import ResetSystem from "@/components/Admin/ResetSystem";
import TicketDetailModal from "@/components/Admin/TicketDetailModal";

export default function AdminDashboard() {
    const {
        stats, setStats,
        activeTickets, setActiveTickets,
        systemMode, setSystemMode
    } = useAppStore();

    // Local state for modal
    const [viewTicketId, setViewTicketId] = useState<string | null>(null);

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
        setViewTicketId(id);
    };

    return (
        <div className="min-h-screen">
            {/* Header moved to AdminLayout via AdminNav */}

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
            <TicketDetailModal
                ticketId={viewTicketId}
                onClose={() => setViewTicketId(null)}
            />
        </div>
    );
}
