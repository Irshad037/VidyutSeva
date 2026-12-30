
import React from "react";
import {
    Globe,
    ChevronDown,
    Check,
    Zap,
    MapPin,
    Plus,
    Paperclip,
    LoaderCircle,
    AlertCircle,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import Layout from "../../../layouts/Layout";
import { useComplaintDetails } from "../../../hooks/complaints/citizen/useComplaintDetails";

const ViewComplaint = () => {
    const navigate = useNavigate();
    const { complaintId } = useParams();
    console.log("Complaint ID from URL:", complaintId);

    const {
        data,
        isPending,
        isError,
        error,
        refetch,
        isFetching,
    } = useComplaintDetails(complaintId);

    const complaint = data?.data?.complaint;

    const formatDate = (date) => {
        if (!date) return "Not recorded";

        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const statusOrder = [
        "Pending",
        "Under Review",
        "Assigned",
        "In Progress",
        "Resolved",
    ];

    const currentStatus = complaint?.status;
    const currentIndex = statusOrder.indexOf(currentStatus);

    const steps = [
        {
            title: "Complaint registered",
            completed: true,
            time: formatDate(complaint?.createdAt),
        },
        {
            title: "AI analysis completed",
            completed: Boolean(complaint?.aiAnalysis?.processedAt),
            time: formatDate(complaint?.aiAnalysis?.processedAt),
        },
        {
            title: "Technician assigned",
            completed: Boolean(complaint?.assignedTechnician) ||
                ["In Progress", "Resolved"].includes(currentStatus),
            time: "Assignment timestamp not available",
        },
        {
            title: "Repair work started",
            completed: ["In Progress", "Resolved"].includes(currentStatus),
            time: ["In Progress", "Resolved"].includes(currentStatus)
                ? "Work started (exact time not recorded)"
                : "Pending",
        },
        {
            title: "Resolved",
            completed: currentStatus === "Resolved",
            time: complaint?.resolvedAt
                ? formatDate(complaint.resolvedAt)
                : "Pending",
        },
    ];

    // Loading
    if (isPending) {
        return (
            <Layout parentTitle="Complaint" currTitle="View-complaint">
                <div className="flex min-h-[70vh] flex-col items-center justify-center bg-background">
                    <LoaderCircle
                        size={40}
                        className="animate-spin text-primary"
                    />
                    <p className="mt-4 text-muted-foreground">
                        Loading complaint details...
                    </p>
                </div>
            </Layout>
        );
    }

    // Error
    if (isError || !complaint) {
        return (
            <Layout parentTitle="Complaint" currTitle="View-complaint">
                <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F7F2E8] px-4 text-center">
                    <AlertCircle size={42} className="text-red-500" />

                    <h2 className="mt-4 text-xl font-bold text-primary">
                        Unable to load complaint
                    </h2>

                    <p className="mt-2 text-sm text-muted-foreground">
                        {error?.response?.data?.message ||
                            "Complaint not found or you don't have access to it."}
                    </p>

                    <button
                        onClick={() => refetch()}
                        disabled={isFetching}
                        className="mt-5 rounded-lg bg-[#61197B] px-5 py-2 text-white"
                    >
                        {isFetching ? "Retrying..." : "Try again"}
                    </button>
                </div>
            </Layout>
        );
    }

    const statusStyle =
        currentStatus === "Resolved"
            ? "bg-green-100 text-green-700"
            : currentStatus === "Rejected"
                ? "bg-red-100 text-red-700"
                : currentStatus === "In Progress" ||
                    currentStatus === "Assigned"
                    ? "bg-orange-100 text-orange-700"
                    : "bg-background text-primary";

    const assignedTeam =
        complaint.assignedTeam?.name ||
        complaint.assignedTeam?.department ||
        "Not assigned yet";

    const assignedTechnician =
        complaint.assignedTechnician?.name ||
        "Not assigned yet";

    return (
        <Layout parentTitle="Complaint" currTitle={complaint.complaintId}>
            <div className="min-h-screen bg-background px-4 py-4 pb-10 md:px-6 lg:px-10 fontcorm">

                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-primary md:text-4xl">
                            Complaint status
                        </h1>

                        <p className="mt-3 text-muted-foreground">
                            Follow the progress of your complaint from registration to resolution.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="hidden items-center gap-2 text-sm text-primary sm:flex"
                    >
                        <Globe size={18} className="text-muted-foreground" />
                        English
                        <ChevronDown size={15} />
                    </button>
                </div>

                {/* Main Content */}
                <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">

                    {/* Complaint Timeline */}
                    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-9">

                        {/* Complaint ID */}
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <p className="text-sm text-muted-foreground">
                                    Complaint ID
                                </p>

                                <h2 className="mt-2 font-bold text-primary">
                                    {complaint.complaintId}
                                </h2>
                            </div>

                            <span className={`rounded-full px-4 py-1 text-sm font-semibold ${statusStyle}`}>
                                {currentStatus}
                            </span>
                        </div>

                        <div className="my-7 border-t border-border" />

                        {/* Timeline */}
                        <div>
                            {steps.map((step, index) => {
                                const last = index === steps.length - 1;

                                const active =
                                    !step.completed &&
                                    (
                                        (index === 1 && currentStatus === "Pending") ||
                                        (index === 2 && currentStatus === "Assigned") ||
                                        (index === 3 && currentStatus === "In Progress") ||
                                        (index === 4 && currentStatus === "Resolved")
                                    );

                                return (
                                    <div key={step.title} className="flex gap-4">

                                        <div className="flex flex-col items-center">
                                            <div
                                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 ${step.completed
                                                        ? "border-border bg-primary text-background"
                                                        : active
                                                            ? "border-border bg-card-blur text-primary"
                                                            : "border-border bg-background text-[#806B8A]"
                                                    }`}
                                            >
                                                {step.completed ? (
                                                    <Check size={19} />
                                                ) : (
                                                    <Zap size={19} />
                                                )}
                                            </div>

                                            {!last && (
                                                <div
                                                    className={`min-h-[54px] w-0.5 ${step.completed
                                                            ? "bg-primary"
                                                            : "bg-background"
                                                        }`}
                                                />
                                            )}
                                        </div>

                                        <div className="pb-8 pt-2">
                                            <h3
                                                className={`font-bold ${step.completed
                                                        ? "text-foreground "
                                                        : active
                                                            ? " text-primary "
                                                            : " text-muted-foreground "
                                                    }`}
                                            >
                                                {step.title}
                                            </h3>

                                            <p className="mt-2 text-sm text-muted-foreground">
                                                {step.time}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {currentStatus === "Rejected" && (
                            <div className="mt-3 rounded-lg bg-red-50 p-4 text-sm text-red-700">
                                This complaint has been rejected. Please contact support for more information.
                            </div>
                        )}
                    </div>

                    {/* Right Side */}
                    <div className="space-y-6">

                        {/* Complaint Summary */}
                        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                            <h2 className="text-lg font-bold text-primary">
                                Complaint summary
                            </h2>

                            <div className="mt-6 space-y-5">

                                <div>
                                    <p className="text-sm text-foreground">
                                        Issue
                                    </p>

                                    <p className="mt-2 text-muted-foreground">
                                        {complaint.description}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-foreground">
                                        Category
                                    </p>

                                    <p className="mt-2 text-muted-foreground">
                                        {complaint.category}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-foreground">
                                        Location
                                    </p>

                                    <p className="mt-2 flex items-center gap-2 text-muted-foreground">
                                        <MapPin size={17} className="shrink-0 text-[#61197B]" />
                                        {complaint.location?.address ||
                                            complaint.consumer?.address ||
                                            "Location not provided"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-foreground">
                                        Priority
                                    </p>

                                    <p className="mt-2 font-semibold text-muted-foreground">
                                        {complaint.priority}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-foreground">
                                        Assigned team
                                    </p>

                                    <p className="mt-2 text-muted-foreground">
                                        {assignedTeam}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-foreground">
                                        Assigned technician
                                    </p>

                                    <p className="mt-2 text-muted-foreground">
                                        {assignedTechnician}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Uploaded Images */}
                        {complaint.images?.length > 0 && (
                            <div className="rounded-2xl border border-[#DECBE5] bg-[#FFFCF5] p-6 shadow-sm">
                                <h2 className="font-bold text-primary">
                                    Uploaded evidence
                                </h2>

                                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                                    {complaint.images.map((image) => (
                                        <a
                                            key={image._id || image.publicId}
                                            href={image.url}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            <img
                                                src={image.url}
                                                alt="Complaint evidence"
                                                className="h-28 w-full rounded-lg border border-[#DECBE5] object-cover"
                                            />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Register Another Complaint */}
                        <button
                            type="button"
                            onClick={() => navigate("/citizen/complaint")}
                            className="flex w-full items-center justify-center gap-2 cursor-pointer rounded-xl border border-border px-4 py-3 text-primary transition hover:bg-secondary"
                        >
                            <Plus size={18} />
                            Register another complaint
                        </button>

                        {/* Help */}
                        <div className="flex items-center gap-3 rounded-2xl bg-card-blur p-5 text-sm text-muted-foreground">
                            <Paperclip size={18} />

                            <span>
                                Need help? Call{" "}
                                <a
                                    href="tel:1912"
                                    className="ml-1 font-bold text-primary hover:underline"
                                >
                                    1912
                                </a>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default ViewComplaint;
