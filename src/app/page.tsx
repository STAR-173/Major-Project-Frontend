"use client";

import { useState, useEffect } from "react";
// Remove Link
// import Link from "next/link"; 
import { useRouter } from "next/navigation";
import { Zap, Users, Shield, ArrowRight } from "lucide-react";
import { useAppStore, Ticket } from "@/state/store";
import { MockService } from "@/lib/api";
import { safeApiCall } from "@/lib/api-wrapper";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { setRole, setCurrentUser, setGlobalLoading, setStats, setTickets } = useAppStore();

  // Simulate app initialization
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleEmployeeEntry = async () => {
    setGlobalLoading(true);
    try {
      // Simulate User Fetch
      setCurrentUser({ id: "u-123", name: "Alice", role: "employee" });
      setRole("employee");

      // API Call as per requirements
      const res = await safeApiCall(() => MockService.fetchUserTickets("u-123"), "Fetch History");
      if (res) {
        setTickets(res.data as Ticket[]);
        router.push("/user");
      }
    } finally {
      setGlobalLoading(false);
    }
  };

  const handleNetOpsEntry = async () => {
    setGlobalLoading(true);
    try {
      setCurrentUser({ id: "a-001", name: "Admin", role: "netops" });
      setRole("netops");

      // API Call
      const res = await safeApiCall(MockService.fetchStats, "Fetch Stats");
      if (res) {
        setStats(res.data);
        router.push("/admin");
      }
    } finally {
      setGlobalLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="relative animate-pulse">
          <div className="w-32 h-32 bg-surface border-2 border-primary rounded-[50%] flex items-center justify-center shadow-xl">
            <Zap className="w-12 h-12 text-primary animate-bounce" />
          </div>
          <p className="absolute -bottom-12 left-0 right-0 text-center text-text-muted text-sm font-medium tracking-wide">
            INITIALIZING
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-background p-6 relative">
      <ThemeToggle className="absolute top-6 right-6" />

      <div className="w-full max-w-4xl animate-[fadeIn_0.5s_ease-out]">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-surface border border-border rounded-2xl mb-6 text-primary shadow-soft">
            <Users className="w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            Who are you?
          </h1>
          <p className="text-text-muted text-lg max-w-lg mx-auto">
            Select your role to access the appropriate support portal.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Employee Link */}
          <button
            onClick={handleEmployeeEntry}
            className="group relative bg-surface p-8 rounded-2xl shadow-soft hover:shadow-card transition-all duration-300 border border-transparent hover:border-primary hover:-translate-y-1 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex items-start justify-between mb-8">
              <div className="p-3 bg-background rounded-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300 text-primary">
                <Users className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
            </div>
            <h2 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors text-left text-text">
              I am Employee
            </h2>
            <p className="text-text-muted group-hover:text-text transition-colors text-left">
              Access support tickets, report issues, and view history.
            </p>
          </button>

          {/* NetOps Link */}
          <button
            onClick={handleNetOpsEntry}
            className="group relative bg-surface p-8 rounded-2xl shadow-soft hover:shadow-card transition-all duration-300 border border-transparent hover:border-text group-hover:border-primary hover:-translate-y-1 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-cta opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex items-start justify-between mb-8">
              <div className="p-3 bg-background rounded-xl text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                <Shield className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-secondary group-hover:translate-x-1 transition-all duration-300" />
            </div>
            <h2 className="text-2xl font-bold mb-2 group-hover:text-secondary transition-colors text-left text-text">
              I am NetOps
            </h2>
            <p className="text-text-muted group-hover:text-text transition-colors text-left">
              Monitor network status, manage tickets, and system controls.
            </p>
          </button>
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-text-muted">
            AI-Powered Network Support System v1.0
          </p>
        </div>
      </div>
    </main>
  );
}
