"use client";

import { useEffect, useState } from "react";
import { useAppStore, Ticket } from "@/state/store";
import { notify } from "@/lib/toast";
import { safeApiCall } from "@/lib/api-wrapper";
import { MockService } from "@/lib/api";

import LiveStats from "@/components/Admin/LiveStats";
import ActiveTicketTable from "@/components/Admin/ActiveTicketTable";
import AutonomyToggle from "@/components/Admin/AutonomyToggle";
import ResetSystem from "@/components/Admin/ResetSystem";
import TicketDetailModal from "@/components/Admin/TicketDetailModal";

export default function AdminDashboard() {
    const {
        stats, setStats,
        activeTickets, setActiveTickets,
        systemMode, setSystemMode,
        setSelectedTicket
    } = useAppStore();

    // Local state for modal
    const [viewTicketId, setViewTicketId] = useState<string | null>(null);

    const POLL_INTERVAL = 2000;

    // Initial Fetch & Polling
    useEffect(() => {
        const fetchAll = async () => {
            // We use safeApiCall to handle errors cleanly
            const statsData = await safeApiCall(MockService.fetchStats, "Fetch Stats");
            const ticketsData = await safeApiCall(MockService.fetchActiveTickets, "Fetch Tickets");

            if (statsData) setStats(statsData.data);
            if (ticketsData) setActiveTickets(ticketsData.data as Ticket[]);
        };

        fetchAll();
        const interval = setInterval(fetchAll, POLL_INTERVAL);
        return () => clearInterval(interval);
    }, [setStats, setActiveTickets]);

    const handleModeChange = async (mode: "MONITOR" | "ADVICE" | "AUTO") => {
        const result = await safeApiCall(
            () => MockService.setSystemMode(mode),
            "Set System Mode"
        );

        if (result) {
            setSystemMode(mode);
            notify.success("Mode Updated", `System now in ${mode} mode`);
        }
    };

    const handleReset = async () => {
        await safeApiCall(MockService.resetSystem, "Reset System");
        setActiveTickets([]);
        notify.success("System Reset", "Demo state cleared");
    };

    const handleViewTicket = (id: string) => {
        setSelectedTicket(id);
        setViewTicketId(id); // Keep local for modal prop validity if needed or refactor modal
        // In strictly global state, we would read from store in Modal, but let's keep it simple for now as per prompt "Implement... Ticket Detail Modal (Active Ticket Table ID click → API_Fetch_Ticket_Logs)"
        // The modal component fetches logs based on prop.
    };

    return (
        <div className="h-full flex flex-col overflow-hidden">
            {/* Grid Layout */}
            <div className="flex flex-col gap-6 max-w-[1600px] mx-auto w-full h-full overflow-hidden">
                {/* Top Row: Stats */}
                <LiveStats stats={stats} />

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
                    {/* Main Column: Ticket Table (8 cols) */}
                    <div className="lg:col-span-8 min-h-0">
                        <ActiveTicketTable tickets={activeTickets} onView={handleViewTicket} />
                    </div>

                    {/* Side Column: Controls (4 cols) */}
                    <div className="lg:col-span-4 flex flex-col gap-6 min-h-0 overflow-auto">
                        <AutonomyToggle currentMode={systemMode} onChange={handleModeChange} />
                        <ResetSystem onReset={handleReset} />

                        {/* Context Widget */}
                        <div className="flex-1 bg-[var(--terminal-bg)] border border-[var(--terminal-border)] rounded-xl p-6 text-sm text-[var(--terminal-text-muted)] transition-colors duration-300 min-h-[150px]">
                            <h3 className="text-text font-semibold mb-2">System Logs</h3>
                            <div className="font-mono space-y-1 opacity-70">
                                <p>&gt; Initializing Neural Net...</p>
                                <p>&gt; Loaded 14 active nodes</p>
                                <p>&gt; Polling intervals synced (2000ms)</p>
                                <p className="text-[var(--terminal-accent)]">&gt; AI Agent Active (v2.4)</p>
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
