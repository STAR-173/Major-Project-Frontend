import axios from "axios";

// Create Axios instance with base configuration
export const api = axios.create({
    baseURL: "/api", // Mocked base URL
    timeout: 5000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Mock delay to simulate network latency
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock Data
const MOCK_TICKETS = [
    { id: "T-101", title: "Slow Internet", status: "WAITING_USER", priority: "High" },
    { id: "T-102", title: "VPN Connection Failed", status: "AI_PROCESSING", priority: "Medium" },
    { id: "T-103", title: "Email Sync Issue", status: "RESOLVED", priority: "Low" },
];

const MOCK_STATS = {
    activeTickets: 12,
    avgResponseTime: "45s",
    aiResolutionRate: "85%",
    systemHealth: "Healthy",
};

interface TicketPayload {
    title: string;
    description: string;
    priority: "High" | "Medium" | "Low";
    category: string;
}

// API Methods with mocked implementations
export const MockService = {
    // User endpoints
    fetchUserTickets: async (userId: string) => {
        await delay(800);
        console.log(`[Mock] Fetching tickets for user: ${userId}`);
        return { data: MOCK_TICKETS };
    },

    createTicket: async (ticketData: TicketPayload) => {
        await delay(1200);
        console.log("[Mock] Creating ticket:", ticketData);
        return { data: { id: `T-${Math.floor(Math.random() * 1000)}`, ...ticketData, status: "AI_PROCESSING" } };
    },

    // Admin endpoints
    fetchStats: async () => {
        await delay(600);
        console.log("[Mock] Fetching system stats");
        return { data: MOCK_STATS };
    },
};
