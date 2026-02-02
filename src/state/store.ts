import { create } from "zustand";
import { TicketDetail, ChatMessage, SystemStats } from "@/lib/api";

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

    // Admin Slices
    stats: SystemStats | null;
    activeTickets: Ticket[];
    systemMode: "MONITOR" | "ADVICE" | "AUTO";

    setStats: (stats: SystemStats | null) => void;
    setActiveTickets: (tickets: Ticket[]) => void;
    setSystemMode: (mode: "MONITOR" | "ADVICE" | "AUTO") => void;
}

export const useAppStore = create<AppState>((set) => ({
    userRole: "guest",
    isLoading: false,
    tickets: [],
    currentTicket: null,

    // Admin Initial State
    stats: null,
    activeTickets: [],
    systemMode: "MONITOR",

    setUserRole: (role) => set({ userRole: role }),
    setLoading: (loading) => set({ isLoading: loading }),
    setTickets: (tickets) => set({ tickets }),
    setCurrentTicket: (ticket) => set({ currentTicket: ticket }),

    // Admin Actions
    setStats: (stats) => set({ stats }),
    setActiveTickets: (activeTickets) => set({ activeTickets }),
    setSystemMode: (systemMode) => set({ systemMode }),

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
