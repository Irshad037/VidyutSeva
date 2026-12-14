
import React from "react";
import { X } from "lucide-react";

const IncidentReportModal = ({
  showReport,
  selectedIncident,
  assignments,
  onClose,
}) => {
  if (!showReport || !selectedIncident) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl p-6 my-6 shadow-xl">

        <div className="flex justify-between items-center border-b pb-4">
          <div>
            <p className="text-xs font-bold text-[#61197B]">
              VIDYUTSEVA
            </p>
            <h2 className="text-xl font-bold text-[#30163C] mt-1">
              Incident Analysis Report
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-5 mt-5 text-sm">
          <div>
            <p className="text-gray-400 text-xs">
              REPORT / INCIDENT ID
            </p>
            <p className="font-bold text-[#61197B] mt-1">
              RPT-{selectedIncident.id}
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#30163C] mb-2">
              Incident Summary
            </h3>
            <p className="text-gray-600">
              {selectedIncident.description}
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#30163C] mb-2">
              AI Assessment
            </h3>
            <p className="text-gray-600">
              Category: {selectedIncident.category}
            </p>
            <p className="text-gray-600">
              Severity: {selectedIncident.severity}
            </p>
            <p className="text-gray-600">
              AI confidence: {selectedIncident.confidence}%
            </p>
            <p className="text-gray-600">
              Suspected cause: {selectedIncident.suspectedCause}
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#30163C] mb-2">
              Affected Complaints
            </h3>
            <p className="text-gray-600">
              {selectedIncident.complaints} citizen complaints are linked
              to this incident.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-[#30163C] mb-2">
              Recommended Resources
            </h3>
            <p className="text-gray-600">
              Team: {assignments.team}
            </p>
            <p className="text-gray-600">
              Vehicle: {assignments.vehicle}
            </p>
            <p className="text-gray-600">
              Technician: {assignments.technician}
            </p>
            <p className="text-gray-600 mt-2">
              Recommended action: {selectedIncident.action}
            </p>
          </div>

          <div className="bg-yellow-50 p-4 rounded-xl text-yellow-800 text-xs">
            This report contains AI-generated recommendations. The actual
            electrical fault must be verified by authorized field personnel.
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 bg-[#61197B] hover:bg-[#4E1263] text-white py-3 rounded-xl font-semibold"
        >
          Close Report
        </button>
      </div>
    </div>
  );
};

export default IncidentReportModal;
