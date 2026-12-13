    
import React, { useState } from "react";
import {
  Settings,
  User,
  Bell,
  Shield,
  Lock,
  Globe,
  Zap,
  Mail,
  Phone,
  Save,
  RotateCcw,
  Camera,
  Eye,
  EyeOff,
  CheckCircle2,
  Building2,
  Clock,
  AlertTriangle,
} from "lucide-react";

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState("Profile");
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: "Admin User",
    email: "admin@vidyutseva.com",
    phone: "9876543210",
    designation: "System Administrator",
    department: "Administration",
  });

  const [general, setGeneral] = useState({
    platformName: "VidyutSeva",
    supportEmail: "support@vidyutseva.com",
    supportPhone: "1800-123-4567",
    language: "English",
    timezone: "Asia/Kolkata",
  });

  const [notifications, setNotifications] = useState({
    newComplaint: true,
    emergencyAlert: true,
    complaintResolved: true,
    staffUpdates: true,
    dailyReport: false,
    emailNotifications: true,
    systemNotifications: true,
  });

  const [complaintSettings, setComplaintSettings] = useState({
    autoAssignment: false,
    duplicateDetection: true,
    priorityAlerts: true,
    escalationHours: "24",
    maxPendingComplaints: "10",
  });

  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactor: false,
    sessionTimeout: "30",
  });

  const tabs = [
    { name: "Profile", icon: User },
    { name: "General", icon: Settings },
    { name: "Notifications", icon: Bell },
    { name: "Complaints", icon: Zap },
    { name: "Security", icon: Shield },
  ];

  const updateState = (setter, field, value) => {
    setter((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    if (
      activeTab === "Security" &&
      security.newPassword &&
      security.newPassword !== security.confirmPassword
    ) {
      alert("New password and confirm password do not match.");
      return;
    }

    // Demo only: connect this handler to your backend API.
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    if (!window.confirm("Reset this section to its default values?")) return;

    if (activeTab === "Profile") {
      setProfile({
        name: "Admin User",
        email: "admin@vidyutseva.com",
        phone: "9876543210",
        designation: "System Administrator",
        department: "Administration",
      });
    }

    if (activeTab === "General") {
      setGeneral({
        platformName: "VidyutSeva",
        supportEmail: "support@vidyutseva.com",
        supportPhone: "1800-123-4567",
        language: "English",
        timezone: "Asia/Kolkata",
      });
    }

    if (activeTab === "Notifications") {
      setNotifications({
        newComplaint: true,
        emergencyAlert: true,
        complaintResolved: true,
        staffUpdates: true,
        dailyReport: false,
        emailNotifications: true,
        systemNotifications: true,
      });
    }

    if (activeTab === "Complaints") {
      setComplaintSettings({
        autoAssignment: false,
        duplicateDetection: true,
        priorityAlerts: true,
        escalationHours: "24",
        maxPendingComplaints: "10",
      });
    }

    if (activeTab === "Security") {
      setSecurity({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
        twoFactor: false,
        sessionTimeout: "30",
      });
    }

    setSaved(false);
  };

  const InputField = ({
    label,
    value,
    onChange,
    type = "text",
    placeholder = "",
  }) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#61197B] focus:ring-2 focus:ring-purple-100"
      />
    </div>
  );

  const Toggle = ({ title, description, checked, onChange }) => (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-gray-100 last:border-0">
      <div>
        <p className="text-sm font-semibold text-[#30163C]">{title}</p>
        <p className="text-xs text-gray-500 mt-1">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`w-12 h-6 shrink-0 rounded-full relative transition ${
          checked ? "bg-[#61197B]" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 w-4 h-4 rounded-full bg-white transition ${
            checked ? "left-7" : "left-1"
          }`}
        />
      </button>
    </div>
  );

  const SectionHeading = ({ title, description }) => (
    <div className="mb-6">
      <h2 className="text-lg font-bold text-[#30163C]">{title}</h2>
      <p className="text-sm text-gray-500 mt-1">{description}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FBF7ED] p-4 md:p-6 lg:p-8">

      {/* Page heading */}
      <div className="mb-7">
        <h1 className="text-2xl md:text-3xl font-bold text-[#30163C]">
          Settings
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage your administrator account and platform preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* Sidebar */}
        <div className="bg-white rounded-2xl border border-[#eadfed] p-4 h-fit">
          <div className="px-3 py-3 mb-3">
            <h3 className="font-bold text-[#30163C]">Settings Menu</h3>
            <p className="text-xs text-gray-400 mt-1">
              Manage your preferences
            </p>
          </div>

          <div className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.name}
                  onClick={() => {
                    setActiveTab(tab.name);
                    setSaved(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                    activeTab === tab.name
                      ? "bg-[#61197B] text-white"
                      : "text-gray-600 hover:bg-purple-50 hover:text-[#61197B]"
                  }`}
                >
                  <Icon size={19} />
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main content */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-[#eadfed] shadow-sm">

          <div className="p-5 md:p-7">

            {/* Profile */}
            {activeTab === "Profile" && (
              <>
                <SectionHeading
                  title="Admin Profile"
                  description="Manage your personal administrator information."
                />

                <div className="flex flex-col sm:flex-row items-center gap-5 mb-8 p-5 bg-[#FBF7ED] rounded-2xl">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-purple-100 text-[#61197B] flex items-center justify-center text-3xl font-bold">
                      {profile.name.charAt(0).toUpperCase()}
                    </div>
                    <button
                      type="button"
                      className="absolute bottom-0 right-0 p-2 rounded-full bg-[#61197B] text-white border-2 border-white"
                      title="Change profile photo"
                    >
                      <Camera size={14} />
                    </button>
                  </div>

                  <div className="text-center sm:text-left">
                    <h3 className="font-bold text-lg text-[#30163C]">
                      {profile.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {profile.designation}
                    </p>
                    <span className="inline-block mt-2 text-xs bg-purple-100 text-[#61197B] px-3 py-1 rounded-full">
                      Administrator
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <InputField
                    label="Full Name"
                    value={profile.name}
                    onChange={(e) =>
                      updateState(setProfile, "name", e.target.value)
                    }
                  />

                  <InputField
                    label="Email Address"
                    value={profile.email}
                    type="email"
                    onChange={(e) =>
                      updateState(setProfile, "email", e.target.value)
                    }
                  />

                  <InputField
                    label="Phone Number"
                    value={profile.phone}
                    onChange={(e) =>
                      updateState(setProfile, "phone", e.target.value)
                    }
                  />

                  <InputField
                    label="Designation"
                    value={profile.designation}
                    onChange={(e) =>
                      updateState(setProfile, "designation", e.target.value)
                    }
                  />

                  <InputField
                    label="Department"
                    value={profile.department}
                    onChange={(e) =>
                      updateState(setProfile, "department", e.target.value)
                    }
                  />
                </div>
              </>
            )}

            {/* General */}
            {activeTab === "General" && (
              <>
                <SectionHeading
                  title="General Settings"
                  description="Configure the basic information and preferences of VidyutSeva."
                />

                <div className="space-y-5">
                  <InputField
                    label="Platform Name"
                    value={general.platformName}
                    onChange={(e) =>
                      updateState(setGeneral, "platformName", e.target.value)
                    }
                  />

                  <InputField
                    label="Support Email"
                    type="email"
                    value={general.supportEmail}
                    onChange={(e) =>
                      updateState(setGeneral, "supportEmail", e.target.value)
                    }
                  />

                  <InputField
                    label="Support Phone"
                    value={general.supportPhone}
                    onChange={(e) =>
                      updateState(setGeneral, "supportPhone", e.target.value)
                    }
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Language
                      </label>
                      <select
                        value={general.language}
                        onChange={(e) =>
                          updateState(setGeneral, "language", e.target.value)
                        }
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
                      >
                        <option>English</option>
                        <option>Hindi</option>
                        <option>Marathi</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Time Zone
                      </label>
                      <select
                        value={general.timezone}
                        onChange={(e) =>
                          updateState(setGeneral, "timezone", e.target.value)
                        }
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
                      >
                        <option value="Asia/Kolkata">India (IST)</option>
                        <option value="UTC">UTC</option>
                      </select>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Notifications */}
            {activeTab === "Notifications" && (
              <>
                <SectionHeading
                  title="Notification Preferences"
                  description="Choose which updates and alerts you want to receive."
                />

                <h3 className="font-semibold text-[#30163C] mb-2">
                  Complaint Notifications
                </h3>

                <Toggle
                  title="New Complaint"
                  description="Receive an alert whenever a citizen registers a complaint."
                  checked={notifications.newComplaint}
                  onChange={(v) => updateState(setNotifications, "newComplaint", v)}
                />

                <Toggle
                  title="Emergency Alerts"
                  description="Get notified about critical outages and emergency reports."
                  checked={notifications.emergencyAlert}
                  onChange={(v) => updateState(setNotifications, "emergencyAlert", v)}
                />

                <Toggle
                  title="Complaint Resolved"
                  description="Receive updates when complaints are successfully resolved."
                  checked={notifications.complaintResolved}
                  onChange={(v) => updateState(setNotifications, "complaintResolved", v)}
                />

                <Toggle
                  title="Staff Updates"
                  description="Get notifications about staff activities and assignments."
                  checked={notifications.staffUpdates}
                  onChange={(v) => updateState(setNotifications, "staffUpdates", v)}
                />

                <Toggle
                  title="Daily Reports"
                  description="Receive a daily summary of complaint statistics."
                  checked={notifications.dailyReport}
                  onChange={(v) => updateState(setNotifications, "dailyReport", v)}
                />

                <h3 className="font-semibold text-[#30163C] mt-7 mb-2">
                  Notification Channels
                </h3>

                <Toggle
                  title="Email Notifications"
                  description="Receive important updates through email."
                  checked={notifications.emailNotifications}
                  onChange={(v) => updateState(setNotifications, "emailNotifications", v)}
                />

                <Toggle
                  title="In-app Notifications"
                  description="Show alerts inside the VidyutSeva dashboard."
                  checked={notifications.systemNotifications}
                  onChange={(v) => updateState(setNotifications, "systemNotifications", v)}
                />
              </>
            )}

            {/* Complaints */}
            {activeTab === "Complaints" && (
              <>
                <SectionHeading
                  title="Complaint Settings"
                  description="Configure complaint processing and management preferences."
                />

                <Toggle
                  title="Automatic Staff Assignment"
                  description="Automatically assign complaints to available staff members."
                  checked={complaintSettings.autoAssignment}
                  onChange={(v) =>
                    updateState(setComplaintSettings, "autoAssignment", v)
                  }
                />

                <Toggle
                  title="Duplicate Complaint Detection"
                  description="Identify similar complaints reported in the same area."
                  checked={complaintSettings.duplicateDetection}
                  onChange={(v) =>
                    updateState(setComplaintSettings, "duplicateDetection", v)
                  }
                />

                <Toggle
                  title="Priority Alerts"
                  description="Highlight emergency and high-priority complaints."
                  checked={complaintSettings.priorityAlerts}
                  onChange={(v) =>
                    updateState(setComplaintSettings, "priorityAlerts", v)
                  }
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-7">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Escalation Time (Hours)
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={complaintSettings.escalationHours}
                      onChange={(e) =>
                        updateState(setComplaintSettings, "escalationHours", e.target.value)
                      }
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
                    />
                    <p className="text-xs text-gray-400 mt-2">
                      Escalate unresolved complaints after this duration.
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maximum Pending Complaints
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={complaintSettings.maxPendingComplaints}
                      onChange={(e) =>
                        updateState(setComplaintSettings, "maxPendingComplaints", e.target.value)
                      }
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none"
                    />
                    <p className="text-xs text-gray-400 mt-2">
                      Workload threshold per staff member.
                    </p>
                  </div>
                </div>
              </>
            )}

            {/* Security */}
            {activeTab === "Security" && (
              <>
                <SectionHeading
                  title="Security Settings"
                  description="Protect your administrator account and manage access."
                />

                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6 flex gap-3">
                  <AlertTriangle className="text-yellow-600 shrink-0" size={20} />
                  <p className="text-sm text-yellow-800">
                    Never share your administrator password with anyone.
                  </p>
                </div>

                <h3 className="font-semibold text-[#30163C] mb-4">
                  Change Password
                </h3>

                <div className="space-y-4">
                  {[
                    { label: "Current Password", field: "currentPassword" },
                    { label: "New Password", field: "newPassword" },
                    { label: "Confirm New Password", field: "confirmPassword" },
                  ].map((item) => (
                    <div key={item.field}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        {item.label}
                      </label>

                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          value={security[item.field]}
                          onChange={(e) =>
                            updateState(setSecurity, item.field, e.target.value)
                          }
                          placeholder={`Enter ${item.label.toLowerCase()}`}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-purple-100"
                        />

                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                        >
                          {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-7 pt-5 border-t">
                  <Toggle
                    title="Two-Factor Authentication"
                    description="Require an additional verification step when logging in."
                    checked={security.twoFactor}
                    onChange={(v) => updateState(setSecurity, "twoFactor", v)}
                  />

                  <div className="mt-5">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Session Timeout
                    </label>
                    <select
                      value={security.sessionTimeout}
                      onChange={(e) =>
                        updateState(setSecurity, "sessionTimeout", e.target.value)
                      }
                      className="w-full md:w-1/2 border border-gray-200 rounded-xl px-4 py-3 outline-none"
                    >
                      <option value="15">15 Minutes</option>
                      <option value="30">30 Minutes</option>
                      <option value="60">1 Hour</option>
                      <option value="120">2 Hours</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {/* Footer actions */}
            <div className="flex flex-col sm:flex-row justify-between gap-3 mt-9 pt-6 border-t border-gray-100">
              <button
                onClick={handleReset}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50"
              >
                <RotateCcw size={17} />
                Reset Changes
              </button>

              <button
                onClick={handleSave}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#61197B] hover:bg-[#4E1263] text-white font-medium transition"
              >
                {saved ? <CheckCircle2 size={18} /> : <Save size={18} />}
                {saved ? "Saved Successfully" : "Save Changes"}
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
