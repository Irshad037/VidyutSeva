
import { X, BellRing } from "lucide-react";

const NotificationDetailsModal = ({
  selectedNotification,
  setSelectedNotification,
  categoryStyle,
  priorityStyle,
}) => {
  if (!selectedNotification) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-background w-full max-w-lg rounded-2xl shadow-xl">

        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b">
          <h2 className="text-lg font-bold text-primary">
            Notification Details
          </h2>

          <button
            onClick={() => setSelectedNotification(null)}
            className="p-2 rounded-lg hover:bg-secondary"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6">

          {/* Notification Information */}
          <div className="flex items-center gap-3 mb-5">
            <div className="p-3 bg-purple-100 text-primary rounded-xl">
              <BellRing size={25} />
            </div>

            <div>
              <h3 className="font-bold text-primary">
                {selectedNotification.title}
              </h3>

              <p className="text-xs text-foreground mt-1">
                {selectedNotification.time}
              </p>
            </div>
          </div>

          {/* Message */}
          <p className="text-gray-600 text-sm leading-relaxed">
            {selectedNotification.message}
          </p>

          {/* Category and Priority */}
          <div className="flex flex-wrap gap-2 mt-5">
            <span
              className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                categoryStyle[selectedNotification.category]
              }`}
            >
              {selectedNotification.category}
            </span>

            <span
              className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                priorityStyle[selectedNotification.priority]
              }`}
            >
              {selectedNotification.priority} Priority
            </span>
          </div>

          {/* Close Button */}
          <button
            onClick={() => setSelectedNotification(null)}
            className="w-full mt-7 bg-primary hover:bg-secondary text-foreground py-3 rounded-xl font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationDetailsModal;
