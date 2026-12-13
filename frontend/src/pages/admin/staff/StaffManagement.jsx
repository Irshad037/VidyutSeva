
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

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="border border-[#D8C6E4] bg-[#FFFEF6] rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={21} />
        </div>
      </div>
      <h2 className="text-3xl font-bold text-[#30163C] mt-3">
        {value}
      </h2>
    </div>
  );

  return (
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
            <thead className="bg-[#FBF7ED] text-gray-600 text-sm">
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
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">

            <div className="flex items-center justify-between p-5 border-b">
              <div>
                <h2 className="text-xl font-bold text-[#30163C]">
                  {editingId ? "Edit Staff Member" : "Add New Staff"}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Enter the staff member's information.
                </p>
              </div>
              <button onClick={() => setModal("")} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {[
                  { label: "Full Name", name: "name", placeholder: "Enter full name" },
                  { label: "Email Address", name: "email", placeholder: "Enter email", type: "email" },
                  { label: "Phone Number", name: "phone", placeholder: "Enter phone number" },
                  { label: "Location", name: "location", placeholder: "Enter work location" },
                ].map((field) => (
                  <div key={field.name}>
                    <label className="text-sm font-medium text-gray-700">
                      {field.label}
                    </label>
                    <input
                      required
                      type={field.type || "text"}
                      value={form[field.name]}
                      placeholder={field.placeholder}
                      onChange={(e) =>
                        setForm({ ...form, [field.name]: e.target.value })
                      }
                      className="w-full mt-2 px-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-200"
                    />
                  </div>
                ))}

                <div>
                  <label className="text-sm font-medium text-gray-700">Department</label>
                  <select
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full mt-2 px-4 py-2.5 border border-gray-200 rounded-xl outline-none"
                  >
                    <option>Electrical</option>
                    <option>Maintenance</option>
                    <option>Operations</option>
                    <option>Customer Support</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">Designation</label>
                  <select
                    value={form.designation}
                    onChange={(e) => setForm({ ...form, designation: e.target.value })}
                    className="w-full mt-2 px-4 py-2.5 border border-gray-200 rounded-xl outline-none"
                  >
                    <option>Technician</option>
                    <option>Repair Team</option>
                    <option>Department Officer</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full mt-2 px-4 py-2.5 border border-gray-200 rounded-xl outline-none"
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                    <option>On Leave</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-7">
                <button
                  type="button"
                  onClick={() => setModal("")}
                  className="px-5 py-2.5 border border-gray-200 rounded-xl text-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#61197B] hover:bg-[#4E1263] text-white rounded-xl font-medium"
                >
                  {editingId ? "Save Changes" : "Add Staff"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View staff modal */}
      {modal === "view" && selectedStaff && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl">

            <div className="flex justify-between items-center p-5 border-b">
              <h2 className="text-xl font-bold text-[#30163C]">Staff Details</h2>
              <button onClick={() => setModal("")} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-col items-center mb-6">
                <div className="w-20 h-20 rounded-full bg-purple-100 text-[#61197B] flex items-center justify-center text-3xl font-bold">
                  {selectedStaff.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-[#30163C] mt-3">
                  {selectedStaff.name}
                </h3>
                <p className="text-gray-500 text-sm">{selectedStaff.id}</p>
                <span className={`mt-3 px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[selectedStaff.status]}`}>
                  {selectedStaff.status}
                </span>
              </div>

              <div className="space-y-4 text-sm">
                <p className="flex items-center gap-3 text-gray-600">
                  <Mail size={17} className="text-[#61197B}" />
                  {selectedStaff.email}
                </p>
                <p className="flex items-center gap-3 text-gray-600">
                  <Phone size={17} className="text-[#61197B}" />
                  {selectedStaff.phone}
                </p>
                <p className="flex items-center gap-3 text-gray-600">
                  <Briefcase size={17} className="text-[#61197B}" />
                  {selectedStaff.designation} · {selectedStaff.department}
                </p>
                <p className="flex items-center gap-3 text-gray-600">
                  <MapPin size={17} className="text-[#61197B}" />
                  {selectedStaff.location}
                </p>
                <p className="flex items-center gap-3 text-gray-600">
                  <ClipboardList size={17} className="text-[#61197B]" />
                  {selectedStaff.complaints} assigned complaints
                </p>
                <p className="flex items-center gap-3 text-gray-600">
                  <CalendarDays size={17} className="text-[#61197B]" />
                  Joined {selectedStaff.joined}
                </p>
              </div>

              <button
                onClick={() => openEditModal(selectedStaff)}
                className="w-full mt-7 bg-[#61197B] hover:bg-[#4E1263] text-white py-3 rounded-xl font-medium"
              >
                Edit Staff Details
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default StaffManagement;
