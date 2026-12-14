
import React from "react";
import { X } from "lucide-react";

const IndividualComplaintModal = ({ selectedComplaint, onClose }) => {
  if (!selectedComplaint) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-2xl p-6 shadow-xl">
        <div className="flex justify-between items-center mb-5">
          <h2 className="font-bold text-lg text-[#30163C]">
            Citizen Complaint
          </h2>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-xs font-bold text-[#61197B]">
          {selectedComplaint.id}
        </p>

        <h3 className="font-semibold text-[#30163C] mt-3">
          {selectedComplaint.citizen}
        </h3>

        <p className="text-sm text-gray-600 mt-3">
          {selectedComplaint.description}
        </p>

        <div className="mt-5 space-y-3 text-sm">
          <p><strong>Category:</strong> {selectedComplaint.category}</p>
          <p><strong>Area:</strong> {selectedComplaint.area}</p>
          <p><strong>Submitted:</strong> {selectedComplaint.time}</p>
          <p><strong>Status:</strong> {selectedComplaint.status}</p>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 bg-[#61197B] text-white py-3 rounded-xl font-semibold hover:bg-[#4E1263]"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default IndividualComplaintModal;
