
import { X } from "lucide-react";

const ActivityDetailsModal = ({
  selectedActivity,
  setSelectedActivity,
  resultStyles,
}) => {
  if (!selectedActivity) return null;

  const Detail = ({ label, value }) => (
    <div className="rounded-xl border border-border bg-background p-3">
      <p className="text-xs text-foreground">{label}</p>
      <p className="mt-1 text-sm font-semibold text-primary">
        {value || "N/A"}
      </p>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          setSelectedActivity(null);
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="activity-detail-title"
        className="w-full max-w-lg rounded-2xl border border-border bg-card p-5 shadow-2xl sm:p-7"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-primary">
              {selectedActivity.id}
            </p>

            <h2
              id="activity-detail-title"
              className="mt-2 text-xl font-bold text-primary"
            >
              {selectedActivity.action}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setSelectedActivity(null)}
            aria-label="Close activity details"
            className="rounded-lg p-2 text-foreground hover:bg-secondary"
          >
            <X size={20} />
          </button>
        </div>

        {/* Description */}
        <p className="mt-4 text-sm leading-6 text-slate-600">
          {selectedActivity.description}
        </p>

        {/* Activity Details */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Detail
            label="Performed by"
            value={selectedActivity.actor}
          />

          <Detail
            label="Role"
            value={selectedActivity.role}
          />

          <Detail
            label="Category"
            value={selectedActivity.category}
          />

          <Detail
            label="Target"
            value={selectedActivity.target}
          />

          <Detail
            label="Date"
            value={selectedActivity.date}
          />

          <Detail
            label="Time"
            value={selectedActivity.time}
          />
        </div>

        {/* Action Result */}
        <div className="mt-5 flex items-center justify-between rounded-xl bg-background p-4">
          <span className="text-sm font-semibold">
            Action result
          </span>

          <span
            className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
              resultStyles[selectedActivity.result] || ""
            }`}
          >
            {selectedActivity.result}
          </span>
        </div>

        {/* Footer */}
        <button
          type="button"
          onClick={() => setSelectedActivity(null)}
          className="mt-6 w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-background hover:text-foreground hover:bg-secondary"
        >
          Close details
        </button>
      </div>
    </div>
  );
};

export default ActivityDetailsModal;
