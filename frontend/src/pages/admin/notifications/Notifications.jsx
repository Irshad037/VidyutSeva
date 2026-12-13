
import React, { useMemo, useState } from "react";
import {
  Bell,
  BellRing,
  CheckCheck,
  Search,
  Trash2,
  Check,
  X,
  AlertTriangle,
  Zap,
  Users,
  ClipboardList,
  UserPlus,
  Clock,
  CheckCircle2,
  Info,
  Filter,
  Mail,
  MailOpen,
  Eye,
} from "lucide-react";

const initialNotifications = [
  {
    id: 1,
    title: "New Electricity Complaint",
    message:
      "A new power outage complaint has been registered in Andheri East, Mumbai.",
    category: "Complaint",
    priority: "High",
    time: "2 minutes ago",
    date: "Today",
    read: false,
    icon: Zap,
  },
  {
    id: 2,
    title: "Staff Member Added",
    message:
      "Rahul Sharma has been successfully added to the Electrical department.",
    category: "Staff",
    priority: "Normal",
    time: "15 minutes ago",
    date: "Today",
    read: false,
    icon: UserPlus,
  },
  {
    id: 3,
    title: "Critical Power Outage",
    message:
      "Multiple electricity outage complaints have been reported in the same area. Immediate attention is required.",
    category: "Emergency",
    priority: "High",
    time: "30 minutes ago",
    date: "Today",
    read: false,
    icon: AlertTriangle,
  },
  {
    id: 4,
    title: "Complaint Resolved",
    message:
      "Complaint VS-2041 has been successfully resolved by the assigned technician.",
    category: "Complaint",
    priority: "Normal",
    time: "1 hour ago",
    date: "Today",
    read: true,
    icon: CheckCircle2,
  },
  {
    id: 5,
    title: "Staff Work Update",
    message:
      "The repair team has updated the status of an assigned transformer repair task.",
    category: "Staff",
    priority: "Normal",
    time: "2 hours ago",
    date: "Today",
    read: true,
    icon: Users,
  },
  {
    id: 6,
    title: "Pending Complaints Alert",
    message:
      "There are 25 unresolved complaints in Mumbai that require attention.",
    category: "System",
    priority: "High",
    time: "3 hours ago",
    date: "Today",
    read: false,
    icon: ClipboardList,
  },
  {
    id: 7,
    title: "Department Activity",
    message:
      "The Electrical department has completed its daily activity report.",
    category: "System",
    priority: "Normal",
    time: "Yesterday",
    date: "Yesterday",
    read: true,
    icon: Info,
  },
  {
    id: 8,
    title: "New Staff Registration",
    message:
      "A new staff registration request is waiting for admin review.",
    category: "Staff",
    priority: "Medium",
    time: "Yesterday",
    date: "Yesterday",
    read: false,
    icon: UserPlus,
  },
];

const Notifications = () => {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedNotification, setSelectedNotification] = useState(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const readCount = notifications.filter((n) => n.read).length;
  const highPriorityCount = notifications.filter(
    (n) => n.priority === "High" && !n.read
  ).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const matchesTab =
        activeTab === "All" ||
        (activeTab === "Unread" && !notification.read) ||
        (activeTab === "Read" && notification.read);

      const matchesCategory =
        category === "All" || notification.category === category;

      const query = search.toLowerCase();

      const matchesSearch =
        notification.title.toLowerCase().includes(query) ||
        notification.message.toLowerCase().includes(query);

      return matchesTab && matchesCategory && matchesSearch;
    });
  }, [notifications, activeTab, category, search]);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const toggleRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, read: !n.read } : n
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    setSelectedNotification(null);
  };

  const clearAllNotifications = () => {
    if (window.confirm("Are you sure you want to clear all notifications?")) {
      setNotifications([]);
      setSelectedNotification(null);
    }
  };

  const priorityStyle = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Normal: "bg-green-100 text-green-700",
  };

  const categoryStyle = {
    Complaint: "bg-purple-100 text-purple-700",
    Staff: "bg-blue-100 text-blue-700",
    Emergency: "bg-red-100 text-red-700",
    System: "bg-gray-100 text-gray-700",
  };

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white rounded-2xl border border-[#eadfed] p-5 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="text-3xl font-bold text-[#30163C] mt-2">
            {value}
          </h2>
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FBF7ED] p-4 md:p-6 lg:p-8">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl md:text-3xl font-bold text-[#30163C]">
              Notifications
            </h1>
            {unreadCount > 0 && (
              <span className="bg-red-100 text-red-600 text-xs font-bold px-2.5 py-1 rounded-full">
                {unreadCount} New
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500 mt-1">
            Stay updated with complaints, staff activities and system alerts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#61197B] text-[#61197B] hover:bg-purple-50 disabled:opacity-40"
          >
            <CheckCheck size={17} />
            Mark all as read
          </button>

          <button
            onClick={clearAllNotifications}
            disabled={notifications.length === 0}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-40"
          >
            <Trash2 size={17} />
            Clear all
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7">
        <StatCard
          title="Total Notifications"
          value={notifications.length}
          icon={Bell}
          color="bg-purple-100 text-[#61197B]"
        />
        <StatCard
          title="Unread Notifications"
          value={unreadCount}
          icon={BellRing}
          color="bg-blue-100 text-blue-700"
        />
        <StatCard
          title="Read Notifications"
          value={readCount}
          icon={MailOpen}
          color="bg-green-100 text-green-700"
        />
        <StatCard
          title="High Priority"
          value={highPriorityCount}
          icon={AlertTriangle}
          color="bg-red-100 text-red-600"
        />
      </div>

      {/* Notification list */}
      <div className="bg-white border border-[#eadfed] rounded-2xl shadow-sm">

        {/* Search and filters */}
        <div className="p-5 border-b border-gray-100">
          <div className="flex flex-col lg:flex-row justify-between gap-4">

            <div className="flex flex-wrap gap-2">
              {["All", "Unread", "Read"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === tab
                      ? "bg-[#61197B] text-white"
                      : "bg-[#FBF7ED] text-gray-600 hover:bg-purple-50"
                  }`}
                >
                  {tab}
                  {tab === "Unread" && (
                    <span className="ml-2">
                      ({unreadCount})
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search notifications..."
                  className="w-full sm:w-64 pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-purple-200"
                />
              </div>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="border border-gray-200 rounded-xl px-4 py-2.5 outline-none text-sm"
              >
                <option value="All">All Categories</option>
                <option value="Complaint">Complaint</option>
                <option value="Staff">Staff</option>
                <option value="Emergency">Emergency</option>
                <option value="System">System</option>
              </select>
            </div>
          </div>
        </div>

        {/* List heading */}
        <div className="px-5 py-4 flex items-center justify-between bg-[#FBF7ED]/60">
          <h2 className="font-bold text-[#30163C]">
            Recent Notifications
          </h2>
          <span className="text-xs text-gray-500">
            {filteredNotifications.length} notifications
          </span>
        </div>

        {/* Notification items */}
        <div className="divide-y divide-gray-100">
          {filteredNotifications.map((notification) => {
            const Icon = notification.icon;

            return (
              <div
                key={notification.id}
                className={`p-5 flex gap-3 sm:gap-4 transition hover:bg-purple-50/40 ${
                  !notification.read ? "bg-purple-50/30" : ""
                }`}
              >
                {/* Icon */}
                <div className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center ${
                  notification.category === "Emergency"
                    ? "bg-red-100 text-red-600"
                    : notification.category === "Complaint"
                    ? "bg-purple-100 text-[#61197B]"
                    : notification.category === "Staff"
                    ? "bg-blue-100 text-blue-600"
                    : "bg-gray-100 text-gray-600"
                }`}>
                  <Icon size={21} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className={`text-sm sm:text-base ${
                      notification.read
                        ? "font-medium text-gray-700"
                        : "font-bold text-[#30163C]"
                    }`}>
                      {notification.title}
                    </h3>

                    {!notification.read && (
                      <span className="w-2 h-2 bg-[#61197B] rounded-full" />
                    )}
                  </div>

                  <p className="text-sm text-gray-500 leading-relaxed">
                    {notification.message}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${categoryStyle[notification.category]}`}>
                      {notification.category}
                    </span>

                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${priorityStyle[notification.priority]}`}>
                      {notification.priority}
                    </span>

                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Clock size={13} />
                      {notification.time}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-center gap-1 shrink-0">
                  <button
                    title="View notification"
                    onClick={() => {
                      setSelectedNotification(notification);
                      markAsRead(notification.id);
                    }}
                    className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                  >
                    <Eye size={17} />
                  </button>

                  <button
                    title={notification.read ? "Mark unread" : "Mark read"}
                    onClick={() => toggleRead(notification.id)}
                    className="p-2 rounded-lg text-[#61197B] hover:bg-purple-50"
                  >
                    {notification.read ? (
                      <Mail size={17} />
                    ) : (
                      <Check size={18} />
                    )}
                  </button>

                  <button
                    title="Delete notification"
                    onClick={() => deleteNotification(notification.id)}
                    className="p-2 rounded-lg text-red-500 hover:bg-red-50"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            );
          })}

          {filteredNotifications.length === 0 && (
            <div className="py-16 text-center">
              <Bell className="mx-auto text-gray-300 mb-3" size={42} />
              <h3 className="font-semibold text-[#30163C]">
                No notifications found
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Try changing your search or filters.
              </p>
            </div>
          )}
        </div>

        <div className="px-5 py-4 border-t border-gray-100 text-xs text-gray-500">
          Showing {filteredNotifications.length} of {notifications.length} notifications
        </div>
      </div>

      {/* Notification details modal */}
      {selectedNotification && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl">

            <div className="flex justify-between items-center p-5 border-b">
              <h2 className="text-lg font-bold text-[#30163C]">
                Notification Details
              </h2>
              <button
                onClick={() => setSelectedNotification(null)}
                className="p-2 rounded-lg hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-3 bg-purple-100 text-[#61197B] rounded-xl">
                  <BellRing size={25} />
                </div>
                <div>
                  <h3 className="font-bold text-[#30163C]">
                    {selectedNotification.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {selectedNotification.time}
                  </p>
                </div>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed">
                {selectedNotification.message}
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${categoryStyle[selectedNotification.category]}`}>
                  {selectedNotification.category}
                </span>
                <span className={`px-3 py-1.5 rounded-full text-xs font-medium ${priorityStyle[selectedNotification.priority]}`}>
                  {selectedNotification.priority} Priority
                </span>
              </div>

              <button
                onClick={() => setSelectedNotification(null)}
                className="w-full mt-7 bg-[#61197B] hover:bg-[#4E1263] text-white py-3 rounded-xl font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Notifications;
