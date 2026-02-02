"use client";

import { useEffect } from "react";
import { useAppStore, Ticket } from "@/state/store";
import { MockService } from "@/lib/api";
import TicketList from "@/components/TicketList";
import EmptyState from "@/components/EmptyState";
import LoadingOverlay from "@/components/LoadingOverlay";
import { Plus } from "lucide-react";

export default function UserPage() {
    const { tickets, setTickets, isLoading, setLoading } = useAppStore();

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
        // Navigate to new ticket form (implementation future step)
        console.log("Navigate to New Ticket Form");
    };

    const handleTicketClick = (id: string) => {
        // Navigate to ticket detail (implementation future step)
        console.log("Navigate to Ticket:", id);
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
