import React, { useEffect, useState } from "react";
import {
  Settings,
  User,
  Bell,
  Shield,
  Save,
  RotateCcw,
  Camera,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

import { toast } from "sonner";
import Layout from "../../../layouts/Layout";
import Toggle from "./components/Toggle";
import InputField from "./components/InputField";

import { useChangePassword } from "../../../hooks/auth/useChangePassword";

import {
  useAdminProfile,
  useUpdateAdminProfile,
} from "../../../hooks/adminSettings/useAdminSettings";

const defaultGeneral = {
  platformName: "VidyutSeva",
  supportEmail: "support@vidyutseva.com",
  supportPhone: "1800-123-4567",
  language: "English",
  timezone: "Asia/Kolkata",
};

const defaultNotifications = {
  newComplaint: true,
  emergencyAlert: true,
  complaintResolved: true,
  staffUpdates: true,
  dailyReport: false,
  emailNotifications: true,
  systemNotifications: true,
};

const defaultComplaintSettings = {
  autoAssignment: false,
  duplicateDetection: true,
  priorityAlerts: true,
  escalationHours: "24",
  maxPendingComplaints: "10",
};

const defaultSecurity = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const departments = [
  "Electrical",
  "Maintenance",
  "Operations",
  "Customer Support",
];

const designations = [
  "Technician",
  "Repair Team",
  "Department Officer",
];

const AdminSettings = () => {
  const [activeTab, setActiveTab] = useState("Profile");
  const [showPassword, setShowPassword] = useState(false);
  const [saved, setSaved] = useState(false);

  // Profile state
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    department: "",
  });

  // Other settings states
  const [general, setGeneral] = useState(defaultGeneral);

  const [notifications, setNotifications] = useState(
    defaultNotifications
  );

  const [complaintSettings, setComplaintSettings] = useState(
    defaultComplaintSettings
  );

  const [security, setSecurity] = useState(defaultSecurity);

  // Profile API hooks
  const {
    data: adminProfile,
    isLoading: profileLoading,
    isError: profileError,
    error: profileErrorData,
  } = useAdminProfile();

  const updateProfileMutation = useUpdateAdminProfile();

  // Existing password hook
  const changePasswordMutation = useChangePassword();

  // Load profile from API
  useEffect(() => {
    if (adminProfile) {
      setProfile({
        name: adminProfile.name || "",
        email: adminProfile.email || "",
        phone: adminProfile.phone || "",
        designation: adminProfile.designation || "",
        department: adminProfile.department || "",
      });
    }
  }, [adminProfile]);

  const tabs = [
    { name: "Profile", icon: User },
    { name: "General", icon: Settings },
    { name: "Notifications", icon: Bell },
    { name: "Complaints", icon: Settings },
    { name: "Security", icon: Shield },
  ];

  const updateState = (setter, field, value) => {
    setter((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSaved(false);
  };

  // Save active tab
  const handleSave = () => {
    setSaved(false);

    // PROFILE
    if (activeTab === "Profile") {
      if (
        !profile.name.trim() ||
        !profile.email.trim() ||
        !profile.phone.trim()
      ) {
        toast.error("Please fill all required profile fields.");
        return;
      }

      updateProfileMutation.mutate(profile, {
        onSuccess: () => {
          setSaved(true);
        },
      });

      return;
    }

    // SECURITY
    if (activeTab === "Security") {
      if (
        !security.currentPassword ||
        !security.newPassword ||
        !security.confirmPassword
      ) {
        toast.error("Please fill all password fields.");
        return;
      }

      if (security.newPassword.length < 8) {
        toast.error("Password must be at least 8 characters long.");
        return;
      }

      if (security.newPassword !== security.confirmPassword) {
        toast.error("New password and confirm password do not match.");
        return;
      }

      changePasswordMutation.mutate(
        {
          currentPassword: security.currentPassword,
          newPassword: security.newPassword,
        },
        {
          onSuccess: () => {
            setSecurity(defaultSecurity);
            setSaved(true);
          },
        }
      );

      return;
    }

    // Remaining tabs will be connected to their APIs later.
    toast.info(`${activeTab} API integration is pending.`);
  };

  // Reset active tab
  const handleReset = () => {
    if (!window.confirm("Reset this section to its default values?")) {
      return;
    }

    if (activeTab === "Profile") {
      if (adminProfile) {
        setProfile({
          name: adminProfile.name || "",
          email: adminProfile.email || "",
          phone: adminProfile.phone || "",
          designation: adminProfile.designation || "",
          department: adminProfile.department || "",
        });
      }
    }

    if (activeTab === "General") {
      setGeneral(defaultGeneral);
    }

    if (activeTab === "Notifications") {
      setNotifications(defaultNotifications);
    }

    if (activeTab === "Complaints") {
      setComplaintSettings(defaultComplaintSettings);
    }

    if (activeTab === "Security") {
      setSecurity(defaultSecurity);
    }

    setSaved(false);
  };

  const SectionHeading = ({ title, description }) => (
    <div className="mb-6">
      <h2 className="text-lg font-bold text-primary">{title}</h2>
      <p className="text-sm text-muted-foreground mt-1">
        {description}
      </p>
    </div>
  );

  const isSaving =
    updateProfileMutation.isPending ||
    changePasswordMutation.isPending;

  const isDisabled =
    isSaving || (activeTab === "Profile" && profileLoading);

  return (
    <Layout currTitle="Settings">
      <div className="min-h-screen bg-background p-4 md:p-6 lg:p-8">

        {/* Page heading */}
        <div className="mb-7">
          <h1 className="text-2xl md:text-3xl font-bold text-primary">
            Settings
          </h1>

          <p className="text-sm text-muted-foreground mt-1">
            Manage your administrator account and platform preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* Sidebar */}
          <div className="border border-border bg-card rounded-2xl p-4 h-fit">
            <div className="px-3 py-3 mb-3">
              <h3 className="font-bold text-primary">
                Settings Menu
              </h3>

              <p className="text-xs text-muted-foreground mt-1">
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
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-secondary"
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
          <div className="lg:col-span-3 border border-border bg-card rounded-2xl shadow-sm">
            <div className="p-5 md:p-7">

              {/* PROFILE */}
              {activeTab === "Profile" && (
                <>
                  <SectionHeading
                    title="Admin Profile"
                    description="Manage your personal administrator information."
                  />

                  {profileLoading ? (
                    <div className="py-16 flex flex-col items-center justify-center gap-3">
                      <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                      <p className="text-sm text-muted-foreground">
                        Loading profile...
                      </p>
                    </div>
                  ) : profileError ? (
                    <div className="p-5 rounded-xl border border-danger/30 bg-danger/5 text-danger">
                      <p className="font-medium">
                        Failed to load admin profile.
                      </p>
                      <p className="text-sm mt-1">
                        {profileErrorData?.response?.data?.message ||
                          profileErrorData?.message ||
                          "Please try again."}
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Profile card */}
                      <div className="flex flex-col sm:flex-row items-center gap-5 mb-8 p-5 bg-background rounded-2xl border border-border">
                        <div className="relative">
                          <div className="w-20 h-20 rounded-full bg-secondary border-2 border-border text-primary flex items-center justify-center text-3xl font-bold">
                            {profile.name
                              ? profile.name.charAt(0).toUpperCase()
                              : "A"}
                          </div>

                          <button
                            type="button"
                            className="absolute bottom-0 right-0 p-2 rounded-full bg-primary text-primary-foreground border-2 border-border"
                            title="Profile photo upload is not available yet"
                          >
                            <Camera size={14} />
                          </button>
                        </div>

                        <div className="text-center sm:text-left">
                          <h3 className="font-bold text-lg text-primary">
                            {profile.name || "Administrator"}
                          </h3>

                          <p className="text-sm text-muted-foreground">
                            {profile.designation || "No designation assigned"}
                          </p>

                          <span className="inline-block mt-2 text-xs bg-secondary border border-border text-primary px-3 py-1 rounded-full">
                            Administrator
                          </span>
                        </div>
                      </div>

                      {/* Profile fields */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <InputField
                          label="Full Name"
                          value={profile.name}
                          onChange={(e) =>
                            updateState(
                              setProfile,
                              "name",
                              e.target.value
                            )
                          }
                        />

                        <InputField
                          label="Email Address"
                          value={profile.email}
                          type="email"
                          onChange={(e) =>
                            updateState(
                              setProfile,
                              "email",
                              e.target.value
                            )
                          }
                        />

                        <InputField
                          label="Phone Number"
                          value={profile.phone}
                          onChange={(e) =>
                            updateState(
                              setProfile,
                              "phone",
                              e.target.value
                            )
                          }
                        />

                        {/* Designation dropdown */}
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Designation
                          </label>

                          <select
                            value={profile.designation}
                            onChange={(e) =>
                              updateState(
                                setProfile,
                                "designation",
                                e.target.value
                              )
                            }
                            className="w-full border border-border bg-input text-foreground rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20"
                          >
                            <option value="">Select Designation</option>

                            {designations.map((designation) => (
                              <option
                                key={designation}
                                value={designation}
                              >
                                {designation}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Department dropdown */}
                        <div>
                          <label className="block text-sm font-medium text-foreground mb-2">
                            Department
                          </label>

                          <select
                            value={profile.department}
                            onChange={(e) =>
                              updateState(
                                setProfile,
                                "department",
                                e.target.value
                              )
                            }
                            className="w-full border border-border bg-input text-foreground rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary/20"
                          >
                            <option value="">Select Department</option>

                            {departments.map((department) => (
                              <option
                                key={department}
                                value={department}
                              >
                                {department}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}

              {/* GENERAL */}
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
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Language
                        </label>

                        <select
                          value={general.language}
                          onChange={(e) =>
                            updateState(setGeneral, "language", e.target.value)
                          }
                          className="w-full border border-border bg-input text-foreground rounded-xl px-4 py-3 outline-none"
                        >
                          <option>English</option>
                          <option>Hindi</option>
                          <option>Marathi</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Time Zone
                        </label>

                        <select
                          value={general.timezone}
                          onChange={(e) =>
                            updateState(setGeneral, "timezone", e.target.value)
                          }
                          className="w-full border border-border bg-input text-foreground rounded-xl px-4 py-3 outline-none"
                        >
                          <option value="Asia/Kolkata">India (IST)</option>
                          <option value="UTC">UTC</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* NOTIFICATIONS */}
              {activeTab === "Notifications" && (
                <>
                  <SectionHeading
                    title="Notification Preferences"
                    description="Choose which updates and alerts you want to receive."
                  />

                  <h3 className="font-semibold text-primary mb-2">
                    Complaint Notifications
                  </h3>

                  <Toggle
                    title="New Complaint"
                    description="Receive an alert whenever a citizen registers a complaint."
                    checked={notifications.newComplaint}
                    onChange={(v) =>
                      updateState(setNotifications, "newComplaint", v)
                    }
                  />

                  <Toggle
                    title="Emergency Alerts"
                    description="Get notified about critical outages and emergency reports."
                    checked={notifications.emergencyAlert}
                    onChange={(v) =>
                      updateState(setNotifications, "emergencyAlert", v)
                    }
                  />

                  <Toggle
                    title="Complaint Resolved"
                    description="Receive updates when complaints are successfully resolved."
                    checked={notifications.complaintResolved}
                    onChange={(v) =>
                      updateState(setNotifications, "complaintResolved", v)
                    }
                  />

                  <Toggle
                    title="Staff Updates"
                    description="Get notifications about staff activities and assignments."
                    checked={notifications.staffUpdates}
                    onChange={(v) =>
                      updateState(setNotifications, "staffUpdates", v)
                    }
                  />

                  <Toggle
                    title="Daily Reports"
                    description="Receive a daily summary of complaint statistics."
                    checked={notifications.dailyReport}
                    onChange={(v) =>
                      updateState(setNotifications, "dailyReport", v)
                    }
                  />

                  <h3 className="font-semibold text-primary mt-7 mb-2">
                    Notification Channels
                  </h3>

                  <Toggle
                    title="Email Notifications"
                    description="Receive important updates through email."
                    checked={notifications.emailNotifications}
                    onChange={(v) =>
                      updateState(setNotifications, "emailNotifications", v)
                    }
                  />

                  <Toggle
                    title="In-app Notifications"
                    description="Show alerts inside the VidyutSeva dashboard."
                    checked={notifications.systemNotifications}
                    onChange={(v) =>
                      updateState(setNotifications, "systemNotifications", v)
                    }
                  />
                </>
              )}

              {/* COMPLAINTS */}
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
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Escalation Time (Hours)
                      </label>

                      <input
                        type="number"
                        min="1"
                        value={complaintSettings.escalationHours}
                        onChange={(e) =>
                          updateState(
                            setComplaintSettings,
                            "escalationHours",
                            e.target.value
                          )
                        }
                        className="w-full border border-border bg-input text-foreground rounded-xl px-4 py-3 outline-none"
                      />

                      <p className="text-xs text-muted-foreground mt-2">
                        Escalate unresolved complaints after this duration.
                      </p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Maximum Pending Complaints
                      </label>

                      <input
                        type="number"
                        min="1"
                        value={complaintSettings.maxPendingComplaints}
                        onChange={(e) =>
                          updateState(
                            setComplaintSettings,
                            "maxPendingComplaints",
                            e.target.value
                          )
                        }
                        className="w-full border border-border bg-input text-foreground rounded-xl px-4 py-3 outline-none"
                      />

                      <p className="text-xs text-muted-foreground mt-2">
                        Workload threshold per staff member.
                      </p>
                    </div>
                  </div>
                </>
              )}

              {/* SECURITY */}
              {activeTab === "Security" && (
                <>
                  <SectionHeading
                    title="Security Settings"
                    description="Protect your administrator account and manage access."
                  />

                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-6 flex gap-3">
                    <AlertTriangle
                      className="text-yellow-600 shrink-0"
                      size={20}
                    />

                    <p className="text-sm text-foreground">
                      Never share your administrator password with anyone.
                    </p>
                  </div>

                  <h3 className="font-semibold text-primary mb-4">
                    Change Password
                  </h3>

                  <div className="space-y-4">
                    {[
                      {
                        label: "Current Password",
                        field: "currentPassword",
                      },
                      {
                        label: "New Password",
                        field: "newPassword",
                      },
                      {
                        label: "Confirm New Password",
                        field: "confirmPassword",
                      },
                    ].map((item) => (
                      <div key={item.field}>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          {item.label}
                        </label>

                        <div className="relative">
                          <input
                            type={showPassword ? "text" : "password"}
                            value={security[item.field]}
                            onChange={(e) =>
                              updateState(
                                setSecurity,
                                item.field,
                                e.target.value
                              )
                            }
                            placeholder={`Enter ${item.label.toLowerCase()}`}
                            className="w-full border border-border bg-input text-foreground rounded-xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-primary/20"
                          />

                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                          >
                            {showPassword ? (
                              <EyeOff size={19} />
                            ) : (
                              <Eye size={19} />
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* FOOTER ACTIONS */}
              <div className="flex flex-col sm:flex-row justify-between gap-3 mt-9 pt-6 border-t border-border">
                <button
                  onClick={handleReset}
                  disabled={isDisabled}
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-border text-foreground hover:bg-secondary disabled:opacity-50"
                >
                  <RotateCcw size={17} />
                  Reset Changes
                </button>

                <button
                  onClick={handleSave}
                  disabled={isDisabled}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground font-medium transition disabled:opacity-50"
                >
                  {isSaving ? (
                    <>
                      <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : saved ? (
                    <>
                      <CheckCircle2 size={18} />
                      Saved Successfully
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      Save Changes
                    </>
                  )}
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminSettings;