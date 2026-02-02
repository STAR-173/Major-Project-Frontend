import { create } from "zustand";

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

    setUserRole: (role: "guest" | "employee" | "admin") => void;
    setLoading: (loading: boolean) => void;
    setTickets: (tickets: Ticket[]) => void;
}

export const useAppStore = create<AppState>((set) => ({
    userRole: "guest",
    isLoading: false,
    tickets: [],

    setUserRole: (role) => set({ userRole: role }),
    setLoading: (loading) => set({ isLoading: loading }),
    setTickets: (tickets) => set({ tickets }),
}));
