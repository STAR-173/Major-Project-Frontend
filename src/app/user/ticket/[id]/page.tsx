"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/state/store";
import { MockService } from "@/lib/api";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

import MessageList from "@/components/Chat/MessageList";
import ChatInput from "@/components/Chat/ChatInput";
import FeedbackActions from "@/components/Chat/FeedbackActions";
import LoadingOverlay from "@/components/LoadingOverlay";

// User Portal Styling
// CSS variables are active via layout wrapper

interface TicketDetailProps {
    params: { id: string };
}

export default function TicketDetailScreen({ params }: TicketDetailProps) {
    const router = useRouter();
    const {
        currentTicket,
        setCurrentTicket,
        addMessage,
        updateTicketStatus,
        setGlobalLoading: setLoading,
        globalLoading: isLoading // Used for initial load overlay
    } = useAppStore();

    const POLL_INTERVAL = 3000;

    // Initial Fetch
    useEffect(() => {
        const fetchTicket = async () => {
            setLoading(true);
            try {
                const response = await MockService.fetchTicketDetails(params.id);
                setCurrentTicket(response.data);
            } catch {
                toast.error("Failed to load ticket");
                router.push("/user");
            } finally {
                setLoading(false);
            }
        };
        fetchTicket();
    }, [params.id, setLoading, setCurrentTicket, router]);

    // Polling Logic
    useEffect(() => {
        if (currentTicket?.status === "AI_PROCESSING") {
            const interval = setInterval(async () => {
                // Polling logic: fetch updated details silently
                const response = await MockService.fetchTicketDetails(params.id);
                // In real app, we'd check for changes. Here we just update if status changed in mock
                if (response.data.status !== currentTicket.status) {
                    setCurrentTicket(response.data);
                    toast.info("Status updated: " + response.data.status);
                }
            }, POLL_INTERVAL);
            return () => clearInterval(interval);
        }
    }, [currentTicket, params.id, setCurrentTicket, POLL_INTERVAL]);

    const handleSendMessage = async (text: string) => {
        if (!currentTicket) return;

        // Optimistic UI
        const optimisticId = `temp-${Date.now()}`;
        addMessage({
            id: optimisticId,
            sender: "user",
            text,
            timestamp: "Just now"
        });

        try {
            await MockService.postComment(params.id, text);
        } catch {
            toast.error("Failed to send message");
        }
    };

    const handleResolve = async () => {
        if (!currentTicket) return;
        await MockService.resolveTicket(currentTicket.id);
        updateTicketStatus("RESOLVED");
        toast.success("Ticket Resolved");
        router.push("/user");
    };

    const handleReopen = async () => {
        if (!currentTicket) return;
        await MockService.reopenTicket(currentTicket.id);
        updateTicketStatus("WAITING_USER");
    };

    if (!currentTicket) return <LoadingOverlay />;

    return (
        <div className="max-w-3xl mx-auto h-[calc(100vh-100px)] flex flex-col">
            {/* Header */}
            <div className="mb-6 flex-none">
                <Link
                    href="/user"
                    className="inline-flex items-center text-text-muted hover:text-primary transition-colors mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Tickets
                </Link>
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold font-heading flex items-center gap-2 text-text">
                            <MessageCircle className="w-6 h-6 text-cta" />
                            {currentTicket.title}
                        </h1>
                        <div className="flex items-center text-sm text-text-muted mt-1 space-x-3">
                            <span>#{currentTicket.id}</span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium border
                ${currentTicket.status === 'RESOLVED' ? 'bg-[var(--status-success-bg)] text-[var(--status-success-text)] border-[var(--status-success-border)]' :
                                    currentTicket.status === 'AI_PROCESSING' ? 'bg-[var(--status-info-bg)] text-[var(--status-info-text)] border-[var(--status-info-border)]' :
                                        'bg-[var(--status-warning-bg)] text-[var(--status-warning-text)] border-[var(--status-warning-border)]'}`}>
                                {currentTicket.status}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Chat Container */}
            <div className="flex-1 bg-surface rounded-t-xl shadow-card border border-border flex flex-col overflow-hidden">
                {/* Messages */}
                <MessageList messages={currentTicket.messages} />

                {/* Input or Locked State */}
                {currentTicket.status !== "RESOLVED" && (
                    <ChatInput
                        isLocked={currentTicket.status === "AI_PROCESSING"}
                        onSend={handleSendMessage}
                    />
                )}

                {/* Feedback Actions */}
                {currentTicket.status === "WAITING_USER" && (
                    <div className="p-4 bg-background/50">
                        <FeedbackActions onResolve={handleResolve} onReopen={handleReopen} />
                    </div>
                )}
            </div>

            {isLoading && <LoadingOverlay />}
        </div>
    );
}
