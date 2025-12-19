"use client";

import { useState } from "react";
import {
  Save,
  Globe,
  Mail,
  Bell,
  Shield,
  Palette,
  Database,
  Key,
  AlertTriangle,
  Check,
  Upload,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Settings sections
type SettingsSection = "general" | "branding" | "email" | "notifications" | "security" | "advanced";

interface GeneralSettings {
  siteName: string;
  siteDescription: string;
  siteUrl: string;
  supportEmail: string;
  defaultLanguage: string;
  timezone: string;
  maintenanceMode: boolean;
}

interface BrandingSettings {
  primaryColor: string;
  secondaryColor: string;
  logoUrl: string;
  faviconUrl: string;
  darkMode: boolean;
}

interface EmailSettings {
  smtpHost: string;
  smtpPort: number;
  smtpUser: string;
  smtpPassword: string;
  senderName: string;
  senderEmail: string;
}

interface NotificationSettings {
  emailNotifications: boolean;
  newUserNotifications: boolean;
  newContentNotifications: boolean;
  systemAlerts: boolean;
  weeklyReports: boolean;
}

interface SecuritySettings {
  twoFactorAuth: boolean;
  sessionTimeout: number;
  maxLoginAttempts: number;
  passwordMinLength: number;
  requireSpecialChars: boolean;
}

export default function Settings() {
  const [activeSection, setActiveSection] = useState<SettingsSection>("general");
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const [generalSettings, setGeneralSettings] = useState<GeneralSettings>({
    siteName: "AniStream",
    siteDescription: "Premium anime streaming platform",
    siteUrl: "https://anistream.example.com",
    supportEmail: "support@anistream.com",
    defaultLanguage: "en",
    timezone: "UTC",
    maintenanceMode: false,
  });

  const [brandingSettings, setBrandingSettings] = useState<BrandingSettings>({
    primaryColor: "#8B5CF6",
    secondaryColor: "#EC4899",
    logoUrl: "",
    faviconUrl: "",
    darkMode: true,
  });

  const [emailSettings, setEmailSettings] = useState<EmailSettings>({
    smtpHost: "smtp.example.com",
    smtpPort: 587,
    smtpUser: "noreply@anistream.com",
    smtpPassword: "••••••••••••",
    senderName: "AniStream",
    senderEmail: "noreply@anistream.com",
  });

  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    emailNotifications: true,
    newUserNotifications: true,
    newContentNotifications: false,
    systemAlerts: true,
    weeklyReports: true,
  });

  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>({
    twoFactorAuth: false,
    sessionTimeout: 60,
    maxLoginAttempts: 5,
    passwordMinLength: 8,
    requireSpecialChars: true,
  });

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const sections = [
    { id: "general" as const, label: "General", icon: Globe },
    { id: "branding" as const, label: "Branding", icon: Palette },
    { id: "email" as const, label: "Email", icon: Mail },
    { id: "notifications" as const, label: "Notifications", icon: Bell },
    { id: "security" as const, label: "Security", icon: Shield },
    { id: "advanced" as const, label: "Advanced", icon: Database },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-zinc-400 mt-1">
            Configure your platform settings and preferences
          </p>
        </div>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg transition-colors",
            saveSuccess
              ? "bg-green-600 text-white"
              : "bg-purple-600 hover:bg-purple-700 text-white",
            isSaving && "opacity-50 cursor-not-allowed"
          )}
        >
          {isSaving ? (
            <RefreshCw className="w-5 h-5 animate-spin" />
          ) : saveSuccess ? (
            <Check className="w-5 h-5" />
          ) : (
            <Save className="w-5 h-5" />
          )}
          {isSaving ? "Saving..." : saveSuccess ? "Saved!" : "Save Changes"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <nav className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-left transition-colors",
                  activeSection === section.id
                    ? "bg-purple-600/10 text-purple-400 border-l-2 border-purple-500"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                )}
              >
                <section.icon className="w-5 h-5" />
                {section.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3 bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          {/* General Settings */}
          {activeSection === "general" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-white">General Settings</h2>
              <div className="grid gap-6">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Site Name
                  </label>
                  <input
                    type="text"
                    value={generalSettings.siteName}
                    onChange={(e) =>
                      setGeneralSettings({ ...generalSettings, siteName: e.target.value })
                    }
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Site Description
                  </label>
                  <textarea
                    value={generalSettings.siteDescription}
                    onChange={(e) =>
                      setGeneralSettings({ ...generalSettings, siteDescription: e.target.value })
                    }
                    rows={3}
                    className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500 resize-none"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Site URL
                    </label>
                    <input
                      type="url"
                      value={generalSettings.siteUrl}
                      onChange={(e) =>
                        setGeneralSettings({ ...generalSettings, siteUrl: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Support Email
                    </label>
                    <input
                      type="email"
                      value={generalSettings.supportEmail}
                      onChange={(e) =>
                        setGeneralSettings({ ...generalSettings, supportEmail: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Default Language
                    </label>
                    <select
                      value={generalSettings.defaultLanguage}
                      onChange={(e) =>
                        setGeneralSettings({ ...generalSettings, defaultLanguage: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="en">English</option>
                      <option value="ja">Japanese</option>
                      <option value="id">Indonesian</option>
                      <option value="es">Spanish</option>
                      <option value="pt">Portuguese</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Timezone
                    </label>
                    <select
                      value={generalSettings.timezone}
                      onChange={(e) =>
                        setGeneralSettings({ ...generalSettings, timezone: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    >
                      <option value="UTC">UTC</option>
                      <option value="Asia/Tokyo">Asia/Tokyo (JST)</option>
                      <option value="Asia/Jakarta">Asia/Jakarta (WIB)</option>
                      <option value="America/New_York">America/New_York (EST)</option>
                      <option value="Europe/London">Europe/London (GMT)</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-yellow-500" />
                    <div>
                      <p className="text-white font-medium">Maintenance Mode</p>
                      <p className="text-zinc-400 text-sm">
                        When enabled, only admins can access the site
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      setGeneralSettings({
                        ...generalSettings,
                        maintenanceMode: !generalSettings.maintenanceMode,
                      })
                    }
                    className={cn(
                      "relative w-12 h-6 rounded-full transition-colors",
                      generalSettings.maintenanceMode ? "bg-yellow-500" : "bg-zinc-700"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                        generalSettings.maintenanceMode ? "left-7" : "left-1"
                      )}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Branding Settings */}
          {activeSection === "branding" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-white">Branding Settings</h2>
              <div className="grid gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Primary Color
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={brandingSettings.primaryColor}
                        onChange={(e) =>
                          setBrandingSettings({ ...brandingSettings, primaryColor: e.target.value })
                        }
                        className="w-12 h-10 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={brandingSettings.primaryColor}
                        onChange={(e) =>
                          setBrandingSettings({ ...brandingSettings, primaryColor: e.target.value })
                        }
                        className="flex-1 px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white font-mono focus:outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Secondary Color
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="color"
                        value={brandingSettings.secondaryColor}
                        onChange={(e) =>
                          setBrandingSettings({
                            ...brandingSettings,
                            secondaryColor: e.target.value,
                          })
                        }
                        className="w-12 h-10 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={brandingSettings.secondaryColor}
                        onChange={(e) =>
                          setBrandingSettings({
                            ...brandingSettings,
                            secondaryColor: e.target.value,
                          })
                        }
                        className="flex-1 px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white font-mono focus:outline-none focus:border-purple-500"
                      />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Logo URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={brandingSettings.logoUrl}
                      onChange={(e) =>
                        setBrandingSettings({ ...brandingSettings, logoUrl: e.target.value })
                      }
                      placeholder="https://example.com/logo.png"
                      className="flex-1 px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500"
                    />
                    <button className="px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-400 hover:bg-zinc-700">
                      <Upload className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Favicon URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={brandingSettings.faviconUrl}
                      onChange={(e) =>
                        setBrandingSettings({ ...brandingSettings, faviconUrl: e.target.value })
                      }
                      placeholder="https://example.com/favicon.ico"
                      className="flex-1 px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500"
                    />
                    <button className="px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-400 hover:bg-zinc-700">
                      <Upload className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-lg">
                  <div>
                    <p className="text-white font-medium">Dark Mode Default</p>
                    <p className="text-zinc-400 text-sm">
                      Set dark mode as the default theme for users
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setBrandingSettings({ ...brandingSettings, darkMode: !brandingSettings.darkMode })
                    }
                    className={cn(
                      "relative w-12 h-6 rounded-full transition-colors",
                      brandingSettings.darkMode ? "bg-purple-500" : "bg-zinc-700"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                        brandingSettings.darkMode ? "left-7" : "left-1"
                      )}
                    />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Email Settings */}
          {activeSection === "email" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-white">Email Settings</h2>
              <div className="grid gap-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      SMTP Host
                    </label>
                    <input
                      type="text"
                      value={emailSettings.smtpHost}
                      onChange={(e) =>
                        setEmailSettings({ ...emailSettings, smtpHost: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      SMTP Port
                    </label>
                    <input
                      type="number"
                      value={emailSettings.smtpPort}
                      onChange={(e) =>
                        setEmailSettings({ ...emailSettings, smtpPort: parseInt(e.target.value) })
                      }
                      className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      SMTP Username
                    </label>
                    <input
                      type="text"
                      value={emailSettings.smtpUser}
                      onChange={(e) =>
                        setEmailSettings({ ...emailSettings, smtpUser: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      SMTP Password
                    </label>
                    <input
                      type="password"
                      value={emailSettings.smtpPassword}
                      onChange={(e) =>
                        setEmailSettings({ ...emailSettings, smtpPassword: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Sender Name
                    </label>
                    <input
                      type="text"
                      value={emailSettings.senderName}
                      onChange={(e) =>
                        setEmailSettings({ ...emailSettings, senderName: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Sender Email
                    </label>
                    <input
                      type="email"
                      value={emailSettings.senderEmail}
                      onChange={(e) =>
                        setEmailSettings({ ...emailSettings, senderEmail: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>
                <button className="w-fit px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors">
                  Send Test Email
                </button>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeSection === "notifications" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-white">Notification Settings</h2>
              <div className="space-y-4">
                {[
                  {
                    key: "emailNotifications",
                    label: "Email Notifications",
                    description: "Receive notifications via email",
                  },
                  {
                    key: "newUserNotifications",
                    label: "New User Notifications",
                    description: "Get notified when a new user registers",
                  },
                  {
                    key: "newContentNotifications",
                    label: "New Content Notifications",
                    description: "Get notified when new content is added",
                  },
                  {
                    key: "systemAlerts",
                    label: "System Alerts",
                    description: "Receive important system alerts",
                  },
                  {
                    key: "weeklyReports",
                    label: "Weekly Reports",
                    description: "Receive weekly analytics reports",
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-lg"
                  >
                    <div>
                      <p className="text-white font-medium">{item.label}</p>
                      <p className="text-zinc-400 text-sm">{item.description}</p>
                    </div>
                    <button
                      onClick={() =>
                        setNotificationSettings({
                          ...notificationSettings,
                          [item.key]:
                            !notificationSettings[item.key as keyof NotificationSettings],
                        })
                      }
                      className={cn(
                        "relative w-12 h-6 rounded-full transition-colors",
                        notificationSettings[item.key as keyof NotificationSettings]
                          ? "bg-purple-500"
                          : "bg-zinc-700"
                      )}
                    >
                      <span
                        className={cn(
                          "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                          notificationSettings[item.key as keyof NotificationSettings]
                            ? "left-7"
                            : "left-1"
                        )}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Security Settings */}
          {activeSection === "security" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-white">Security Settings</h2>
              <div className="grid gap-6">
                <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Key className="w-5 h-5 text-purple-400" />
                    <div>
                      <p className="text-white font-medium">Two-Factor Authentication</p>
                      <p className="text-zinc-400 text-sm">
                        Require 2FA for admin accounts
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() =>
                      setSecuritySettings({
                        ...securitySettings,
                        twoFactorAuth: !securitySettings.twoFactorAuth,
                      })
                    }
                    className={cn(
                      "relative w-12 h-6 rounded-full transition-colors",
                      securitySettings.twoFactorAuth ? "bg-purple-500" : "bg-zinc-700"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                        securitySettings.twoFactorAuth ? "left-7" : "left-1"
                      )}
                    />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Session Timeout (minutes)
                    </label>
                    <input
                      type="number"
                      value={securitySettings.sessionTimeout}
                      onChange={(e) =>
                        setSecuritySettings({
                          ...securitySettings,
                          sessionTimeout: parseInt(e.target.value),
                        })
                      }
                      className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Max Login Attempts
                    </label>
                    <input
                      type="number"
                      value={securitySettings.maxLoginAttempts}
                      onChange={(e) =>
                        setSecuritySettings({
                          ...securitySettings,
                          maxLoginAttempts: parseInt(e.target.value),
                        })
                      }
                      className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                      Minimum Password Length
                    </label>
                    <input
                      type="number"
                      value={securitySettings.passwordMinLength}
                      onChange={(e) =>
                        setSecuritySettings({
                          ...securitySettings,
                          passwordMinLength: parseInt(e.target.value),
                        })
                      }
                      className="w-full px-4 py-2.5 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                  <div className="flex items-center">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={securitySettings.requireSpecialChars}
                        onChange={(e) =>
                          setSecuritySettings({
                            ...securitySettings,
                            requireSpecialChars: e.target.checked,
                          })
                        }
                        className="w-5 h-5 bg-zinc-800 border border-zinc-700 rounded text-purple-500 focus:ring-purple-500"
                      />
                      <span className="text-zinc-300">Require special characters</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Advanced Settings */}
          {activeSection === "advanced" && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-white">Advanced Settings</h2>
              <div className="space-y-4">
                <div className="p-4 bg-zinc-800/50 rounded-lg">
                  <h3 className="text-white font-medium mb-2">Database</h3>
                  <p className="text-zinc-400 text-sm mb-4">
                    Manage database operations and backups
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 text-white text-sm rounded-lg transition-colors">
                      Export Database
                    </button>
                    <button className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 text-white text-sm rounded-lg transition-colors">
                      Import Database
                    </button>
                    <button className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 text-white text-sm rounded-lg transition-colors">
                      Clear Cache
                    </button>
                  </div>
                </div>
                <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <h3 className="text-red-400 font-medium mb-2">Danger Zone</h3>
                  <p className="text-zinc-400 text-sm mb-4">
                    These actions are irreversible. Please proceed with caution.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm rounded-lg transition-colors">
                      Reset All Settings
                    </button>
                    <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm rounded-lg transition-colors">
                      Delete All Data
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
