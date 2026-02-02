"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";
import Link from "next/link";

import { MockService } from "@/lib/api";
import LoadingOverlay from "@/components/LoadingOverlay";
import TicketSuccessModal from "@/components/TicketSuccessModal";

// User Portal Design System
// CSS variables are active via layout wrapper

const ticketSchema = z.object({
    title: z.string().min(10, "Title must be at least 10 characters").max(100, "Title max 100 characters"),
    description: z.string().min(30, "Description must be at least 30 characters").max(2000, "Description max 2000 characters"),
    category: z.string().min(1, "Please select a category"),
    priority: z.enum(["High", "Medium", "Low"]),
});

type TicketFormValues = z.infer<typeof ticketSchema>;

export default function NewTicketPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<TicketFormValues>({
        resolver: zodResolver(ticketSchema),
        defaultValues: {
            priority: "Medium",
        },
    });

    const descriptionValue = watch("description") || "";
    const titleValue = watch("title") || "";

    const onSubmit = async (data: TicketFormValues) => {
        setIsSubmitting(true);
        try {
            await MockService.createTicket(data);
            setShowSuccess(true);
        } catch {
            toast.error("Failed to create ticket", {
                description: "Please check your connection and try again.",
                icon: <AlertCircle className="w-5 h-5" />,
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCloseSuccess = () => {
        setShowSuccess(false);
        router.push("/user");
    };

    return (
        <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="mb-8">
                <Link
                    href="/user"
                    className="inline-flex items-center text-secondary hover:text-primary transition-colors mb-4"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Tickets
                </Link>
                <h1 className="text-3xl font-bold text-text mb-2 font-heading">New Ticket</h1>
                <p className="text-secondary font-body">Report an issue to the network operations team.</p>
            </div>

            <div className="card bg-white p-6 md:p-8 rounded-card shadow-md">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                    {/* Title */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-text">Issue Title <span className="text-red-500">*</span></label>
                        <input
                            {...register("title")}
                            placeholder="e.g., Internet connection dropping frequently"
                            className={`w-full input ${errors.title ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}`}
                        />
                        <div className="flex justify-between text-xs text-secondary">
                            <span className="text-red-500">{errors.title?.message}</span>
                            <span>{titleValue.length}/100</span>
                        </div>
                    </div>

                    {/* Category */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-text">Category <span className="text-red-500">*</span></label>
                        <select
                            {...register("category")}
                            className={`w-full input ${errors.category ? "border-red-500" : ""}`}
                        >
                            <option value="">Select a category</option>
                            <option value="Hardware">Hardware Issue</option>
                            <option value="Software">Software/Application</option>
                            <option value="Network">Network/Connectivity</option>
                            <option value="Access">Access/Permissions</option>
                        </select>
                        {errors.category && <p className="text-xs text-red-500">{errors.category.message}</p>}
                    </div>

                    {/* Priority */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-text">Priority <span className="text-red-500">*</span></label>
                        <div className="flex gap-4">
                            {["Low", "Medium", "High"].map((p) => (
                                <label key={p} className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        value={p}
                                        {...register("priority")}
                                        className="w-4 h-4 text-cta border-gray-300 focus:ring-cta"
                                    />
                                    <span className={p === "High" ? "text-red-600 font-medium" : "text-text"}>{p}</span>
                                </label>
                            ))}
                        </div>
                        {errors.priority && <p className="text-xs text-red-500">{errors.priority.message}</p>}
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-text">Description <span className="text-red-500">*</span></label>
                        <textarea
                            {...register("description")}
                            rows={6}
                            placeholder="Please provide detailed information about the issue..."
                            className={`w-full input resize-y ${errors.description ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""}`}
                        />
                        <div className="flex justify-between text-xs text-secondary">
                            <span className="text-red-500">{errors.description?.message}</span>
                            <span>{descriptionValue.length}/2000</span>
                        </div>
                    </div>

                    {/* Submit Action */}
                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? "Submitting..." : (
                                <>
                                    <CheckCircle className="w-5 h-5" />
                                    Submit Ticket
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            {isSubmitting && <LoadingOverlay />}
            {showSuccess && <TicketSuccessModal onClose={handleCloseSuccess} />}
        </div>
    );
}
