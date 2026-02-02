"use client";

import { Users, Shield, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import TopBar from "@/components/TopBar";

export default function RoleSelection() {
  const [hoveredRole, setHoveredRole] = useState<"user" | "admin" | null>(null);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-background p-6 pt-24 relative overflow-hidden transition-colors duration-300">
      <TopBar />

      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-primary/5 rounded-full blur-3xl opacity-60 animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute -bottom-[20%] -right-[10%] w-[70vw] h-[70vw] bg-cta/5 rounded-full blur-3xl opacity-60 animate-pulse" style={{ animationDuration: '10s' }} />
      </div>

      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">

        {/* User Portal Card */}
        <Link
          href="/user"
          className="group relative bg-surface border border-border rounded-3xl p-8 hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center overflow-hidden"
          onMouseEnter={() => setHoveredRole("user")}
          onMouseLeave={() => setHoveredRole(null)}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="relative z-10 w-20 h-20 rounded-2xl bg-background border border-border flex items-center justify-center mb-6 shadow-soft group-hover:scale-110 transition-transform duration-300">
            <Users className="w-10 h-10 text-primary" />
          </div>

          <h2 className="text-3xl font-heading font-bold text-text mb-3">
            I am Employee
          </h2>
          <p className="text-text-muted mb-8 text-lg font-body">
            Get instant support, track requests, and access self-help tools.
          </p>

          <div className="mt-auto flex items-center gap-2 font-semibold text-primary group-hover:gap-3 transition-all duration-300">
            Enter Portal <ArrowRight className="w-5 h-5" />
          </div>
        </Link>

        {/* Admin Console Card */}
        <Link
          href="/admin"
          className="group relative bg-surface border border-border rounded-3xl p-8 hover:shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center overflow-hidden"
          onMouseEnter={() => setHoveredRole("admin")}
          onMouseLeave={() => setHoveredRole(null)}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cta/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <div className="relative z-10 w-20 h-20 rounded-2xl bg-background border border-border flex items-center justify-center mb-6 shadow-soft group-hover:scale-110 transition-transform duration-300">
            <Shield className="w-10 h-10 text-cta" />
          </div>

          <h2 className="text-3xl font-heading font-bold text-text mb-3">
            I am NetOps
          </h2>
          <p className="text-text-muted mb-8 text-lg font-body">
            Monitor network health, manage tickets, and oversee AI operations.
          </p>

          <div className="mt-auto flex items-center gap-2 font-semibold text-cta group-hover:gap-3 transition-all duration-300">
            Access Console <ArrowRight className="w-5 h-5" />
          </div>
        </Link>
      </div>

      <div className="mt-12 text-text-muted text-center relative z-10 font-body">
        <p className="opacity-80">System Operational • v2.0.4</p>
      </div>
    </main>
  );
}
