import { create } from "zustand";
import { TicketDetail, ChatMessage } from "@/lib/api";

// Re-export basic Ticket type for compatibility if needed, 
// but we mainly use TicketDetail for the full view
export interface Ticket {
    id: string;
    title: string;
    status: "WAITING_USER" | "AI_PROCESSING" | "RESOLVED";
    priority: "High" | "Medium" | "Low";
    date?: string;
}

interface AppState {
    userRole: "guest" | "employee" | "admin";
    isLoading: boolean;
    tickets: Ticket[];
    currentTicket: TicketDetail | null;

    setUserRole: (role: "guest" | "employee" | "admin") => void;
    setLoading: (loading: boolean) => void;
    setTickets: (tickets: Ticket[]) => void;
    setCurrentTicket: (ticket: TicketDetail | null) => void;
    addMessage: (message: ChatMessage) => void;
    updateTicketStatus: (status: TicketDetail["status"]) => void;
}

export const useAppStore = create<AppState>((set) => ({
    userRole: "guest",
    isLoading: false,
    tickets: [],
    currentTicket: null,

    setUserRole: (role) => set({ userRole: role }),
    setLoading: (loading) => set({ isLoading: loading }),
    setTickets: (tickets) => set({ tickets }),
    setCurrentTicket: (ticket) => set({ currentTicket: ticket }),

    addMessage: (message) => set((state) => ({
        currentTicket: state.currentTicket ? {
            ...state.currentTicket,
            messages: [...state.currentTicket.messages, message]
        } : null
    })),

    updateTicketStatus: (status) => set((state) => ({
        currentTicket: state.currentTicket ? {
            ...state.currentTicket,
            status
        } : null
    }))
}));
