
import React, { useMemo, useState } from "react";
import {
    Users,
    Plus,
    Search,
    Trash2,
    X,
    UserRound,
    MapPin,
    Building2,
    Crown,
    UsersRound,
    Loader2,
    AlertCircle,
} from "lucide-react";

import Layout from "../../../layouts/Layout";
import { useStaff } from "../../../hooks/staff/useStaff";
import { useTeams } from "../../../hooks/teams/useTeams";
import { useCreateTeam } from "../../../hooks/teams/useCreateTeam";
import { useDeleteTeam } from "../../../hooks/teams/useDeleteTeam";

const initialForm = {
    name: "",
    department: "Electrical",
    workLocation: "",
    members: [],
    teamLead: "",
};

const TeamManagement = () => {
    const [showModal, setShowModal] = useState(false);
    const [search, setSearch] = useState("");
    const [form, setForm] = useState(initialForm);

    const { data: staffResponse, isPending: staffLoading } = useStaff();
    const {
        data: teamResponse,
        isPending: teamsLoading,
        isError,
        refetch,
    } = useTeams();

    const createTeamMutation = useCreateTeam();
    const deleteTeamMutation = useDeleteTeam();

    const staff = useMemo(() => {
        return (staffResponse?.data?.staff || []).filter(
            (person) => person.status === "active"
        );
    }, [staffResponse]);

    const teams = teamResponse?.data?.teams || [];

    const filteredStaff = staff.filter((person) => {
        const query = search.toLowerCase();

        return (
            person.name?.toLowerCase().includes(query) ||
            person.email?.toLowerCase().includes(query) ||
            person.department?.toLowerCase().includes(query)
        );
    });

    const selectedMembers = staff.filter((person) =>
        form.members.includes(person._id)
    );

    const openModal = () => {
        setForm(initialForm);
        setSearch("");
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setForm(initialForm);
        setSearch("");
    };

    const toggleMember = (memberId) => {
        setForm((prev) => {
            const isSelected = prev.members.includes(memberId);

            const members = isSelected
                ? prev.members.filter((id) => id !== memberId)
                : [...prev.members, memberId];

            return {
                ...prev,
                members,
                teamLead: isSelected && prev.teamLead === memberId
                    ? ""
                    : prev.teamLead,
            };
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.name.trim()) {
            return;
        }

        if (form.members.length === 0) {
            return;
        }

        if (!form.teamLead) {
            return;
        }

        createTeamMutation.mutate(
            {
                name: form.name.trim(),
                department: form.department,
                workLocation: form.workLocation.trim(),
                members: form.members,
                teamLead: form.teamLead,
            },
            {
                onSuccess: () => closeModal(),
            }
        );
    };

    const handleDelete = (team) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ${team.name}?`
        );

        if (confirmed) {
            deleteTeamMutation.mutate(team._id);
        }
    };

    const isLoading = staffLoading || teamsLoading;

    return (
        <Layout currTitle="Team-Management">
            <div className="min-h-screen bg-[#FBF7ED] p-4 sm:p-6">

                {/* HEADER */}
                <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-[#61197B]">
                            Team Management
                        </h1>
                        <p className="mt-1 text-sm text-gray-500">
                            Create and manage your electricity repair teams.
                        </p>
                    </div>

                    <button
                        onClick={openModal}
                        className="cursor-pointer flex items-center justify-center gap-2 rounded-xl bg-[#61197B] px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-[#4d1263]"
                    >
                        <Plus size={19} />
                        Create Team
                    </button>
                </div>

                {/* STATS */}
                <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Total Teams
                                </p>
                                <h2 className="mt-2 text-3xl font-bold text-[#61197B]">
                                    {teams.length}
                                </h2>
                            </div>
                            <div className="rounded-xl bg-purple-100 p-3 text-[#61197B]">
                                <UsersRound size={25} />
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-yellow-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">
                                    Available Staff
                                </p>
                                <h2 className="mt-2 text-3xl font-bold text-[#61197B]">
                                    {staff.length}
                                </h2>
                            </div>
                            <div className="rounded-xl bg-yellow-100 p-3 text-yellow-700">
                                <Users size={25} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* TEAM LIST */}
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                    <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="font-bold text-gray-800">
                                All Repair Teams
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                View teams and their assigned staff members.
                            </p>
                        </div>
                    </div>

                    {isLoading ? (
                        <div className="flex justify-center py-16">
                            <Loader2 className="animate-spin text-[#61197B]" size={30} />
                        </div>
                    ) : isError ? (
                        <div className="flex flex-col items-center py-12 text-center">
                            <AlertCircle className="mb-3 text-red-500" size={30} />
                            <p className="text-gray-600">
                                Failed to load teams.
                            </p>
                            <button
                                onClick={() => refetch()}
                                className="cursor-pointer mt-3 font-semibold text-[#61197B]"
                            >
                                Try Again
                            </button>
                        </div>
                    ) : teams.length === 0 ? (
                        <div className="flex flex-col items-center px-5 py-16 text-center">
                            <div className="mb-4 rounded-full bg-purple-50 p-5 text-[#61197B]">
                                <UsersRound size={35} />
                            </div>
                            <h3 className="font-bold text-gray-800">
                                No teams created yet
                            </h3>
                            <p className="mt-2 text-sm text-gray-500">
                                Create your first repair team and assign staff members.
                            </p>
                            <button
                                onClick={openModal}
                                className="cursor-pointer mt-5 rounded-lg bg-[#61197B] px-5 py-2.5 text-sm font-semibold text-white"
                            >
                                Create Your First Team
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-5 p-5 lg:grid-cols-2">
                            {teams.map((team) => {
                                const members = team.members || [];

                                return (
                                    <div
                                        key={team._id}
                                        className="rounded-xl border border-gray-200 p-5 transition hover:border-purple-200 hover:shadow-sm"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <div className="rounded-xl bg-purple-100 p-3 text-[#61197B]">
                                                    <UsersRound size={23} />
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-gray-800">
                                                        {team.name}
                                                    </h3>
                                                    <p className="text-xs text-gray-500">
                                                        {team.department}
                                                    </p>
                                                </div>
                                            </div>

                                            <button
                                                onClick={() => handleDelete(team)}
                                                disabled={deleteTeamMutation.isPending}
                                                className="cursor-pointer rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600"
                                                title="Delete team"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>

                                        <div className="mt-5 space-y-3 text-sm">
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <MapPin size={16} className="text-[#61197B]" />
                                                {team.workLocation || "Location not specified"}
                                            </div>

                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Users size={16} className="text-[#61197B]" />
                                                {members.length} team members
                                            </div>

                                            <div className="rounded-lg bg-purple-50 p-3">
                                                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#61197B]">
                                                    <Crown size={15} />
                                                    Team Leader
                                                </div>

                                                <p className="font-medium text-gray-800">
                                                    {team.teamLead?.name || "Not assigned"}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4 border-t border-gray-100 pt-4">
                                            <p className="mb-3 text-xs font-semibold text-gray-500">
                                                TEAM MEMBERS
                                            </p>

                                            <div className="flex flex-wrap gap-2">
                                                {members.slice(0, 5).map((member) => (
                                                    <span
                                                        key={member._id || member}
                                                        className="rounded-full bg-gray-100 px-3 py-1.5 text-xs text-gray-700"
                                                    >
                                                        {member.name || "Staff member"}
                                                    </span>
                                                ))}

                                                {members.length > 5 && (
                                                    <span className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-semibold text-[#61197B]">
                                                        +{members.length - 5} more
                                                    </span>
                                                )}

                                                {members.length === 0 && (
                                                    <span className="text-xs text-gray-400">
                                                        No members assigned
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* CREATE TEAM MODAL */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5">
                    <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white p-5">
                            <div>
                                <h2 className="text-xl font-bold text-[#61197B]">
                                    Create Repair Team
                                </h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    Select existing staff members for your team.
                                </p>
                            </div>

                            <button
                                onClick={closeModal}
                                className="cursor-pointer rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5 p-5">

                            {/* TEAM NAME */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Team Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={form.name}
                                    onChange={(e) =>
                                        setForm({ ...form, name: e.target.value })
                                    }
                                    placeholder="e.g. North Zone Repair Team"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#61197B] focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            {/* DEPARTMENT AND LOCATION */}
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Department *
                                    </label>
                                    <select
                                        value={form.department}
                                        onChange={(e) =>
                                            setForm({ ...form, department: e.target.value })
                                        }
                                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#61197B]"
                                    >
                                        <option value="Electrical">Electrical</option>
                                        <option value="Maintenance">Maintenance</option>
                                        <option value="Operations">Operations</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                                        Work Location *
                                    </label>
                                    <input
                                        required
                                        value={form.workLocation}
                                        onChange={(e) =>
                                            setForm({ ...form, workLocation: e.target.value })
                                        }
                                        placeholder="e.g. Kharghar"
                                        className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#61197B]"
                                    />
                                </div>
                            </div>

                            {/* STAFF SELECTION */}
                            <div>
                                <div className="mb-3 flex items-center justify-between">
                                    <label className="text-sm font-semibold text-gray-700">
                                        Select Staff Members *
                                    </label>
                                    <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-[#61197B]">
                                        {form.members.length} selected
                                    </span>
                                </div>

                                <div className="relative mb-3">
                                    <Search
                                        size={17}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />
                                    <input
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search staff by name or email..."
                                        className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#61197B]"
                                    />
                                </div>

                                <div className="max-h-56 space-y-2 overflow-y-auto rounded-xl border border-gray-200 p-2">
                                    {filteredStaff.length === 0 ? (
                                        <p className="py-8 text-center text-sm text-gray-400">
                                            No active staff members found.
                                        </p>
                                    ) : (
                                        filteredStaff.map((person) => {
                                            const selected = form.members.includes(person._id);

                                            return (
                                                <label
                                                    key={person._id}
                                                    className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 transition ${
                                                        selected
                                                            ? "border-purple-300 bg-purple-50"
                                                            : "border-transparent hover:bg-gray-50"
                                                    }`}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={selected}
                                                        onChange={() => toggleMember(person._id)}
                                                        className="h-4 w-4 accent-[#61197B]"
                                                    />

                                                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-[#61197B]">
                                                        <UserRound size={19} />
                                                    </div>

                                                    <div className="min-w-0 flex-1">
                                                        <p className="truncate text-sm font-semibold text-gray-800">
                                                            {person.name}
                                                        </p>
                                                        <p className="truncate text-xs text-gray-500">
                                                            {person.email}
                                                        </p>
                                                        <p className="text-xs text-gray-400">
                                                            {person.designation}
                                                        </p>
                                                    </div>

                                                    {selected && (
                                                        <span className="text-xs font-semibold text-[#61197B]">
                                                            Selected
                                                        </span>
                                                    )}
                                                </label>
                                            );
                                        })
                                    )}
                                </div>
                            </div>

                            {/* TEAM LEADER */}
                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700">
                                    <Crown size={17} className="text-yellow-600" />
                                    Select Team Leader *
                                </label>

                                <select
                                    required
                                    value={form.teamLead}
                                    onChange={(e) =>
                                        setForm({ ...form, teamLead: e.target.value })
                                    }
                                    disabled={selectedMembers.length === 0}
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#61197B] disabled:bg-gray-100"
                                >
                                    <option value="">
                                        Select a team leader
                                    </option>

                                    {selectedMembers.map((person) => (
                                        <option key={person._id} value={person._id}>
                                            {person.name} — {person.designation}
                                        </option>
                                    ))}
                                </select>

                                <p className="mt-2 text-xs text-gray-400">
                                    The team leader must be one of the selected team members.
                                </p>
                            </div>

                            {/* ACTIONS */}
                            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="cursor-pointer rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={
                                        createTeamMutation.isPending ||
                                        !form.name.trim() ||
                                        !form.workLocation.trim() ||
                                        form.members.length === 0 ||
                                        !form.teamLead
                                    }
                                    className="cursor-pointer flex items-center justify-center gap-2 rounded-xl bg-[#61197B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4d1263] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {createTeamMutation.isPending && (
                                        <Loader2 size={17} className="animate-spin" />
                                    )}
                                    Create Team
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </Layout>
    );
};

export default TeamManagement;
