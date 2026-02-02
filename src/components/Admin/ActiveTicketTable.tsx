import { Table, Eye, RefreshCw } from "lucide-react";
import { Ticket } from "@/state/store";

interface ActiveTicketTableProps {
    tickets: Ticket[];
    onView: (id: string) => void;
}

export default function ActiveTicketTable({ tickets, onView }: ActiveTicketTableProps) {
    return (
        <div className="bg-surface border border-border rounded-xl overflow-hidden flex flex-col h-full shadow-soft transition-colors duration-300">
            <div className="p-4 border-b border-border flex items-center justify-between bg-background/50">
                <h3 className="text-lg font-semibold text-text flex items-center gap-2">
                    <Table className="w-5 h-5 text-primary" />
                    Active Ticket Stream
                </h3>
                <span className="text-xs text-green-500 dark:text-green-400 flex items-center gap-1 animate-pulse">
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    Live
                </span>
            </div>

            <div className="flex-1 overflow-auto">
                <table className="w-full text-left text-sm text-text-muted">
                    <thead className="bg-background sticky top-0 border-b border-border z-10">
                        <tr>
                            <th className="p-4 font-medium text-text-muted">ID</th>
                            <th className="p-4 font-medium text-text-muted">Issue</th>
                            <th className="p-4 font-medium text-text-muted">Status</th>
                            <th className="p-4 font-medium text-text-muted">Priority</th>
                            <th className="p-4 font-medium text-text text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {tickets.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="p-8 text-center text-text-muted">
                                    No active tickets pending.
                                </td>
                            </tr>
                        ) : (
                            tickets.map((ticket) => (
                                <tr key={ticket.id} className="hover:bg-primary/5 transition-colors">
                                    <td className="p-4 font-mono text-primary">{ticket.id}</td>
                                    <td className="p-4 text-text font-medium">{ticket.title}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold border
                      ${ticket.status === 'AI_PROCESSING' ? 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/50 dark:text-blue-300 dark:border-blue-800' :
                                                'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-900/50 dark:text-amber-300 dark:border-amber-800'}
                    `}>
                                            {ticket.status}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <span className={`${ticket.priority === 'High' ? 'text-red-500 dark:text-red-400' :
                                            ticket.priority === 'Medium' ? 'text-amber-600 dark:text-amber-400' : 'text-text-muted'
                                            }`}>
                                            {ticket.priority}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <button
                                            onClick={() => onView(ticket.id)}
                                            className="p-2 hover:bg-primary/10 text-text-muted hover:text-primary rounded-lg transition-colors"
                                        >
                                            <Eye className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
