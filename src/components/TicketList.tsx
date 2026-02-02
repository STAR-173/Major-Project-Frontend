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
                  px-2 py-0.5 rounded-full text-xs font-medium
                  ${ticket.status === 'RESOLVED' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                                        ticket.status === 'AI_PROCESSING' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                                            'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'}
                `}>
                                    {ticket.status.replace('_', ' ')}
                                </span>
                                <span>•</span>
                                <span className={`text-xs ${ticket.priority === 'High' ? 'text-red-500 dark:text-red-400' :
                                    ticket.priority === 'Medium' ? 'text-yellow-600 dark:text-yellow-400' : 'text-text-muted'
                                    }`}>
                                    {ticket.priority}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Chevron: Hidden on very small screens or aligned right */}
                    <div className="hidden sm:block">
                        <ChevronRight className="w-5 h-5 text-border group-hover:text-cta group-hover:translate-x-1 transition-all" />
                    </div>
                </div>
            ))}
        </div>
    );
}
