
import { useMemo, useState } from "react";
import {
    Activity,
    AlertTriangle,
    ArrowLeft,
    CalendarDays,
    CheckCircle2,
    Clock,
    FileText,
    MapPin,
    MessageSquare,
    Search,
    ShieldCheck,
    Truck,
    User,
    Users,
    Zap,
    ClipboardList,
    Play,
    Check,
    X,
    Phone,
    ImagePlus,
    ChevronRight,
} from "lucide-react";
import Layout from "../../layouts/Layout";
import StatCard from "../admin/staff/components/modals/StatCard";
import TechnicianJobDetails from "./TechnicianJobDetails";

const initialJobs = [
    {
        id: "INC-2026-001",
        complaintIds: ["VS-1001", "VS-1002", "VS-1003", "VS-1004"],
        category: "Power Outage",
        severity: "Critical",
        status: "Pending",
        location: "Sector 15, Navi Mumbai",
        description:
            "Multiple citizens have reported a power outage in the residential area. Initial AI analysis indicates a possible distribution line fault.",
        assignedTeam: "Electrical Repair Team",
        vehicle: "Electric Repair Van",
        supervisor: "Admin Supervisor",
        assignedDate: "13 Dec 2026",
        aiConfidence: 94,
        estimatedTime: "2-3 Hours",
        suspectedCause: "Possible distribution line fault",
        action:
            "Inspect the distribution line, check the local supply connection, and identify the source of the outage.",
        remarks: "",
        completionNote: "",
    },
    {
        id: "INC-2026-002",
        complaintIds: ["VS-1005"],
        category: "Transformer Fault",
        severity: "High",
        status: "In Progress",
        location: "Vashi, Navi Mumbai",
        description:
            "A transformer-related issue has been reported. Nearby citizens are experiencing an interruption in electricity supply.",
        assignedTeam: "Transformer Maintenance Team",
        vehicle: "Heavy Repair Van",
        supervisor: "Admin Supervisor",
        assignedDate: "12 Dec 2026",
        aiConfidence: 89,
        estimatedTime: "3-4 Hours",
        suspectedCause: "Possible transformer malfunction",
        action:
            "Inspect transformer connections and equipment. Follow electrical safety procedures before carrying out repairs.",
        remarks: "",
        completionNote: "",
    },
    {
        id: "INC-2026-003",
        complaintIds: ["VS-1006", "VS-1007"],
        category: "Streetlight Failure",
        severity: "Medium",
        status: "Completed",
        location: "Nerul, Navi Mumbai",
        description:
            "Streetlights are not functioning in the reported area.",
        assignedTeam: "Streetlight Maintenance Team",
        vehicle: "Electric Repair Van",
        supervisor: "Admin Supervisor",
        assignedDate: "11 Dec 2026",
        aiConfidence: 91,
        estimatedTime: "1-2 Hours",
        suspectedCause: "Possible streetlight circuit issue",
        action: "Inspect and repair the affected streetlight circuit.",
        remarks: "",
        completionNote: "Fault repaired and streetlights checked.",
    },
    {
        id: "INC-2026-004",
        complaintIds: ["VS-1008", "VS-1009", "VS-1010"],
        category: "Voltage Fluctuation",
        severity: "High",
        status: "Pending",
        location: "Belapur, Navi Mumbai",
        description:
            "Citizens have reported irregular voltage supply in the area.",
        assignedTeam: "Electrical Inspection Team",
        vehicle: "Inspection Van",
        supervisor: "Admin Supervisor",
        assignedDate: "13 Dec 2026",
        aiConfidence: 87,
        estimatedTime: "2 Hours",
        suspectedCause: "Possible supply voltage instability",
        action:
            "Measure supply voltage and inspect the distribution network.",
        remarks: "",
        completionNote: "",
    },
];

const statusStyles = {
    Pending: "bg-amber-100 text-amber-800",
    "In Progress": "bg-blue-100 text-blue-800",
    Completed: "bg-green-100 text-green-800",
};

const severityStyles = {
    Critical: "bg-red-100 text-red-700",
    High: "bg-orange-100 text-orange-700",
    Medium: "bg-yellow-100 text-yellow-800",
    Low: "bg-green-100 text-green-700",
};

const TechnicianDashboard = () => {
    const [jobs, setJobs] = useState(initialJobs);
    const [selectedJob, setSelectedJob] = useState(null);
    const [activeTab, setActiveTab] = useState("All");
    const [search, setSearch] = useState("");
    const [completionNote, setCompletionNote] = useState("");
    const [showCompleteModal, setShowCompleteModal] = useState(false);
    const [notice, setNotice] = useState("");

    const stats = useMemo(
        () => ({
            total: jobs.length,
            pending: jobs.filter((job) => job.status === "Pending").length,
            progress: jobs.filter((job) => job.status === "In Progress").length,
            completed: jobs.filter((job) => job.status === "Completed").length,
        }),
        [jobs]
    );

    const filteredJobs = jobs.filter((job) => {
        const matchesTab =
            activeTab === "All" || job.status === activeTab;

        const searchText = search.toLowerCase();

        const matchesSearch =
            job.id.toLowerCase().includes(searchText) ||
            job.category.toLowerCase().includes(searchText) ||
            job.location.toLowerCase().includes(searchText) ||
            job.complaintIds.some((id) =>
                id.toLowerCase().includes(searchText)
            );

        return matchesTab && matchesSearch;
    });

    const updateJobStatus = (jobId, status) => {
        setJobs((prev) =>
            prev.map((job) =>
                job.id === jobId ? { ...job, status } : job
            )
        );

        setSelectedJob((prev) =>
            prev && prev.id === jobId ? { ...prev, status } : prev
        );

        setNotice(
            status === "In Progress"
                ? "Work started successfully."
                : "Job status updated successfully."
        );
    };

    const completeJob = () => {
        if (!completionNote.trim()) {
            setNotice("Please enter completion remarks before submitting.");
            return;
        }

        setJobs((prev) =>
            prev.map((job) =>
                job.id === selectedJob.id
                    ? {
                        ...job,
                        status: "Completed",
                        completionNote,
                    }
                    : job
            )
        );

        setSelectedJob({
            ...selectedJob,
            status: "Completed",
            completionNote,
        });

        setShowCompleteModal(false);
        setCompletionNote("");
        setNotice("Work marked as completed successfully.");
    };

    return (
        <Layout currTitle="Dashboard">
            <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
                {/* Page Header */}
                <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <p className="mb-1 text-sm font-semibold text-muted-foreground">
                            TECHNICIAN PORTAL
                        </p>
                        <h1 className="text-2xl font-bold text-primary sm:text-3xl">
                            {selectedJob ? "Job Details" : "My Dashboard"}
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            {selectedJob
                                ? "Review the assigned incident and update its progress."
                                : "Manage your assigned electricity repair jobs."}
                        </p>
                    </div>

                    <div className="flex items-center gap-3 rounded-xl border border-border bg-card   p-3">
                        <div className="rounded-full bg-[#61197B] p-2 text-white">
                            <User size={20} />
                        </div>
                        <div>
                            <p className="font-semibold text-primary">
                                Irshad Ali
                            </p>
                            <p className="text-xs text-gray-500">
                                Field Technician
                            </p>
                        </div>
                        <span className="ml-2 flex items-center gap-1 text-xs font-medium text-green-600">
                            <span className="h-2 w-2 rounded-full bg-green-500" />
                            Online
                        </span>
                    </div>
                </div>

                {notice && (
                    <div className="mb-5 flex items-center justify-between rounded-xl border border-purple-200 bg-purple-50 px-4 py-3 text-sm text-[#61197B]">
                        <span>{notice}</span>
                        <button onClick={() => setNotice("")}>
                            <X size={17} />
                        </button>
                    </div>
                )}

                {selectedJob ? (
                    <TechnicianJobDetails
                        selectedJob={selectedJob}
                        setSelectedJob={setSelectedJob}
                        severityStyles={severityStyles}
                        statusStyles={statusStyles}
                        updateJobStatus={updateJobStatus}
                        setShowCompleteModal={setShowCompleteModal}
                        setNotice={setNotice}
                    />
                ) : (
                    <>
                        {/* Statistics */}
                        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                            <StatCard
                                title="Total Assigned Jobs"
                                value={stats.total}
                                icon={ClipboardList}
                                color="bg-purple-100 text-[#61197B]"
                            />
                            <StatCard
                                title="Pending Jobs"
                                value={stats.pending}
                                icon={Clock}
                                color="bg-amber-100 text-amber-700"
                            />
                            <StatCard
                                title="In Progress"
                                value={stats.progress}
                                icon={Activity}
                                color="bg-blue-100 text-blue-700"
                            />
                            <StatCard
                                title="Completed Jobs"
                                value={stats.completed}
                                icon={CheckCircle2}
                                color="bg-green-100 text-green-700"
                            />
                        </div>

                        {/* Information Banner */}
                        <div className=" mb-7 flex flex-col gap-3 rounded-2xl bg-[#61197B] p-5 text-white sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <div className="mb-2 flex items-center gap-2">
                                    <ShieldCheck size={20} className="text-[#F6B317]" />
                                    <span className="text-sm font-semibold text-purple-100">
                                        Technician Work Portal
                                    </span>
                                </div>
                                <h2 className="text-xl font-bold">
                                    Your assigned work, all in one place.
                                </h2>
                                <p className="mt-1 text-sm text-purple-100">
                                    Review incidents, inspect locations and update repair
                                    progress.
                                </p>
                            </div>
                            <div className="hidden rounded-2xl bg-white/10 p-4 sm:block">
                                <Zap size={36} className="text-[#F6B317]" />
                            </div>
                        </div>

                        {/* Jobs Section */}
                        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-6">
                            <div className="mb-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                                <div>
                                    <h2 className="text-xl font-bold text-primary">
                                        My Assigned Jobs
                                    </h2>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        View and manage the incidents assigned to you.
                                    </p>
                                </div>

                                <div className="relative w-full lg:max-w-xs">
                                    <Search
                                        size={18}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />
                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search incident or location..."
                                        className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#61197B]"
                                    />
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="mb-5 flex gap-2 overflow-x-auto border-b border-gray-100 pb-3">
                                {["All", "Pending", "In Progress", "Completed"].map(
                                    (tab) => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveTab(tab)}
                                            className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition ${activeTab === tab
                                                ? "bg-primary text-background"
                                                : "bg-background text-muted-foreground hover:bg-secondary hover:text-primary"
                                                }`}
                                        >
                                            {tab}
                                            <span className="ml-2 opacity-75">
                                                {tab === "All"
                                                    ? stats.total
                                                    : jobs.filter((job) => job.status === tab).length}
                                            </span>
                                        </button>
                                    )
                                )}
                            </div>

                            {/* Job Cards */}
                            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                                {filteredJobs.map((job) => (
                                    <div
                                        key={job.id}
                                        className="rounded-xl border border-gray-200 p-4 transition hover:border-[#b88ac7] hover:shadow-md sm:p-5"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <p className="text-xs font-medium text-muted-foreground">
                                                    INCIDENT ID
                                                </p>
                                                <h3 className="mt-1 font-bold text-foreground">
                                                    {job.id}
                                                </h3>
                                            </div>

                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${severityStyles[job.severity]}`}
                                            >
                                                {job.severity}
                                            </span>
                                        </div>

                                        <h3 className="mt-4 text-lg font-bold text-primary">
                                            {job.category}
                                        </h3>

                                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                                            {job.description}
                                        </p>

                                        <div className="mt-4 space-y-3 border-t border-gray-100 pt-4">
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <MapPin size={16} className="shrink-0 text-primary" />
                                                {job.location}
                                            </div>

                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <Users size={16} className="shrink-0 text-primary" />
                                                {job.assignedTeam}
                                            </div>

                                            <div className="flex items-center gap-2 text-sm text-muted-foreground ">
                                                <Truck size={16} className="shrink-0 text-primary" />
                                                {job.vehicle}
                                            </div>

                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <ClipboardList
                                                    size={16}
                                                    className="shrink-0 text-primary"
                                                />
                                                {job.complaintIds.length} Citizen Complaints
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
                                            <span
                                                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[job.status]}`}
                                            >
                                                {job.status}
                                            </span>

                                            <button
                                                onClick={() => {
                                                    setSelectedJob(job);
                                                    setNotice("");
                                                }}
                                                className="flex items-center gap-1 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover"
                                            >
                                                View Details
                                                <ChevronRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {filteredJobs.length === 0 && (
                                <div className="py-12 text-center">
                                    <ClipboardList
                                        size={42}
                                        className="mx-auto mb-3 text-gray-300"
                                    />
                                    <h3 className="font-semibold text-gray-700">
                                        No assigned jobs found
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Try changing your search or selected filter.
                                    </p>
                                </div>
                            )}
                        </div>
                    </>
                )}

                {/* Completion Modal */}
                {showCompleteModal && selectedJob && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl">
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="text-xl font-bold text-primary">
                                    Complete Job
                                </h2>
                                <button
                                    onClick={() => setShowCompleteModal(false)}
                                    className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <p className="mb-4 text-sm text-gray-500">
                                Add repair details and completion remarks for{" "}
                                <strong>{selectedJob.id}</strong>.
                            </p>

                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Completion Remarks *
                            </label>

                            <textarea
                                rows={5}
                                value={completionNote}
                                onChange={(e) => setCompletionNote(e.target.value)}
                                placeholder="Describe the repair performed, fault identified and final inspection..."
                                className="w-full rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-[#61197B]"
                            />

                            <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                                <ImagePlus size={16} />
                                Photo evidence upload can be connected to your backend.
                            </p>

                            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                                <button
                                    onClick={() => setShowCompleteModal(false)}
                                    className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={completeJob}
                                    className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
                                >
                                    <Check size={17} />
                                    Submit Completion
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Layout>

    );
};

const Detail = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3">
        <div className="rounded-lg bg-purple-50 p-2 text-[#61197B]">
            <Icon size={18} />
        </div>
        <div className="min-w-0">
            <p className="text-xs text-gray-400">{label}</p>
            <p className="mt-1 break-words text-sm font-semibold text-gray-700">
                {value}
            </p>
        </div>
    </div>
);

const ChecklistItem = ({ text }) => (
    <div className="mb-3 flex items-center gap-3 text-sm text-gray-600">
        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-gray-300">
            <Check size={12} className="text-gray-400" />
        </span>
        {text}
    </div>
);

export default TechnicianDashboard;
