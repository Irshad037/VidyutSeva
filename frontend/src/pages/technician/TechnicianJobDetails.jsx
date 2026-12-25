

import {
    ArrowLeft,
    Zap,
    MapPin,
    CalendarDays,
    Clock,
    Users,
    Truck,
    ClipboardList,
    Activity,
    AlertTriangle,
    Play,
    CheckCircle2,
    ShieldCheck,
    MessageSquare,
} from "lucide-react";

const Detail = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3">
        <Icon size={19} className="mt-0.5 shrink-0 text-[#61197B]" />
        <div>
            <p className="text-xs text-gray-500">{label}</p>
            <p className="mt-1 text-sm font-semibold text-[#30163C]">
                {value}
            </p>
        </div>
    </div>
);

const ChecklistItem = ({ text }) => (
    <div className="mb-3 flex items-center gap-2 text-sm text-gray-600">
        <CheckCircle2 size={16} className="text-gray-400" />
        {text}
    </div>
);

const TechnicianJobDetails = ({
    selectedJob,
    setSelectedJob,
    severityStyles,
    statusStyles,
    updateJobStatus,
    setShowCompleteModal,
    setNotice,
}) => {
    if (!selectedJob) return null;

    return (
        <div>
            <button
                onClick={() => setSelectedJob(null)}
                className="mb-5 flex items-center gap-2 font-semibold text-[#61197B] hover:text-[#4E1263]"
            >
                <ArrowLeft size={18} />
                Back to Dashboard
            </button>

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
                {/* Main Details */}
                <div className="space-y-6 xl:col-span-2">
                    <div className="rounded-2xl border border-[#D8C6E4] bg-[#FFFEF6] p-5 shadow-sm sm:p-6">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Incident ID
                                </p>
                                <h2 className="mt-1 text-xl font-bold text-[#30163C]">
                                    {selectedJob.id}
                                </h2>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${severityStyles[selectedJob.severity]}`}
                                >
                                    {selectedJob.severity} Priority
                                </span>
                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[selectedJob.status]}`}
                                >
                                    {selectedJob.status}
                                </span>
                            </div>
                        </div>

                        <div className="my-5 border-t border-gray-100" />

                        <div className="grid gap-5 sm:grid-cols-2">
                            <Detail icon={Zap} label="Complaint Category" value={selectedJob.category} />
                            <Detail icon={MapPin} label="Location" value={selectedJob.location} />
                            <Detail icon={CalendarDays} label="Assigned Date" value={selectedJob.assignedDate} />
                            <Detail icon={Clock} label="Estimated Time" value={selectedJob.estimatedTime} />
                            <Detail icon={Users} label="Assigned Team" value={selectedJob.assignedTeam} />
                            <Detail icon={Truck} label="Assigned Vehicle" value={selectedJob.vehicle} />
                        </div>

                        <div className="mt-6 rounded-xl bg-[#FBF7ED] p-4 border border-[#D8C6E4]">
                            <h3 className="mb-2 font-semibold text-[#30163C]">
                                Problem Description
                            </h3>
                            <p className="text-sm leading-6 text-gray-600">
                                {selectedJob.description}
                            </p>
                        </div>
                    </div>

                    {/* Citizen Complaints */}
                    <div className="rounded-2xl border border-[#D8C6E4] bg-[#FFFEF6] p-5 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#30163C]">
                            <ClipboardList className="text-[#61197B]" />
                            Related Citizen Complaints
                        </h3>

                        <div className="space-y-3">
                            {selectedJob.complaintIds.map((id, index) => (
                                <div
                                    key={id}
                                    className="flex items-center justify-between rounded-xl border border-gray-100 p-3"
                                >
                                    <div>
                                        <p className="font-semibold text-[#30163C]">
                                            {id}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            Citizen complaint #{index + 1}
                                        </p>
                                    </div>
                                    <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-medium text-[#61197B]">
                                        Linked Complaint
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* AI Report */}
                    <div className="rounded-2xl border border-[#D8C6E4] bg-[#FFFEF6] p-5 shadow-sm">
                        <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#61197B]">
                            <Activity size={20} />
                            AI Incident Analysis
                        </h3>

                        <div className="mb-4 rounded-xl bg-purple-50 p-4 border border-[#D8C6E4]" >
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-sm font-medium text-gray-600">
                                    AI Analysis Confidence
                                </span>
                                <span className="font-bold text-[#61197B]">
                                    {selectedJob.aiConfidence}%
                                </span>
                            </div>

                            <div className="mt-2 h-2 overflow-hidden rounded-full bg-purple-100">
                                <div
                                    className="h-full rounded-full bg-[#61197B]"
                                    style={{ width: `${selectedJob.aiConfidence}%` }}
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <p className="text-xs font-semibold uppercase text-gray-400">
                                    Suspected Cause
                                </p>
                                <p className="mt-1 text-sm text-gray-700">
                                    {selectedJob.suspectedCause}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs font-semibold uppercase text-gray-400">
                                    Suggested Repair Action
                                </p>
                                <p className="mt-1 text-sm leading-6 text-gray-700">
                                    {selectedJob.action}
                                </p>
                            </div>
                        </div>

                        <p className="mt-4 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                            <AlertTriangle size={17} className="shrink-0" />
                            AI analysis is only a recommendation. Verify the
                            actual fault through field inspection and follow
                            electrical safety procedures.
                        </p>
                    </div>
                </div>

                {/* Job Actions */}
                <div className="space-y-6">
                    <div className="rounded-2xl border border-[#D8C6E4] bg-[#FFFEF6] p-5 shadow-sm">
                        <h3 className="mb-4 text-lg font-bold text-[#30163C]">
                            Update Work Status
                        </h3>

                        {selectedJob.status === "Pending" && (
                            <button
                                onClick={() =>
                                    updateJobStatus(selectedJob.id, "In Progress")
                                }
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#61197B] px-4 py-3 font-semibold text-white hover:bg-[#4E1263]"
                            >
                                <Play size={18} />
                                Accept & Start Work
                            </button>
                        )}

                        {selectedJob.status === "In Progress" && (
                            <button
                                onClick={() => setShowCompleteModal(true)}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700"
                            >
                                <CheckCircle2 size={18} />
                                Mark as Completed
                            </button>
                        )}

                        {selectedJob.status === "Completed" && (
                            <div className="rounded-xl bg-green-50 p-4 text-center">
                                <CheckCircle2
                                    size={30}
                                    className="mx-auto mb-2 text-green-600"
                                />
                                <p className="font-semibold text-green-700">
                                    Work Completed
                                </p>
                                <p className="mt-1 text-xs text-green-600">
                                    This job has been marked as completed.
                                </p>
                            </div>
                        )}

                        <div className="mt-5 border-t border-gray-100 pt-4">
                            <p className="mb-3 text-sm font-semibold text-gray-700">
                                Job Checklist
                            </p>
                            <ChecklistItem text="Review incident details" />
                            <ChecklistItem text="Inspect the reported location" />
                            <ChecklistItem text="Verify the electrical fault" />
                            <ChecklistItem text="Complete repair work" />
                            <ChecklistItem text="Submit completion report" />
                        </div>
                    </div>

                    {/* Assignment Information */}
                    <div className="rounded-2xl border border-[#D8C6E4] bg-[#FFFEF6] p-5 shadow-sm">
                        <h3 className="mb-4 font-bold text-[#30163C]">
                            Assignment Information
                        </h3>

                        <Detail
                            icon={ShieldCheck}
                            label="Assigned By"
                            value={selectedJob.supervisor}
                        />

                        <div className="my-4 border-t border-gray-100" />

                        <Detail
                            icon={Users}
                            label="Team"
                            value={selectedJob.assignedTeam}
                        />

                        <div className="my-4 border-t border-gray-100" />

                        <Detail
                            icon={Truck}
                            label="Vehicle"
                            value={selectedJob.vehicle}
                        />
                    </div>

                    {/* Assistance */}
                    <div className="rounded-2xl bg-[#61197B] p-5 text-white ">
                        <MessageSquare className="mb-3" size={24} />
                        <h3 className="font-bold">Need Assistance?</h3>
                        <p className="mt-2 text-sm leading-6 text-purple-100">
                            Contact your supervisor if you face any issues
                            during the repair work.
                        </p>
                        <button
                            onClick={() =>
                                setNotice(
                                    "Supervisor contact feature will be connected to the backend."
                                )
                            }
                            className="mt-4 w-full rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#61197B] hover:bg-purple-50"
                        >
                            Contact Supervisor
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TechnicianJobDetails;
