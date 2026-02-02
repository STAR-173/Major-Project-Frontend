"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore, Ticket } from "@/state/store";
import { MockService } from "@/lib/api";
import TicketList from "@/components/TicketList";
import EmptyState from "@/components/EmptyState";
import LoadingOverlay from "@/components/LoadingOverlay";
import { Plus } from "lucide-react";

export default function UserPage() {
    const router = useRouter();
    const { tickets, setTickets, globalLoading: isLoading, setGlobalLoading: setLoading } = useAppStore();

    useEffect(() => {
        // In a real app, userId would come from auth context
        const fetchTickets = async () => {
            setLoading(true);
            try {
                const response = await MockService.fetchUserTickets("user-123");
                // Cast using the imported Ticket type
                setTickets(response.data as unknown as Ticket[]);
            } catch (error) {
                console.error("Failed to fetch tickets", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTickets();
    }, [setLoading, setTickets]);

    const handleReportIssue = () => {
        router.push("/user/new");
    };

    const handleTicketClick = (id: string) => {
        router.push(`/user/ticket/${id}`);
    };

    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-text mb-2">My Tickets</h1>
                    <p className="text-secondary">Track and manage your support requests</p>
                </div>
                <button
                    onClick={handleReportIssue}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" />
                    <span>New Ticket</span>
                </button>
            </div>

            {/* Content */}
            <div className="min-h-[400px]">
                {tickets.length > 0 ? (
                    <TicketList tickets={tickets} onTicketClick={handleTicketClick} />
                ) : (
                    !isLoading && <EmptyState onReportIssue={handleReportIssue} />
                )}
            </div>

            {/* Loading Overlay */}
            {isLoading && <LoadingOverlay />}
        </div>
    );
}
