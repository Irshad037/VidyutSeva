
import React, { useState } from "react";
import {
    Plus,
    ClipboardList,
    Search,
    SlidersHorizontal,
    Sparkles,
    ArrowRight,
    LoaderCircle,
    RefreshCw,
    Trash2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import Layout from "../../../layouts/Layout"; 
import { useMyComplaints } from "../../../hooks/complaints/citizen/useMyComplaints";
import { useDeleteComplaint } from "../../../hooks/complaints/citizen/useDeleteComplaint";

const AllComplaint = () => {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const deleteComplaintMutation = useDeleteComplaint();

    const {
        data,
        isPending,
        isError,
        error,
        refetch,
        isFetching,
    } = useMyComplaints();

    // Actual API data
    const complaints = data?.data?.complaints || [];

    // Statistics
    const totalComplaints = complaints.length;

    const inProgressComplaints = complaints.filter(
        (complaint) =>
            !["Resolved", "Rejected"].includes(complaint.status)
    ).length;

    const resolvedComplaints = complaints.filter(
        (complaint) => complaint.status === "Resolved"
    ).length;

    // Search complaints
    const filteredComplaints = complaints.filter((complaint) => {
        const searchValue = search.toLowerCase();

        return (
            complaint.complaintId?.toLowerCase().includes(searchValue) ||
            complaint.category?.toLowerCase().includes(searchValue) ||
            complaint.location?.address?.toLowerCase().includes(searchValue) ||
            complaint.description?.toLowerCase().includes(searchValue)
        );
    });

    // Status styling
    const getStatusStyle = (status) => {
        switch (status) {
            case "Resolved":
                return "bg-green-100 text-green-700";

            case "Rejected":
                return "bg-red-100 text-red-700";

            case "In Progress":
            case "Assigned":
                return "bg-orange-100 text-orange-700";

            case "Under Review":
                return "bg-blue-100 text-blue-700";

            default:
                return "bg-yellow-100 text-yellow-700";
        }
    };

    return (
        <Layout parentTitle="Complaint" currTitle="View-complaint">
            <div className="min-h-screen bg-background px-4 py-4 pb-10 md:px-6 lg:px-10 fontcorm">

                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h1 className="mt-2 text-3xl font-bold text-primary">
                            My Complaints
                        </h1>

                        <p className="mt-2 text-muted-foreground">
                            Track your electricity service requests.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/citizen/complaint")}
                        aria-label="Create complaint"
                        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-primary text-background  transition hover:bg-primary-hover"
                    >
                        <Plus size={22} />
                    </button>
                </div>

                {/* Statistics */}
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">

                    <div className="rounded-xl border border-border bg-card p-4 sm:col-span-2">
                        <div className="flex items-center justify-between">
                            <p className="text-muted-foreground">
                                Total complaints
                            </p>

                            <ClipboardList size={20} className="text-primary" />
                        </div>

                        <h2 className="mt-2 text-3xl font-bold text-primary">
                            {totalComplaints}
                        </h2>

                        <p className="mt-1 text-sm text-muted-foreground">
                            All submitted requests
                        </p>
                    </div>

                    <div className="rounded-xl border border-border bg-card p-4">
                        <p className="text-muted-foreground">In progress</p>

                        <h2 className="mt-2 text-2xl font-bold text-[#A66A00]">
                            {inProgressComplaints}
                        </h2>
                    </div>

                    <div className="rounded-xl border border-border bg-card p-4">
                        <p className="text-muted-foreground">Resolved</p>

                        <h2 className="mt-2 text-2xl font-bold text-[#287547]">
                            {resolvedComplaints}
                        </h2>
                    </div>
                </div>

                {/* Complaint List */}
                <div className="mt-4 rounded-xl border border-border bg-card p-4">

                    {/* Search */}
                    <div className="flex items-center gap-3 border-b border-[#EDE3F0] py-2  bg-input px-2">
                        <Search size={20} className="shrink-0 text-muted-foreground" />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search complaint ID or issue"
                            className="w-full bg-transparent text-primary outline-none placeholder:text-muted-foreground"
                        />

                        <button
                            type="button"
                            onClick={() => refetch()}
                            aria-label="Refresh complaints"
                            className="cursor-pointer text-primary transition hover:text-primary-hover"
                        >
                            <RefreshCw
                                size={20}
                                className={isFetching ? "animate-spin" : ""}
                            />
                        </button>
                    </div>

                    {/* Loading */}
                    {isPending && (
                        <div className="flex flex-col items-center justify-center py-16">
                            <LoaderCircle
                                size={36}
                                className="animate-spin text-[#61197B]"
                            />

                            <p className="mt-3 text-muted-foreground">
                                Loading your complaints...
                            </p>
                        </div>
                    )}

                    {/* Error */}
                    {isError && (
                        <div className="py-12 text-center">
                            <p className="font-semibold text-red-600">
                                Failed to load complaints
                            </p>

                            <p className="mt-2 text-sm text-muted-foreground">
                                {error?.response?.data?.message ||
                                    error?.message ||
                                    "Something went wrong."}
                            </p>

                            <button
                                onClick={() => refetch()}
                                className="mt-4 rounded-lg bg-[#61197B] px-5 py-2 text-white hover:bg-[#7B3097]"
                            >
                                Try again
                            </button>
                        </div>
                    )}

                    {/* Complaints */}
                    {!isPending && !isError && (
                        <div className="mt-5 space-y-5">

                            {filteredComplaints.length > 0 ? (
                                filteredComplaints.map((complaint) => {
                                    const aiSummary =
                                        complaint.aiAnalysis?.summary;

                                    return (
                                        <div
                                            key={complaint._id}
                                            className="border-b border-border pb-5 last:border-0"
                                        >
                                            {/* Complaint Information */}
                                            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                                                <div>
                                                    <p className="text-sm text-muted-foreground">
                                                        {complaint.complaintId}
                                                    </p>

                                                    <h3 className="mt-1 text-lg font-semibold text-primary">
                                                        {complaint.category}
                                                    </h3>

                                                    <p className="mt-1 text-sm text-muted-foreground">
                                                        {complaint.location?.address ||
                                                            complaint.consumer?.address ||
                                                            "Location not provided"}
                                                    </p>
                                                </div>

                                                <div className="flex flex-row items-center gap-3 sm:flex-col sm:items-end sm:gap-1">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-sm font-medium ${getStatusStyle(
                                                            complaint.status
                                                        )}`}
                                                    >
                                                        {complaint.status}
                                                    </span>

                                                    <span className="text-sm text-muted-foreground">
                                                        {complaint.priority} priority
                                                    </span>
                                                </div>
                                            </div>

                                            {/* AI Analysis */}
                                            {(aiSummary ||
                                                complaint.aiAnalysis?.isDuplicate ||
                                                complaint.aiAnalysis?.identifiedCategory) && (
                                                <div className="mt-4 rounded-lg bg-[#F5EDF7] p-4">
                                                    <div className="flex items-center gap-2 text-[#61197B]">
                                                        <Sparkles size={20} />

                                                        <h4 className="font-semibold">
                                                            AI issue analysis
                                                        </h4>
                                                    </div>

                                                    <p className="mt-3 text-sm leading-6 text-[#5F5066]">
                                                        {aiSummary ||
                                                            complaint.aiAnalysis?.identifiedCategory ||
                                                            "Similar complaint detected."}
                                                    </p>

                                                    {complaint.aiAnalysis?.isDuplicate && (
                                                        <p className="mt-2 text-xs font-medium text-[#61197B]">
                                                            Similar complaints detected.
                                                        </p>
                                                    )}
                                                </div>
                                            )}

                                            {/* Details */}
                                            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                                                <button
                                                    onClick={() =>
                                                        navigate(
                                                            `/citizen/view-complaint/${complaint.complaintId}`
                                                        )
                                                    }
                                                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-background transition hover:bg-primary-hover "
                                                >
                                                    View complaint details
                                                    <ArrowRight size={18} />
                                                </button>

                                                {complaint.status === "Pending" && (
                                                    <button
                                                        type="button"
                                                        disabled={deleteComplaintMutation.isPending}
                                                        onClick={() => {
                                                            const confirmed = window.confirm(
                                                                `Are you sure you want to delete complaint ${complaint.complaintId}? This action cannot be undone.`
                                                            );

                                                            if (confirmed) {
                                                                deleteComplaintMutation.mutate(
                                                                    complaint.complaintId
                                                                );
                                                            }
                                                        }}
                                                        className="cursor-pointer flex items-center justify-center gap-2 rounded-full border border-border px-5 py-3 font-semibold text-primary transition hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
                                                    >
                                                        <Trash2 size={18} />
                                                        {deleteComplaintMutation.isPending
                                                            ? "Deleting..."
                                                            : "Delete"}
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="py-10 text-center">
                                    <ClipboardList
                                        size={36}
                                        className="mx-auto text-[#B8A5C2]"
                                    />

                                    <p className="mt-3 font-medium text-primary">
                                        {search
                                            ? "No complaints found"
                                            : "You haven't registered any complaints yet"}
                                    </p>

                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {search
                                            ? "Try another complaint ID or search term."
                                            : "Your submitted complaints will appear here."}
                                    </p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

            </div>
        </Layout>
    );
};

export default AllComplaint;
