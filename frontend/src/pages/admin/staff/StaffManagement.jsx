
import React, { useMemo, useState } from "react";
import {
    Users,
    UserCheck,
    UserX,
    Wrench,
    Plus,
    Search,
    Eye,
    Pencil,
    Trash2,
    AlertCircle,
} from "lucide-react";

import Layout from "../../../layouts/Layout";
import StaffFormModal from "./components/modals/StaffFormModal";
import StaffDetailsModal from "./components/modals/StaffDetailsModal";
import StatCard from "./components/modals/StatCard";

import { useCreateStaff } from "../../../hooks/staff/useCreateStaff";
import { useStaff } from "../../../hooks/staff/useStaff";
import { useUpdateStaff } from "../../../hooks/staff/useUpdateStaff";
import { useDeleteStaff } from "../../../hooks/staff/useDeleteStaff";

const emptyForm = {
    name: "",
    email: "",
    phone: "",
    department: "Electrical",
    designation: "Technician",
    location: "",
    status: "active",
};

const statusStyle = {
    Active: "bg-green-100 text-green-700",
    Inactive: "bg-red-100 text-red-700",
    "On Leave": "bg-yellow-100 text-yellow-700",
};

const StaffManagement = () => {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [roleFilter, setRoleFilter] = useState("All");

    const [modal, setModal] = useState("");
    const [selectedStaff, setSelectedStaff] = useState(null);

    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);

    // Fetch staff
    const {
        data: staffResponse,
        isPending,
        isError,
        error,
        refetch,
    } = useStaff();

    // Mutations
    const createStaffMutation = useCreateStaff();
    const updateStaffMutation = useUpdateStaff();
    const deleteStaffMutation = useDeleteStaff();

    // Convert backend data into frontend format
    const staff = useMemo(() => {
        const staffList = staffResponse?.data?.staff || [];

        return staffList.map((person) => ({
            ...person,
            id: person._id,
            location: person.workLocation || "",
            complaints: person.complaintCount ?? 0,
            backendStatus: person.status,

            status:
                person.status === "active"
                    ? "Active"
                    : person.status === "inactive"
                        ? "Inactive"
                        : "On Leave",

            joined: person.createdAt
                ? new Date(person.createdAt).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                })
                : "N/A",
        }));
    }, [staffResponse]);

    // Statistics
    const stats = useMemo(() => ({
        total: staff.length,

        active: staff.filter(
            (person) => person.backendStatus === "active"
        ).length,

        inactive: staff.filter(
            (person) => person.backendStatus === "inactive"
        ).length,

        technicians: staff.filter(
            (person) => person.designation === "Technician"
        ).length,
    }), [staff]);

    // Search and filters
    const filteredStaff = staff.filter((person) => {
        const query = search.toLowerCase();

        const matchesSearch =
            person.name?.toLowerCase().includes(query) ||
            person.id?.toLowerCase().includes(query) ||
            person.email?.toLowerCase().includes(query) ||
            person.department?.toLowerCase().includes(query);

        const matchesStatus =
            statusFilter === "All" ||
            person.status === statusFilter;

        const matchesRole =
            roleFilter === "All" ||
            person.designation === roleFilter;

        return matchesSearch && matchesStatus && matchesRole;
    });

    // Open add modal
    const openAddModal = () => {
        setForm(emptyForm);
        setEditingId(null);
        setSelectedStaff(null);
        setModal("form");
    };

    // Open edit modal
    const openEditModal = (person) => {
        setForm({
            name: person.name || "",
            email: person.email || "",
            phone: person.phone || "",
            department: person.department || "Electrical",
            designation: person.designation || "Technician",
            location: person.location || "",
            status: person.backendStatus || "active",
        });

        setEditingId(person.id);
        setSelectedStaff(person);
        setModal("form");
    };

    // Create / Update staff
    const handleSubmit = (e) => {
        e.preventDefault();

        if (createStaffMutation.isPending || updateStaffMutation.isPending) {
            return;
        }

        if (editingId) {
            // Update existing staff
            const staffData = {
                name: form.name.trim(),
                email: form.email.trim().toLowerCase(),
                phone: form.phone.trim(),
                department: form.department,
                designation: form.designation,
                workLocation: form.location.trim(),
                status: form.status,
            };

            updateStaffMutation.mutate(
                {
                    id: editingId,
                    staffData,
                },
                {
                    onSuccess: () => {
                        setModal("");
                        setEditingId(null);
                        setSelectedStaff(null);
                        setForm(emptyForm);
                    },
                }
            );

            return;
        }

        // Create new staff
        // Existing create API expects location
        const staffData = {
            name: form.name.trim(),
            email: form.email.trim().toLowerCase(),
            phone: form.phone.trim(),
            department: form.department,
            designation: form.designation,
            location: form.location.trim(),
            status: form.status,
        };

        createStaffMutation.mutate(
            staffData,
            {
                onSuccess: (response) => {
                    const temporaryPassword =
                        response?.data?.temporaryPassword;

                    setModal("");
                    setForm(emptyForm);

                    if (temporaryPassword) {
                        window.alert(
                            `Staff created successfully!\n\n` +
                            `Email: ${staffData.email}\n` +
                            `Temporary Password: ${temporaryPassword}\n\n` +
                            `Share these credentials securely with the staff member.`
                        );
                    }
                },
            }
        );
    };

    // Permanently delete staff
    const handleDeleteStaff = (person) => {
        const confirmed = window.confirm(
            `Are you sure you want to permanently delete ${person.name}?\n\n` +
            "This action cannot be undone."
        );

        if (!confirmed) return;

        deleteStaffMutation.mutate(person.id, {
            onSuccess: () => {
                if (selectedStaff?.id === person.id) {
                    setSelectedStaff(null);
                    setModal("");
                }
            },
        });
    };

    const isSaving =
        createStaffMutation.isPending ||
        updateStaffMutation.isPending;

    return (
        <Layout currTitle="Staff-Management">
            <div className="min-h-screen bg-[#FBF7ED] p-4 md:p-6 lg:p-8">

                {/* Page heading */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold text-[#30163C]">
                            Staff Management
                        </h1>

                        <p className="text-gray-500 text-sm mt-1">
                            Manage department employees and monitor their workload.
                        </p>
                    </div>

                    <button
                        onClick={openAddModal}
                        className="cursor-pointer flex items-center justify-center gap-2 bg-[#61197B] hover:bg-[#4E1263] text-white px-5 py-3 rounded-xl font-medium transition"
                    >
                        <Plus size={19} />
                        Add New Staff
                    </button>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7">

                    <StatCard
                        title="Total Staff"
                        value={stats.total}
                        icon={Users}
                        color="bg-purple-100 text-purple-700"
                    />

                    <StatCard
                        title="Active Staff"
                        value={stats.active}
                        icon={UserCheck}
                        color="bg-green-100 text-green-700"
                    />

                    <StatCard
                        title="Inactive Staff"
                        value={stats.inactive}
                        icon={UserX}
                        color="bg-red-100 text-red-700"
                    />

                    <StatCard
                        title="Technicians"
                        value={stats.technicians}
                        icon={Wrench}
                        color="bg-yellow-100 text-yellow-700"
                    />

                </div>

                {/* Staff directory */}
                <div className="rounded-2xl border border-[#D8C6E4] bg-[#FFFEF6] shadow-sm">

                    {/* Search and filters */}
                    <div className="p-5 border-b border-gray-100">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

                            <div>
                                <h2 className="text-lg font-bold text-[#30163C]">
                                    Staff Directory
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">
                                    View and manage all registered staff members.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3">

                                {/* Search */}
                                <div className="relative">
                                    <Search
                                        size={18}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        type="text"
                                        placeholder="Search staff..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="w-full sm:w-64 pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-200"
                                    />
                                </div>

                                {/* Status filter */}
                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    className="border border-gray-200 rounded-xl px-3 py-2.5 outline-none text-sm"
                                >
                                    <option value="All">All Status</option>
                                    <option value="Active">Active</option>
                                    <option value="Inactive">Inactive</option>
                                    <option value="On Leave">On Leave</option>
                                </select>

                                {/* Designation filter */}
                                <select
                                    value={roleFilter}
                                    onChange={(e) => setRoleFilter(e.target.value)}
                                    className="border border-gray-200 rounded-xl px-3 py-2.5 outline-none text-sm"
                                >
                                    <option value="All">All Designations</option>
                                    <option value="Technician">Technician</option>
                                    <option value="Repair Team">Repair Team</option>
                                    <option value="Department Officer">
                                        Department Officer
                                    </option>
                                </select>

                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left min-w-[850px]">

                            <thead className="bg-[#FBF7ED] text-gray-600 text-sm border-y border-[#61197B]">
                                <tr>
                                    <th className="px-5 py-4 font-semibold">
                                        Staff Member
                                    </th>

                                    <th className="px-5 py-4 font-semibold">
                                        Department
                                    </th>

                                    <th className="px-5 py-4 font-semibold">
                                        Designation
                                    </th>

                                    <th className="px-5 py-4 font-semibold">
                                        Complaints
                                    </th>

                                    <th className="px-5 py-4 font-semibold">
                                        Status
                                    </th>

                                    <th className="px-5 py-4 font-semibold text-center">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">

                                {/* Loading */}
                                {isPending && (
                                    <tr>
                                        <td colSpan="6" className="text-center py-12">
                                            <div className="w-8 h-8 mx-auto border-4 border-[#61197B] border-t-transparent rounded-full animate-spin" />

                                            <p className="text-gray-500 mt-3">
                                                Loading staff members...
                                            </p>
                                        </td>
                                    </tr>
                                )}

                                {/* Error */}
                                {isError && (
                                    <tr>
                                        <td colSpan="6" className="text-center py-12">
                                            <AlertCircle
                                                className="mx-auto mb-2 text-red-500"
                                                size={30}
                                            />

                                            <p className="text-red-600">
                                                {error?.response?.data?.message ||
                                                    "Failed to fetch staff members."}
                                            </p>

                                            <button
                                                onClick={() => refetch()}
                                                className="cursor-pointer mt-3 text-[#61197B] font-semibold hover:underline"
                                            >
                                                Try Again
                                            </button>
                                        </td>
                                    </tr>
                                )}

                                {/* Staff rows */}
                                {!isPending && !isError && filteredStaff.map((person) => (
                                    <tr
                                        key={person.id}
                                        className="hover:bg-purple-50/40 transition"
                                    >
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-3">

                                                <div className="w-10 h-10 rounded-full bg-purple-100 text-[#61197B] flex items-center justify-center font-bold">
                                                    {person.name?.charAt(0)?.toUpperCase()}
                                                </div>

                                                <div>
                                                    <p className="font-semibold text-[#30163C]">
                                                        {person.name}
                                                    </p>

                                                    <p className="text-xs text-gray-500">
                                                        {person.email}
                                                    </p>

                                                    <p className="text-xs text-gray-400">
                                                        {person.id}
                                                    </p>
                                                </div>

                                            </div>
                                        </td>

                                        <td className="px-5 py-4 text-sm text-gray-600">
                                            {person.department || "N/A"}
                                        </td>

                                        <td className="px-5 py-4 text-sm text-gray-600">
                                            {person.designation || "N/A"}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="font-semibold text-[#61197B]">
                                                {person.complaints}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`px-3 py-1.5 rounded-full text-xs font-semibold ${statusStyle[person.status] || "bg-gray-100 text-gray-600"}`}
                                            >
                                                {person.status}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex justify-center gap-2">

                                                {/* View */}
                                                <button
                                                    title="View details"
                                                    onClick={() => {
                                                        setSelectedStaff(person);
                                                        setModal("view");
                                                    }}
                                                    className="cursor-pointer p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                                                >
                                                    <Eye size={17} />
                                                </button>

                                                {/* Edit */}
                                                <button
                                                    title="Edit staff"
                                                    onClick={() => openEditModal(person)}
                                                    className="cursor-pointer p-2 rounded-lg text-[#61197B] hover:bg-purple-50"
                                                >
                                                    <Pencil size={17} />
                                                </button>

                                                {/* Permanent delete */}
                                                <button
                                                    title="cursor-pointer Permanently delete staff"
                                                    onClick={() => handleDeleteStaff(person)}
                                                    disabled={deleteStaffMutation.isPending}
                                                    className="p-2 rounded-lg text-red-500 hover:bg-red-50 disabled:opacity-50"
                                                >
                                                    <Trash2 size={17} />
                                                </button>

                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {/* Empty state */}
                                {!isPending &&
                                    !isError &&
                                    filteredStaff.length === 0 && (
                                        <tr>
                                            <td
                                                colSpan="6"
                                                className="text-center py-12 text-gray-500"
                                            >
                                                <Users
                                                    className="mx-auto mb-2 text-gray-300"
                                                    size={35}
                                                />

                                                No staff members found.
                                            </td>
                                        </tr>
                                    )}

                            </tbody>
                        </table>
                    </div>

                    {/* Table footer */}
                    <div className="px-5 py-4 border-t border-gray-100 text-sm text-gray-500">
                        Showing {isPending ? "..." : filteredStaff.length} of{" "}
                        {staff.length} staff members
                    </div>

                </div>

                {/* Add / Edit modal */}
                {modal === "form" && (
                    <StaffFormModal
                        modal={modal}
                        editingId={editingId}
                        form={form}
                        setForm={setForm}
                        handleSubmit={handleSubmit}
                        setModal={setModal}
                        isPending={isSaving}
                    />
                )}

                {/* View staff modal */}
                {modal === "view" && selectedStaff && (
                    <StaffDetailsModal
                        modal={modal}
                        selectedStaff={selectedStaff}
                        statusStyle={statusStyle}
                        setModal={setModal}
                        openEditModal={openEditModal}
                    />
                )}

            </div>
        </Layout>
    );
};

export default StaffManagement;
