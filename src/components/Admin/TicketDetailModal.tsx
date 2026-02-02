"use client";

import { useEffect, useState } from "react";
import { MockService } from "@/lib/api";
import { toast } from "sonner";
import { Maximize, AlertTriangle, Rewind } from "lucide-react";

import Modal from "@/components/Shared/Modal";
import ConfirmationDialog from "@/components/Shared/ConfirmationDialog";
import AdminLoadingOverlay from "@/components/Admin/AdminLoadingOverlay";
import ThoughtChainTerminal from "@/components/Admin/ThoughtChainTerminal";
import RawJsonViewer from "@/components/Admin/RawJsonViewer";

interface TicketDetailModalProps {
    ticketId: string | null;
    onClose: () => void;
}

export default function TicketDetailModal({ ticketId, onClose }: TicketDetailModalProps) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [logs, setLogs] = useState<any[]>([]);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [payload, setPayload] = useState<any>(null);
    const [loading, setLoading] = useState(false); // Action loading
    const [fetching, setFetching] = useState(false); // Data fetching

    // Dialog State
    const [confirmAction, setConfirmAction] = useState<"ESCALATE" | "ROLLBACK" | null>(null);

    useEffect(() => {
        if (!ticketId) return;

        const fetchData = async () => {
            setFetching(true);
            try {
                const [logRes, payRes] = await Promise.all([
                    MockService.fetchTicketLogs(ticketId),
                    MockService.fetchRawPayload(ticketId)
                ]);
                setLogs(logRes.data);
                setPayload(payRes.data);
            } catch {
                toast.error("Failed to load ticket details");
                onClose();
            } finally {
                setFetching(false);
            }
        };

        fetchData();
    }, [ticketId, onClose]);

    const handleActionConfirm = async () => {
        if (!ticketId || !confirmAction) return;

        setLoading(true);
        try {
            if (confirmAction === "ESCALATE") {
                await MockService.escalateTicket(ticketId);
                toast.success("Ticket Escalated", { description: "System halters have been deployed." });
            } else {
                await MockService.triggerRollback(ticketId);
                toast.success("Config Reverted", { description: "State rolled back to t-5m." });
            }
            onClose();
        } catch {
            toast.error("Action Failed");
        } finally {
            setLoading(false);
            setConfirmAction(null);
        }
    };

    return (
        <>
            <Modal isOpen={!!ticketId} onClose={onClose}>
                <div className="h-[80vh] flex flex-col bg-surface text-text">
                    {/* Box Header */}
                    <div className="p-6 border-b border-border bg-background/50 flex justify-between items-center">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <Maximize className="w-4 h-4 text-primary" />
                                <span className="text-xs uppercase tracking-wider text-primary font-bold">Inspection Mode</span>
                            </div>
                            <h2 className="text-2xl font-bold text-text">Ticket {ticketId}</h2>
                        </div>

                        <div className="flex gap-3 pr-12"> {/* pr-12 for close button space */}
                            <button
                                onClick={() => setConfirmAction("ESCALATE")}
                                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 border-red-200 dark:bg-red-900/10 dark:text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-all text-sm font-semibold border dark:border-red-500/20"
                            >
                                <AlertTriangle className="w-4 h-4" />
                                Force Stop
                            </button>
                            <button
                                onClick={() => setConfirmAction("ROLLBACK")}
                                className="flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-600 border-orange-200 dark:bg-orange-900/10 dark:text-orange-500 hover:bg-orange-500 hover:text-white rounded-lg transition-all text-sm font-semibold border dark:border-orange-500/20"
                            >
                                <Rewind className="w-4 h-4" />
                                Rollback
                            </button>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
                        {/* Left: Terminal */}
                        <div className="p-6 border-r border-border bg-background/30">
                            <h3 className="text-sm font-semibold text-text-muted mb-4">Neural Decision Chain</h3>
                            {fetching ? (
                                <div className="h-64 animate-pulse bg-background rounded-lg" />
                            ) : (
                                <div className="h-full max-h-[500px]">
                                    <ThoughtChainTerminal logs={logs} />
                                </div>
                            )}
                        </div>

                        {/* Right: Json */}
                        <div className="p-6 overflow-y-auto bg-transparent">
                            <h3 className="text-sm font-semibold text-text-muted mb-4">Raw Payload DNA</h3>
                            {fetching ? (
                                <div className="h-64 animate-pulse bg-background rounded-lg" />
                            ) : (
                                <div className="p-4 bg-[var(--terminal-bg)] rounded-lg border border-[var(--terminal-border)] shadow-inner transition-colors duration-300">
                                    <RawJsonViewer data={payload} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </Modal>

            {/* Overlays */}
            {loading && <AdminLoadingOverlay />}

            <ConfirmationDialog
                isOpen={!!confirmAction}
                onClose={() => setConfirmAction(null)}
                onConfirm={handleActionConfirm}
                title={confirmAction === "ESCALATE" ? "Confirm Force Stop" : "Confirm Rollback"}
                description={confirmAction === "ESCALATE"
                    ? "This will immediately halt all AI processing for this ticket and page the on-call engineer. This action cannot be undone."
                    : "This will revert the ticket state to the last known stable snapshot (t-5m). Any recent user inputs may be lost."
                }
                confirmLabel={confirmAction === "ESCALATE" ? "Yes, Stop AI" : "Yes, Revert"}
            />
        </>
    );
}
