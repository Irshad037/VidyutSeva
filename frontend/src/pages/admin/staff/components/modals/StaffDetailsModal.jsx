
import {
  X,
  Mail,
  Phone,
  Briefcase,
  MapPin,
  ClipboardList,
  CalendarDays,
} from "lucide-react";

const StaffDetailsModal = ({
  modal,
  selectedStaff,
  statusStyle,
  setModal,
  openEditModal,
}) => {
  if (modal !== "view" || !selectedStaff) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="text-xl font-bold text-[#30163C]">
            Staff Details
          </h2>

          <button
            onClick={() => setModal("")}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {/* Profile */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-20 h-20 rounded-full bg-purple-100 text-[#61197B] flex items-center justify-center text-3xl font-bold">
              {selectedStaff.name.charAt(0)}
            </div>

            <h3 className="text-xl font-bold text-[#30163C] mt-3">
              {selectedStaff.name}
            </h3>

            <p className="text-gray-500 text-sm">
              {selectedStaff.id}
            </p>

            <span
              className={`mt-3 px-3 py-1 rounded-full text-xs font-semibold ${statusStyle[selectedStaff.status]}`}
            >
              {selectedStaff.status}
            </span>
          </div>

          {/* Staff Information */}
          <div className="space-y-4 text-sm">
            <p className="flex items-center gap-3 text-gray-600">
              <Mail size={17} className="text-[#61197B]" />
              {selectedStaff.email}
            </p>

            <p className="flex items-center gap-3 text-gray-600">
              <Phone size={17} className="text-[#61197B]" />
              {selectedStaff.phone}
            </p>

            <p className="flex items-center gap-3 text-gray-600">
              <Briefcase size={17} className="text-[#61197B]" />
              {selectedStaff.designation} · {selectedStaff.department}
            </p>

            <p className="flex items-center gap-3 text-gray-600">
              <MapPin size={17} className="text-[#61197B]" />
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

          {/* Edit Button */}
          <button
            onClick={() => openEditModal(selectedStaff)}
            className="w-full mt-7 bg-[#61197B] hover:bg-[#4E1263] text-white py-3 rounded-xl font-medium"
          >
            Edit Staff Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default StaffDetailsModal;
