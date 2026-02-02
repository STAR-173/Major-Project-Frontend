import { Table, Eye, RefreshCw } from "lucide-react";
import { Ticket } from "@/state/store";

interface ActiveTicketTableProps {
    tickets: Ticket[];
    onView: (id: string) => void;
}

export default function ActiveTicketTable({ tickets, onView }: ActiveTicketTableProps) {
    return (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex flex-col h-full">
            <div className="p-4 border-b border-gray-800 flex items-center justify-between bg-gray-900/50">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Table className="w-5 h-5 text-blue-500" />
                    Active Ticket Stream
                </h3>
                <span className="text-xs text-green-400 flex items-center gap-1 animate-pulse">
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    Live
                </span>
            </div>

            <div className="flex-1 overflow-auto">
                <table className="w-full text-left text-sm text-gray-400">
                    <thead className="bg-gray-950 sticky top-0">
                        <tr>
                            <th className="p-4 font-medium text-gray-500">ID</th>
                            <th className="p-4 font-medium text-gray-500">Issue</th>
                            <th className="p-4 font-medium text-gray-500">Status</th>
                            <th className="p-4 font-medium text-gray-500">Priority</th>
                            <th className="p-4 font-medium text-text text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {tickets.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="p-8 text-center text-gray-600">
                                    No active tickets pending.
                                </td>
                            </tr>
                        ) : (
                            tickets.map((ticket) => (
                                <tr key={ticket.id} className="hover:bg-gray-800/50 transition-colors">
                                    <td className="p-4 font-mono text-blue-400">{ticket.id}</td>
                                    <td className="p-4 text-gray-300 font-medium">{ticket.title}</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-semibold
                      ${ticket.status === 'AI_PROCESSING' ? 'bg-blue-900/50 text-blue-300 border border-blue-800' :
                                                'bg-amber-900/50 text-amber-300 border border-amber-800'}
                    `}>
                                            {ticket.status}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <span className={`${ticket.priority === 'High' ? 'text-red-400' :
                                            ticket.priority === 'Medium' ? 'text-amber-400' : 'text-gray-400'
                                            }`}>
                                            {ticket.priority}
                                        </span>
                                    </td>
                                    <td className="p-4 text-right">
                                        <button
                                            onClick={() => onView(ticket.id)}
                                            className="p-2 hover:bg-blue-500/10 text-gray-400 hover:text-blue-400 rounded-lg transition-colors"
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
