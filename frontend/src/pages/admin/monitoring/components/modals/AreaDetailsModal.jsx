
import { X, MapPin } from "lucide-react";

const AreaDetailsModal = ({ selectedArea, setSelectedArea }) => {
  if (!selectedArea) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-card w-full max-w-md rounded-2xl shadow-xl p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold text-primary">
            Area Details
          </h2>

          <button
            onClick={() => setSelectedArea(null)}
            className="p-2 rounded-lg hover:bg-secondary cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Area Information */}
        <div className="flex items-center gap-3 mb-5">
          <div className="p-3 bg-background rounded-xl text-primary">
            <MapPin size={24} />
          </div>

          <div>
            <h3 className="font-bold text-foreground">
              {selectedArea.area}
            </h3>
            <p className="text-sm text-gray-500">
              {selectedArea.city}
            </p>
          </div>
        </div>

        {/* Complaint Statistics */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-purple-50 p-4 rounded-xl">
            <p className="text-xs text-gray-500">Total Complaints</p>
            <h3 className="text-2xl font-bold text-[#61197B]">
              {selectedArea.complaints}
            </h3>
          </div>

          <div className="bg-green-50 p-4 rounded-xl">
            <p className="text-xs text-gray-500">Resolved</p>
            <h3 className="text-2xl font-bold text-green-700">
              {selectedArea.resolved}
            </h3>
          </div>

          <div className="bg-red-50 p-4 rounded-xl">
            <p className="text-xs text-gray-500">Pending</p>
            <h3 className="text-2xl font-bold text-red-600">
              {selectedArea.pending}
            </h3>
          </div>

          <div className="bg-yellow-50 p-4 rounded-xl">
            <p className="text-xs text-gray-500">In Progress</p>
            <h3 className="text-2xl font-bold text-yellow-700">
              {selectedArea.progress}
            </h3>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={() => setSelectedArea(null)}
          className="cursor-pointer w-full mt-6 bg-primary hover:bg-[#4E1263] text-white py-3 rounded-xl font-medium"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default AreaDetailsModal;
