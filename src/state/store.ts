import { create } from "zustand";
import { TicketDetail, ChatMessage, SystemStats } from "@/lib/api";

export interface Ticket {
    id: string;
    title: string;
    status: "WAITING_USER" | "AI_PROCESSING" | "RESOLVED";
    priority: "High" | "Medium" | "Low";
    date?: string;
}

export interface UserProfile {
    id: string;
    name: string;
    role: "employee" | "netops";
}

interface AppState {
    // A. App State
    currentRole: null | "employee" | "netops";
    currentScreen: string;
    currentModal: null | "ticket-detail" | "success" | "confirmation";
    globalLoading: boolean;

    // B. User State
    currentUser: UserProfile | null;
    tickets: Ticket[];
    currentTicket: TicketDetail | null;
    // chatMessages included in currentTicket.messages

    // C. Admin State
    stats: SystemStats | null;
    activeTickets: Ticket[];
    systemMode: "MONITOR" | "ADVICE" | "AUTO";
    selectedTicket: string | null; // ID of selected ticket for admin
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    logs: any[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rawPayload: any | null;

    // Actions
    setRole: (role: "employee" | "netops" | null) => void;
    setScreen: (screen: string) => void;
    setModal: (modal: AppState["currentModal"]) => void;
    setGlobalLoading: (loading: boolean) => void;

    setCurrentUser: (user: UserProfile | null) => void;
    setTickets: (tickets: Ticket[]) => void;
    setCurrentTicket: (ticket: TicketDetail | null) => void;
    addMessage: (message: ChatMessage) => void;
    updateTicketStatus: (status: TicketDetail["status"]) => void;

    setStats: (stats: SystemStats | null) => void;
    setActiveTickets: (tickets: Ticket[]) => void;
    setSystemMode: (mode: "MONITOR" | "ADVICE" | "AUTO") => void;
    setSelectedTicket: (id: string | null) => void;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setLogs: (logs: any[]) => void;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setRawPayload: (payload: any) => void;
}

export const useAppStore = create<AppState>((set) => ({
    // Initial State
    currentRole: null,
    currentScreen: "home",
    currentModal: null,
    globalLoading: false,

    currentUser: null,
    tickets: [],
    currentTicket: null,

    stats: null,
    activeTickets: [],
    systemMode: "MONITOR",
    selectedTicket: null,
    logs: [],
    rawPayload: null,

    // Actions
    setRole: (role) => set({ currentRole: role }),
    setScreen: (screen) => set({ currentScreen: screen }),
    setModal: (modal) => set({ currentModal: modal }),
    setGlobalLoading: (loading) => set({ globalLoading: loading }),

    setCurrentUser: (user) => set({ currentUser: user }),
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
    })),

    setStats: (stats) => set({ stats }),
    setActiveTickets: (activeTickets) => set({ activeTickets }),
    setSystemMode: (systemMode) => set({ systemMode }),
    setSelectedTicket: (id) => set({ selectedTicket: id }),
    setLogs: (logs) => set({ logs }),
    setRawPayload: (payload) => set({ rawPayload: payload })
}));

