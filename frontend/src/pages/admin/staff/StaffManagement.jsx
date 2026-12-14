
import React, { useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  Wrench,
  Search,
  Plus,
  Filter,
  Eye,
  Pencil,
  Trash2,
  X,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  CalendarDays,
  ClipboardList,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";
import Layout from "../../../layouts/Layout"; 
import StaffFormModal from "./components/modals/StaffFormModal";
import StaffDetailsModal from "./components/modals/StaffDetailsModal";
import StatCard from "./components/modals/StatCard";

const initialStaff = [
  {
    id: "STF001",
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "9876543210",
    department: "Electrical",
    designation: "Technician",
    location: "Andheri",
    status: "Active",
    complaints: 12,
    joined: "12 Jan 2025",
  },
  {
    id: "STF002",
    name: "Amit Patil",
    email: "amit.patil@gmail.com",
    phone: "9876543211",
    department: "Maintenance",
    designation: "Repair Team",
    location: "Borivali",
    status: "On Leave",
    complaints: 8,
    joined: "05 Mar 2025",
  },
  {
    id: "STF003",
    name: "Priya Deshmukh",
    email: "priya.d@gmail.com",
    phone: "9876543212",
    department: "Operations",
    designation: "Department Officer",
    location: "Thane",
    status: "Active",
    complaints: 5,
    joined: "18 Jun 2024",
  },
  {
    id: "STF004",
    name: "Vikram Singh",
    email: "vikram.singh@gmail.com",
    phone: "9876543213",
    department: "Electrical",
    designation: "Technician",
    location: "Kurla",
    status: "Inactive",
    complaints: 0,
    joined: "22 Aug 2024",
  },
  {
    id: "STF005",
    name: "Sneha Joshi",
    email: "sneha.joshi@gmail.com",
    phone: "9876543214",
    department: "Maintenance",
    designation: "Repair Team",
    location: "Dadar",
    status: "Active",
    complaints: 15,
    joined: "10 Feb 2025",
  },
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  department: "Electrical",
  designation: "Technician",
  location: "",
  status: "Active",
};

const StaffManagement = () => {
  const [staff, setStaff] = useState(initialStaff);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [roleFilter, setRoleFilter] = useState("All");
  const [modal, setModal] = useState("");
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const stats = useMemo(() => ({
    total: staff.length,
    active: staff.filter((s) => s.status === "Active").length,
    inactive: staff.filter((s) => s.status === "Inactive").length,
    technicians: staff.filter((s) => s.designation === "Technician").length,
  }), [staff]);

  const filteredStaff = staff.filter((person) => {
    const query = search.toLowerCase();

    const matchesSearch =
      person.name.toLowerCase().includes(query) ||
      person.id.toLowerCase().includes(query) ||
      person.email.toLowerCase().includes(query) ||
      person.department.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" || person.status === statusFilter;

    const matchesRole =
      roleFilter === "All" || person.designation === roleFilter;

    return matchesSearch && matchesStatus && matchesRole;
  });

  const openAddModal = () => {
    setForm(emptyForm);
    setEditingId(null);
    setModal("form");
  };

  const openEditModal = (person) => {
    setForm({
      name: person.name,
      email: person.email,
      phone: person.phone,
      department: person.department,
      designation: person.designation,
      location: person.location,
      status: person.status,
    });
    setEditingId(person.id);
    setModal("form");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      setStaff((prev) =>
        prev.map((person) =>
          person.id === editingId
            ? { ...person, ...form }
            : person
        )
      );
    } else {
      const newStaff = {
        ...form,
        id: `STF${String(Date.now()).slice(-5)}`,
        complaints: 0,
        joined: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setStaff((prev) => [newStaff, ...prev]);
    }

    setModal("");
    setForm(emptyForm);
    setEditingId(null);
  };

  const deleteStaff = (id) => {
    if (window.confirm("Are you sure you want to delete this staff member?")) {
      setStaff((prev) => prev.filter((person) => person.id !== id));
      setModal("");
    }
  };

  const statusStyle = {
    Active: "bg-green-100 text-green-700",
    Inactive: "bg-red-100 text-red-700",
    "On Leave": "bg-yellow-100 text-yellow-700",
  };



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
            className="flex items-center justify-center gap-2 bg-[#61197B] hover:bg-[#4E1263] text-white px-5 py-3 rounded-xl font-medium transition"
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
        <div className=" rounded-2xl border border-[#D8C6E4] bg-[#FFFEF6] shadow-sm">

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

                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="border border-gray-200 rounded-xl px-3 py-2.5 outline-none text-sm"
                >
                  <option value="All">All Roles</option>
                  <option value="Technician">Technician</option>
                  <option value="Repair Team">Repair Team</option>
                  <option value="Department Officer">Department Officer</option>
                </select>
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[850px]">
              <thead className="bg-[#FBF7ED] text-gray-600 text-sm  border-y-[1px] border-[#61197B]">
                <tr>
                  <th className="px-5 py-4 font-semibold">Staff Member</th>
                  <th className="px-5 py-4 font-semibold">Department</th>
                  <th className="px-5 py-4 font-semibold">Designation</th>
                  <th className="px-5 py-4 font-semibold">Complaints</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 font-semibold text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredStaff.map((person) => (
                  <tr key={person.id} className="hover:bg-purple-50/40 transition">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-100 text-[#61197B] flex items-center justify-center font-bold">
                          {person.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-[#30163C]">
                            {person.name}
                          </p>
                          <p className="text-xs text-gray-500">{person.id}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {person.department}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {person.designation}
                    </td>

                    <td className="px-5 py-4">
                      <span className="font-semibold text-[#61197B]">
                        {person.complaints}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${statusStyle[person.status]}`}>
                        {person.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          title="View details"
                          onClick={() => {
                            setSelectedStaff(person);
                            setModal("view");
                          }}
                          className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          title="Edit staff"
                          onClick={() => openEditModal(person)}
                          className="p-2 rounded-lg text-[#61197B] hover:bg-purple-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          title="Delete staff"
                          onClick={() => deleteStaff(person.id)}
                          className="p-2 rounded-lg text-red-500 hover:bg-red-50"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredStaff.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center py-12 text-gray-500">
                      <Users className="mx-auto mb-2 text-gray-300" size={35} />
                      No staff members found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="px-5 py-4 border-t border-gray-100 text-sm text-gray-500">
            Showing {filteredStaff.length} of {staff.length} staff members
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
