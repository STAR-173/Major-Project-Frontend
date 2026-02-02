import { FileText, ChevronRight } from "lucide-react";
import { Ticket } from "@/state/store";

interface TicketListProps {
    tickets: Ticket[];
    onTicketClick: (id: string) => void;
}

export default function TicketList({ tickets, onTicketClick }: TicketListProps) {
    return (
        <div className="space-y-4">
            {tickets.map((ticket) => (
                <div
                    key={ticket.id}
                    onClick={() => onTicketClick(ticket.id)}
                    className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-surface border border-border rounded-lg shadow-sm hover:shadow-md hover:border-cta transition-all duration-200 cursor-pointer gap-4"
                >
                    <div className="flex items-start sm:items-center space-x-4 w-full">
                        <div className="p-2 bg-background rounded-md group-hover:bg-cta/10 transition-colors">
                            <FileText className="w-5 h-5 text-text-muted group-hover:text-cta" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-text">{ticket.title}</h3>
                            <div className="flex items-center text-sm text-text-muted space-x-2">
                                <span>{ticket.id}</span>
                                <span>•</span>
                                <span className={`
                  px-2 py-0.5 rounded-full text-xs font-medium border
                  ${ticket.status === 'RESOLVED' ? 'bg-[var(--status-success-bg)] text-[var(--status-success-text)] border-[var(--status-success-border)]' :
                                        ticket.status === 'AI_PROCESSING' ? 'bg-[var(--status-info-bg)] text-[var(--status-info-text)] border-[var(--status-info-border)]' :
                                            'bg-[var(--status-warning-bg)] text-[var(--status-warning-text)] border-[var(--status-warning-border)]'}
                `}>
                                    {ticket.status.replace('_', ' ')}
                                </span>
                                <span>•</span>
                                <span className={`text-xs ${ticket.priority === 'High' ? 'text-[var(--status-error-text)]' :
                                    ticket.priority === 'Medium' ? 'text-[var(--status-warning-text)]' : 'text-text-muted'
                                    }`}>
                                    {ticket.priority}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Chevron: Hidden on very small screens or aligned right */}
                    <div className="hidden sm:block">
                        <ChevronRight className="w-5 h-5 text-text-muted group-hover:text-cta group-hover:translate-x-1 transition-all" />
                    </div>
                </div>
            ))}
        </div>
    );
}
