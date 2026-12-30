
import { X } from "lucide-react";

const StaffFormModal = ({
  modal,
  editingId,
  form,
  setForm,
  handleSubmit,
  setModal,
  isPending,
}) => {
  if (modal !== "form") return null;



  const fields = [
    { label: "Full Name", name: "name", placeholder: "Enter full name" },
    {
      label: "Email Address",
      name: "email",
      placeholder: "Enter email",
      type: "email",
    },
    {
      label: "Phone Number",
      name: "phone",
      placeholder: "Enter phone number",
    },
    {
      label: "Location",
      name: "location",
      placeholder: "Enter work location",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-background w-full max-w-2xl rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b">
          <div>
            <h2 className="text-xl font-bold text-primary">
              {editingId ? "Edit Staff Member" : "Add New Staff"}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Enter the staff member's information.
            </p>
          </div>

          <button
            onClick={() => setModal("")}
            className="p-2 hover:bg-secondary rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map((field) => (
              <div key={field.name}>
                <label className="text-sm font-medium text-foreground">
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

            {/* Department */}
            <div>
              <label className="text-sm font-medium text-foreground">
                Department
              </label>
              <select
                value={form.department}
                onChange={(e) =>
                  setForm({ ...form, department: e.target.value })
                }
                className="w-full mt-2 px-4 py-2.5 border border-gray-200 rounded-xl outline-none"
              >
                <option>Electrical</option>
                <option>Maintenance</option>
                <option>Operations</option>
                <option>Customer Support</option>
              </select>
            </div>

            {/* Designation */}
            <div>
              <label className="text-sm font-medium text-foreground">
                Designation
              </label>
              <select
                value={form.designation}
                onChange={(e) =>
                  setForm({ ...form, designation: e.target.value })
                }
                className="w-full mt-2 px-4 py-2.5 border border-gray-200 rounded-xl outline-none"
              >
                <option value="Technician">Technician</option>
                <option value="Repair Team">Repair Team</option>
                <option value="Department Officer">Department Officer</option>
              </select>
            </div>

            {/* Status */}
            <div>
              <label className="text-sm font-medium text-foreground">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
                className="w-full mt-2 px-4 py-2.5 border border-gray-200 rounded-xl outline-none"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="on_leave">On Leave</option>
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 mt-7">
            <button
              type="button"
              onClick={() => setModal("")}
              className="px-5 py-2.5 border border-gray-200 rounded-xl text-gray-600"
            >
              Cancel
            </button>

            <button
              className="px-5 py-2.5 bg-[#61197B] hover:bg-[#4E1263] text-white rounded-xl font-medium disabled:opacity-60"
              type="submit"
              disabled={isPending}
            >
              {isPending
                ? "Creating..."
                : editingId
                  ? "Update Staff"
                  : "Add Staff"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StaffFormModal;
