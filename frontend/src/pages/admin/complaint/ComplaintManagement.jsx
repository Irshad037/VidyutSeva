
import React, { useMemo, useState } from "react";
import {
  Search,
  Filter,
  Zap,
  AlertTriangle,
  Clock,
  MapPin,
  Users,
  Truck,
  BrainCircuit,
  FileText,
  CheckCircle2,
  XCircle,
  Eye,
  ChevronRight,
  ShieldCheck,
  User,
  Calendar,
  Activity,
  ClipboardList,
  X,
  Check,
  RefreshCw,
} from "lucide-react";
import Layout from "../../../layouts/Layout";
import StatCard from "./components/StatCard";
import Field from "./components/Field";
import IndividualComplaintModal from "./components/IndividualComplaintModal";
import IncidentReportModal from "./components/IncidentReportModal";

const initialIncidents = [
  {
    id: "INC-2026-001",
    title: "Power Outage",
    category: "Power Outage",
    area: "Andheri East, Mumbai",
    severity: "High",
    status: "Pending Approval",
    confidence: 94,
    complaints: 4,
    time: "10 minutes ago",
    description:
      "Multiple citizens have reported electricity supply interruption in the same locality.",
    suspectedCause: "Possible distribution network fault",
    team: "Electrical Repair Team",
    vehicle: "Electric Van 02",
    technician: "Rahul Sharma",
    action: "Inspect the local distribution network and identify the fault.",
    complaintIds: ["VS-1001", "VS-1002", "VS-1003", "VS-1004"],
  },
  {
    id: "INC-2026-002",
    title: "Transformer Fault",
    category: "Transformer",
    area: "Powai, Mumbai",
    severity: "Critical",
    status: "Pending Approval",
    confidence: 89,
    complaints: 3,
    time: "25 minutes ago",
    description:
      "Citizens have reported unusual sounds and electricity interruptions near a transformer.",
    suspectedCause: "Possible transformer malfunction",
    team: "Transformer Maintenance Team",
    vehicle: "Heavy Repair Van 01",
    technician: "Amit Patil",
    action: "Inspect transformer condition and check electrical connections.",
    complaintIds: ["VS-1005", "VS-1006", "VS-1007"],
  },
  {
    id: "INC-2026-003",
    title: "Damaged Streetlight",
    category: "Streetlight",
    area: "Bandra West, Mumbai",
    severity: "Medium",
    status: "Approved",
    confidence: 91,
    complaints: 2,
    time: "1 hour ago",
    description:
      "Two citizens reported a non-functional streetlight in the same street.",
    suspectedCause: "Possible streetlight circuit failure",
    team: "Streetlight Maintenance Team",
    vehicle: "Electric Van 03",
    technician: "Sahil Khan",
    action: "Inspect and repair the streetlight connection.",
    complaintIds: ["VS-1008", "VS-1009"],
  },
  {
    id: "INC-2026-004",
    title: "Exposed Electrical Wire",
    category: "Electrical Hazard",
    area: "Kurla East, Mumbai",
    severity: "Critical",
    status: "Pending Approval",
    confidence: 96,
    complaints: 1,
    time: "2 hours ago",
    description:
      "A citizen reported an exposed electrical wire near a residential road.",
    suspectedCause: "Damaged electrical insulation",
    team: "Emergency Response Team",
    vehicle: "Emergency Van 01",
    technician: "Unassigned",
    action: "Secure the area and arrange an urgent safety inspection.",
    complaintIds: ["VS-1010"],
  },
];

const individualComplaints = [
  {
    id: "VS-1001",
    citizen: "Arjun Mehta",
    category: "Power Outage",
    area: "Andheri East",
    description: "There is no electricity in our building since morning.",
    time: "10 minutes ago",
    status: "Grouped",
  },
  {
    id: "VS-1002",
    citizen: "Priya Shah",
    category: "Power Outage",
    area: "Andheri East",
    description: "Power supply has stopped in our residential area.",
    time: "12 minutes ago",
    status: "Grouped",
  },
  {
    id: "VS-1003",
    citizen: "Mohammed Khan",
    category: "Power Outage",
    area: "Andheri East",
    description: "Electricity is not available in our building.",
    time: "15 minutes ago",
    status: "Grouped",
  },
  {
    id: "VS-1004",
    citizen: "Sneha Patil",
    category: "Power Outage",
    area: "Andheri East",
    description: "There has been a power cut in our locality.",
    time: "18 minutes ago",
    status: "Grouped",
  },
  {
    id: "VS-1005",
    citizen: "Rohit Verma",
    category: "Transformer",
    area: "Powai",
    description: "The transformer is making unusual sounds.",
    time: "25 minutes ago",
    status: "Grouped",
  },
];

const AdminComplaints = () => {
  const [incidents, setIncidents] = useState(initialIncidents);
  const [activeTab, setActiveTab] = useState("All Incidents");
  const [search, setSearch] = useState("");
  const [selectedIncident, setSelectedIncident] = useState(initialIncidents[0]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [showReport, setShowReport] = useState(false);
  const [remarks, setRemarks] = useState("");

  const [assignments, setAssignments] = useState({
    team: initialIncidents[0].team,
    vehicle: initialIncidents[0].vehicle,
    technician: initialIncidents[0].technician,
  });

  const filteredIncidents = useMemo(() => {
    return incidents.filter((incident) => {
      const matchesSearch =
        incident.id.toLowerCase().includes(search.toLowerCase()) ||
        incident.title.toLowerCase().includes(search.toLowerCase()) ||
        incident.area.toLowerCase().includes(search.toLowerCase());

      const matchesTab =
        activeTab === "All Incidents" ||
        (activeTab === "Pending Approval" &&
          incident.status === "Pending Approval") ||
        (activeTab === "Approved" && incident.status === "Approved");

      return matchesSearch && matchesTab;
    });
  }, [incidents, search, activeTab]);

  const pendingCount = incidents.filter(
    (i) => i.status === "Pending Approval"
  ).length;

  const totalComplaints = incidents.reduce(
    (sum, incident) => sum + incident.complaints,
    0
  );

  const selectIncident = (incident) => {
    setSelectedIncident(incident);
    setAssignments({
      team: incident.team,
      vehicle: incident.vehicle,
      technician: incident.technician,
    });
    setRemarks("");
  };

  const approveIncident = () => {
    if (!selectedIncident) return;

    setIncidents((prev) =>
      prev.map((incident) =>
        incident.id === selectedIncident.id
          ? {
            ...incident,
            status: "Approved",
            team: assignments.team,
            vehicle: assignments.vehicle,
            technician: assignments.technician,
          }
          : incident
      )
    );

    setSelectedIncident((prev) => ({
      ...prev,
      status: "Approved",
      team: assignments.team,
      vehicle: assignments.vehicle,
      technician: assignments.technician,
    }));
  };

  const rejectIncident = () => {
    if (!selectedIncident) return;

    setIncidents((prev) =>
      prev.map((incident) =>
        incident.id === selectedIncident.id
          ? { ...incident, status: "Rejected" }
          : incident
      )
    );

    setSelectedIncident((prev) => ({
      ...prev,
      status: "Rejected",
    }));
  };

  const severityStyle = {
    Critical: "bg-red-100 text-red-700",
    High: "bg-orange-100 text-orange-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  const statusStyle = {
    "Pending Approval": "bg-yellow-100 text-yellow-700",
    Approved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
  };





  return (
    <Layout currTitle="Complaint">
      <div className="min-h-screen bg-[#FBF7ED]  text-[#30163C] p-4 md:p-6 lg:p-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-7">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-bold text-[#30163C]">
                Complaint Management
              </h1>
              <span className="bg-purple-100 text-[#61197B] px-3 py-1 rounded-full text-xs font-semibold">
                AI Powered
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Monitor citizen complaints, review AI incidents and manage repair assignments.
            </p>
          </div>

          <button
            onClick={() => {
              setSearch("");
              setActiveTab("All Incidents");
              selectIncident(incidents[0]);
            }}
            className="flex items-center justify-center gap-2 bg-white border border-gray-200 px-4 py-3 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            <RefreshCw size={17} />
            Refresh View
          </button>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7">
          <StatCard
            title="Total Incidents"
            value={incidents.length}
            icon={ClipboardList}
            color="bg-purple-100 text-[#61197B]"
          />
          <StatCard
            title="Citizen Complaints"
            value={totalComplaints}
            icon={Users}
            color="bg-blue-100 text-blue-700"
          />
          <StatCard
            title="Pending Approval"
            value={pendingCount}
            icon={Clock}
            color="bg-yellow-100 text-yellow-700"
          />
          <StatCard
            title="Approved Incidents"
            value={incidents.filter((i) => i.status === "Approved").length}
            icon={CheckCircle2}
            color="bg-green-100 text-green-700"
          />
        </div>

        {/* AI information banner */}
        <div className="bg-gradient-to-r from-[#61197B] to-[#7B3097] rounded-2xl p-5 md:p-6 text-white mb-7">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <BrainCircuit size={27} />
              </div>
              <div>
                <h2 className="font-bold text-lg">AI Complaint Analysis</h2>
                <p className="text-sm text-purple-100 mt-1 max-w-2xl">
                  The AI system analyses complaint descriptions, locations and timestamps
                  to identify similar issues and recommend repair resources.
                </p>
              </div>
            </div>
            <span className="text-xs bg-white/15 px-4 py-2 rounded-full w-fit">
              Demo analysis data
            </span>
          </div>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

          {/* Incident list */}
          <div className="xl:col-span-5 border border-[#D8C6E4] bg-[#FFFEF6] rounded-2xl shadow-sm overflow-hidden">

            <div className="p-5 border-b border-gray-100">
              <h2 className="font-bold text-[#30163C] text-lg">
                AI Detected Incidents
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Similar citizen complaints grouped into incidents.
              </p>

              <div className="relative mt-5">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search incident, category or area..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-none focus:border-[#61197B]"
                />
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {["All Incidents", "Pending Approval", "Approved"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition ${activeTab === tab
                      ? "bg-[#61197B] text-white"
                      : "bg-[#FBF7ED] text-gray-600 hover:bg-purple-50"
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-gray-100">
              {filteredIncidents.map((incident) => (
                <button
                  key={incident.id}
                  onClick={() => selectIncident(incident)}
                  className={`w-full text-left p-5 transition hover:bg-purple-50/50 ${selectedIncident?.id === incident.id
                    ? "bg-purple-50 border-l-4 border-[#61197B] border-y-[0.5px]"
                    : "border-l-4 border-transparent"
                    }`}
                >
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <p className="text-xs text-[#61197B] font-bold">
                        {incident.id}
                      </p>
                      <h3 className="font-bold text-[#30163C] mt-1">
                        {incident.title}
                      </h3>
                    </div>

                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold whitespace-nowrap ${severityStyle[incident.severity]}`}>
                      {incident.severity}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-gray-500 mt-3">
                    <MapPin size={14} />
                    {incident.area}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Users size={14} />
                      {incident.complaints} complaints
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {incident.time}
                    </span>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusStyle[incident.status]}`}>
                      {incident.status}
                    </span>
                    <ChevronRight size={18} className="text-gray-400" />
                  </div>
                </button>
              ))}

              {filteredIncidents.length === 0 && (
                <div className="p-10 text-center text-gray-500 text-sm">
                  No incidents found.
                </div>
              )}
            </div>
          </div>

          {/* Selected incident details */}
          <div className="xl:col-span-7 space-y-6">
            {selectedIncident ? (
              <>
                {/* Incident overview */}
                <div className=" rounded-2xl border border-[#D8C6E4] bg-[#FFFEF6] shadow-sm p-5 md:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#61197B] font-bold">
                        INCIDENT DETAILS
                      </p>
                      <h2 className="text-xl font-bold text-[#30163C] mt-2">
                        {selectedIncident.title}
                      </h2>
                      <p className="text-sm text-gray-500 mt-1">
                        {selectedIncident.id}
                      </p>
                    </div>

                    <span className={`px-3 py-2 rounded-full text-xs font-semibold w-fit ${statusStyle[selectedIncident.status]}`}>
                      {selectedIncident.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="bg-[#FBF7ED] rounded-xl p-4">
                      <p className="text-xs text-gray-500">AI Confidence</p>
                      <h3 className="text-2xl font-bold text-[#61197B] mt-1">
                        {selectedIncident.confidence}%
                      </h3>
                      <div className="h-2 rounded-full bg-gray-200 mt-3 overflow-hidden">
                        <div
                          className="h-full bg-[#61197B] rounded-full"
                          style={{ width: `${selectedIncident.confidence}%` }}
                        />
                      </div>
                    </div>

                    <div className="bg-[#FBF7ED] rounded-xl p-4">
                      <p className="text-xs text-gray-500">Grouped Complaints</p>
                      <h3 className="text-2xl font-bold text-[#30163C] mt-1">
                        {selectedIncident.complaints}
                      </h3>
                      <p className="text-xs text-gray-400 mt-2">
                        Individual citizen reports
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-bold text-[#30163C] mb-2">
                      Incident Description
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {selectedIncident.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Category</p>
                      <p className="text-sm font-semibold text-[#30163C]">
                        {selectedIncident.category}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Location</p>
                      <p className="text-sm font-semibold text-[#30163C] flex items-center gap-1">
                        <MapPin size={15} />
                        {selectedIncident.area}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Severity</p>
                      <span className={`inline-block px-2 py-1 rounded-lg text-xs font-semibold ${severityStyle[selectedIncident.severity]}`}>
                        {selectedIncident.severity}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Reported</p>
                      <p className="text-sm font-semibold text-[#30163C]">
                        {selectedIncident.time}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Grouped complaints */}
                <div className="border border-[#D8C6E4] bg-[#FFFEF6] rounded-2xl shadow-sm p-5 md:p-6">
                  <div className="flex justify-between items-center gap-3 mb-4">
                    <div>
                      <h2 className="font-bold text-[#30163C]">
                        Grouped Citizen Complaints
                      </h2>
                      <p className="text-xs text-gray-500 mt-1">
                        Individual complaints linked to this incident.
                      </p>
                    </div>
                    <span className="bg-purple-100 text-[#61197B] text-xs font-bold px-3 py-1.5 rounded-full">
                      {selectedIncident.complaints} Reports
                    </span>
                  </div>

                  <div className="space-y-3">
                    {individualComplaints
                      .filter((complaint) =>
                        selectedIncident.complaintIds.includes(complaint.id)
                      )
                      .map((complaint) => (
                        <div
                          key={complaint.id}
                          className="border border-gray-100 rounded-xl p-4 flex flex-col sm:flex-row justify-between gap-3"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-[#61197B]">
                                {complaint.id}
                              </span>
                              <span className="text-xs text-gray-400">
                                {complaint.time}
                              </span>
                            </div>
                            <p className="text-sm font-semibold text-[#30163C] mt-2">
                              {complaint.citizen}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {complaint.description}
                            </p>
                          </div>

                          <button
                            onClick={() => setSelectedComplaint(complaint)}
                            className="flex items-center gap-1 text-xs text-[#61197B] font-semibold hover:underline whitespace-nowrap"
                          >
                            <Eye size={15} />
                            View
                          </button>
                        </div>
                      ))}

                    {individualComplaints.filter((complaint) =>
                      selectedIncident.complaintIds.includes(complaint.id)
                    ).length === 0 && (
                        <p className="text-sm text-gray-400 text-center py-5">
                          Individual complaint details are not available in this demo.
                        </p>
                      )}
                  </div>
                </div>

                {/* AI analysis */}
                <div className="border border-[#D8C6E4] bg-[#FFFEF6] rounded-2xl shadow-sm p-5 md:p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-3 bg-purple-100 rounded-xl text-[#61197B]">
                      <BrainCircuit size={22} />
                    </div>
                    <div>
                      <h2 className="font-bold text-[#30163C]">
                        AI Analysis & Recommendation
                      </h2>
                      <p className="text-xs text-gray-500">
                        Automated incident assessment
                      </p>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-xl p-4 mb-4">
                    <p className="text-xs text-[#61197B] font-bold mb-2">
                      SUSPECTED CAUSE
                    </p>
                    <p className="text-sm text-[#30163C]">
                      {selectedIncident.suspectedCause}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      This is an AI-generated hypothesis and must be verified by the field team.
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-gray-400 font-semibold mb-2">
                      RECOMMENDED ACTION
                    </p>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {selectedIncident.action}
                    </p>
                  </div>

                  <div className="flex items-start gap-3 mt-5 p-4 bg-yellow-50 rounded-xl">
                    <AlertTriangle className="text-yellow-600 shrink-0" size={19} />
                    <p className="text-xs text-yellow-800 leading-relaxed">
                      AI recommendations are not final fault diagnoses. The supervisor
                      should review the report before authorizing dispatch.
                    </p>
                  </div>
                </div>

                {/* Resource assignment */}
                <div className="border border-[#D8C6E4] bg-[#FFFEF6] rounded-2xl shadow-sm p-5 md:p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-3 bg-blue-100 rounded-xl text-blue-700">
                      <Truck size={22} />
                    </div>
                    <div>
                      <h2 className="font-bold text-[#30163C]">
                        Team & Vehicle Assignment
                      </h2>
                      <p className="text-xs text-gray-500">
                        Review or modify AI-recommended resources.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field
                      label="Repair Team"
                      value={assignments.team}
                      onChange={(value) =>
                        setAssignments((prev) => ({ ...prev, team: value }))
                      }
                      options={[
                        "Electrical Repair Team",
                        "Transformer Maintenance Team",
                        "Infrastructure Team",
                        "Streetlight Maintenance Team",
                        "Emergency Response Team",
                        "Electrical Inspection Team",
                      ]}
                    />

                    <Field
                      label="Electric Van"
                      value={assignments.vehicle}
                      onChange={(value) =>
                        setAssignments((prev) => ({ ...prev, vehicle: value }))
                      }
                      options={[
                        "Electric Van 01",
                        "Electric Van 02",
                        "Electric Van 03",
                        "Heavy Repair Van 01",
                        "Emergency Van 01",
                      ]}
                    />

                    <div className="md:col-span-2">
                      <Field
                        label="Assigned Technician"
                        value={assignments.technician}
                        onChange={(value) =>
                          setAssignments((prev) => ({
                            ...prev,
                            technician: value,
                          }))
                        }
                        options={[
                          "Rahul Sharma",
                          "Amit Patil",
                          "Sahil Khan",
                          "Unassigned",
                        ]}
                      />
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 mt-3">
                    Demo resources only. In production, show only available teams,
                    technicians and vehicles with the required skills.
                  </p>
                </div>

                {/* AI report */}
                <div className="border border-[#D8C6E4] bg-[#FFFEF6] rounded-2xl shadow-sm p-5 md:p-6">
                  <div className="flex justify-between items-center gap-3">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-yellow-100 rounded-xl text-yellow-700">
                        <FileText size={22} />
                      </div>
                      <div>
                        <h2 className="font-bold text-[#30163C]">
                          AI Incident Report
                        </h2>
                        <p className="text-xs text-gray-500">
                          Generated report for supervisor review
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setShowReport(true)}
                      className="flex items-center gap-2 text-sm text-[#61197B] font-semibold hover:underline"
                    >
                      <Eye size={16} />
                      Preview
                    </button>
                  </div>

                  <div className="bg-[#FBF7ED] rounded-xl p-4 mt-5">
                    <div className="flex justify-between text-sm mb-3">
                      <span className="text-gray-500">Report ID</span>
                      <span className="font-semibold text-[#30163C]">
                        RPT-{selectedIncident.id}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm mb-3">
                      <span className="text-gray-500">Incident</span>
                      <span className="font-semibold text-[#30163C]">
                        {selectedIncident.id}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Report Status</span>
                      <span className="text-green-700 font-semibold">
                        Generated
                      </span>
                    </div>
                  </div>
                </div>

                {/* Supervisor approval */}
                <div className="border border-[#D8C6E4] bg-[#FFFEF6] rounded-2xl shadow-sm p-5 md:p-6">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-3 bg-yellow-100 rounded-xl text-yellow-700">
                      <ShieldCheck size={22} />
                    </div>
                    <div>
                      <h2 className="font-bold text-[#30163C]">
                        Supervisor Approval
                      </h2>
                      <p className="text-xs text-gray-500">
                        Review and authorize the incident assignment.
                      </p>
                    </div>
                  </div>

                  {selectedIncident.status === "Pending Approval" ? (
                    <>
                      <label className="block text-sm font-semibold text-gray-600 mb-2">
                        Supervisor Remarks
                      </label>
                      <textarea
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        rows={3}
                        placeholder="Enter approval remarks or instructions..."
                        className="w-full border border-gray-200 rounded-xl p-3 text-sm outline-none focus:border-[#61197B]"
                      />

                      <div className="flex flex-col sm:flex-row gap-3 mt-5">
                        <button
                          onClick={approveIncident}
                          className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold text-sm"
                        >
                          <Check size={18} />
                          Approve & Dispatch
                        </button>

                        <button
                          onClick={rejectIncident}
                          className="flex-1 flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 py-3 rounded-xl font-semibold text-sm"
                        >
                          <XCircle size={18} />
                          Reject Report
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className={`p-4 rounded-xl ${selectedIncident.status === "Approved"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                      }`}>
                      <div className="flex items-center gap-2 font-semibold text-sm">
                        {selectedIncident.status === "Approved" ? (
                          <CheckCircle2 size={19} />
                        ) : (
                          <XCircle size={19} />
                        )}
                        {selectedIncident.status}
                      </div>
                      <p className="text-xs mt-2">
                        {selectedIncident.status === "Approved"
                          ? "The incident has been approved in this demo. Production dispatch should be triggered by the backend."
                          : "This incident has been rejected in this demo."}
                      </p>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="bg-white rounded-2xl p-10 text-center text-gray-500">
                Select an incident to view its details.
              </div>
            )}
          </div>
        </div>

        {/* Individual complaint modal */}
        {selectedComplaint && (
          <IndividualComplaintModal
            selectedComplaint={selectedComplaint}
            onClose={() => setSelectedComplaint(null)}
          />
        )}

        {/* Report preview modal */}
        {showReport && selectedIncident && (
          <IncidentReportModal
            showReport={showReport}
            selectedIncident={selectedIncident}
            assignments={assignments}
            onClose={() => setShowReport(false)}
          />
        )}
      </div>
    </Layout>

  );
};

export default AdminComplaints;
