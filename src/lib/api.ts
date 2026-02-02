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

export interface TicketPayload {
    title: string;
    description: string;
    priority: "High" | "Medium" | "Low";
    category: string;
}

// Chat types
export interface ChatMessage {
    id: string;
    sender: "user" | "ai" | "system";
    text: string;
    timestamp: string;
}

export interface TicketDetail {
    id: string;
    title: string;
    status: "WAITING_USER" | "AI_PROCESSING" | "RESOLVED";
    priority: "High" | "Medium" | "Low";
    category: string;
    description: string;
    created_at: string;
    messages: ChatMessage[];
}

export interface SystemStats {
    activeTickets: number;
    avgResponseTime: string;
    aiResolutionRate: string;
    systemHealth: string;
}

// Mock Data
const MOCK_TICKETS = [
    { id: "T-101", title: "Slow Internet", status: "WAITING_USER", priority: "High" },
    { id: "T-102", title: "VPN Connection Failed", status: "AI_PROCESSING", priority: "Medium" },
    { id: "T-103", title: "Email Sync Issue", status: "RESOLVED", priority: "Low" },
];

const MOCK_MESSAGES: ChatMessage[] = [
    { id: "m1", sender: "user", text: "My internet is very slow today.", timestamp: "10:00 AM" },
    { id: "m2", sender: "ai", text: "I understand. I am running network diagnostics now.", timestamp: "10:01 AM" },
];

const MOCK_STATS = {
    activeTickets: 12,
    avgResponseTime: "45s",
    aiResolutionRate: "85%",
    systemHealth: "Healthy",
};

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

    // Chat / Detail endpoints
    fetchTicketDetails: async (id: string) => {
        await delay(600);
        console.log(`[Mock] Fetching details for ticket: ${id}`);
        // Find matches in mock or return generic
        const base = MOCK_TICKETS.find(t => t.id === id) || MOCK_TICKETS[0];
        return {
            data: {
                ...base,
                description: "Sample description",
                category: "Network",
                created_at: "2023-10-27",
                messages: MOCK_MESSAGES
            } as TicketDetail
        };
    },

    postComment: async (id: string, text: string) => {
        await delay(800);
        console.log(`[Mock] Posting comment to ${id}: ${text}`);
        return {
            data: {
                id: `m-${Date.now()}`,
                sender: "user",
                text,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            } as ChatMessage
        };
    },

    resolveTicket: async (id: string) => {
        await delay(1000);
        console.log(`[Mock] Resolving ticket ${id}`);
        return { data: { status: "RESOLVED" } };
    },

    reopenTicket: async (id: string) => {
        await delay(1000);
        console.log(`[Mock] Reopening ticket ${id}`);
        return { data: { status: "WAITING_USER" } }; // Escalated/Active
    },

    // Admin endpoints
    fetchStats: async () => {
        await delay(600);
        console.log("[Mock] Fetching system stats");
        // Update stats based on active tickets
        return { data: MOCK_STATS };
    },

    fetchActiveTickets: async () => {
        // Return only non-resolved tickets for the table
        // Randomly shuffle to look dynamic
        await delay(400);
        return {
            data: MOCK_TICKETS.filter(t => t.status !== "RESOLVED")
        };
    },

    setSystemMode: async (mode: "MONITOR" | "ADVICE" | "AUTO") => {
        await delay(800);
        console.log(`[Mock] System mode set to: ${mode}`);
        return { data: { mode } };
    },

    resetSystem: async () => {
        await delay(1500);
        console.log("[Mock] System Reset");
        return { success: true };
    },

    uploadSOP: async (formData: FormData) => {
        await delay(2000); // Simulate upload time
        console.log("[Mock] Uploading SOP", formData);
        return { success: true };
    },

    // Ticket Detail & Admin Actions
    fetchTicketLogs: async (id: string) => {
        await delay(800);
        return {
            data: [
                { timestamp: "10:00:01", level: "INFO", message: `Processing Ticket ${id} intake...` },
                { timestamp: "10:00:02", level: "DEBUG", message: "NLP Confidence: 0.98" },
                { timestamp: "10:00:05", level: "WARN", message: "PII Detected: [EMAIL_MASKED]" },
                { timestamp: "10:00:08", level: "INFO", message: "Routing to Tier 2 Network Queue" },
            ]
        };
    },

    fetchRawPayload: async (id: string) => {
        await delay(600);
        return {
            data: {
                metadata: {
                    id: id,
                    source: "user_portal",
                    version: "v2.1"
                },
                payload: {
                    user_ref: "u-1234",
                    intent: "connectivity_issue",
                    sentiment: "negative",
                    raw_text: "My internet is completely down since morning."
                },
                diagnostics: {
                    latency: "N/A",
                    packet_loss: "100%",
                    last_hop: "192.168.1.1"
                }
            }
        };
    },

    escalateTicket: async (id: string) => {
        await delay(2000);
        console.log(`[Mock] Escalating ${id}`);
        return { success: true };
    },

    triggerRollback: async (id: string) => {
        await delay(2500);
        console.log(`[Mock] Rolling back ${id}`);
        return { success: true };
    }
};
