import { auth, currentUser } from "@clerk/nextjs/server";

export default async function DashboardPage() {
  const { userId } = await auth();
  const user = await currentUser();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your account, security, and preferences</p>
        </div>

        {/* Profile Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Profile Information</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <div className="flex items-center justify-between">
                  <p className="text-gray-900 font-medium">{user?.firstName} {user?.lastName}</p>
                  <button className="px-3 py-1 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                    Edit
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-900">{user?.primaryEmailAddress?.emailAddress}</p>
                    <span className={`text-xs mt-1 inline-block px-2 py-1 rounded ${user?.primaryEmailAddress?.verification?.status === "verified" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                      {user?.primaryEmailAddress?.verification?.status === "verified" ? "✓ Verified" : "Pending Verification"}
                    </span>
                  </div>
                  <button className="px-3 py-1 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition">
                    Change
                  </button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">User ID</label>
                <p className="font-mono text-sm text-gray-900 bg-gray-100 px-4 py-2 rounded-lg">{userId}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Account Created</label>
                <p className="text-gray-900">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : "N/A"}</p>
              </div>
            </div>
          </div>

          {/* Status Card */}
          <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Account Status</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-700 text-sm">Authenticated</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700 text-sm">Session Active</span>
              </div>
              <div className="pt-4 border-t">
                <p className="text-xs text-gray-600 mb-3">Account Plan</p>
                <p className="text-gray-900 font-semibold">Free Tier</p>
              </div>
            </div>
          </div>
        </div>

        {/* Security Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Security Settings</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                  <p className="text-xs text-gray-600 mt-1">Add an extra layer of security</p>
                </div>
                <button className="px-3 py-1 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-white transition">
                  {user?.totpEnabled ? "Disable" : "Enable"}
                </button>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Password</p>
                  <p className="text-xs text-gray-600 mt-1">Change your password regularly</p>
                </div>
                <button className="px-3 py-1 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-white transition">
                  Change
                </button>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Backup Codes</p>
                  <p className="text-xs text-gray-600 mt-1">Recovery codes for account access</p>
                </div>
                <button className="px-3 py-1 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-white transition">
                  View
                </button>
              </div>
            </div>
          </div>

          {/* Active Sessions */}
          <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Active Sessions</h2>
            <div className="space-y-3">
              <div className="p-4 bg-gray-50 rounded-lg flex justify-between items-center">
                <div>
                  <p className="font-medium text-gray-900">This Browser</p>
                  <p className="text-xs text-gray-600 mt-1">Current session</p>
                </div>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded font-medium">Active</span>
              </div>
              <p className="text-xs text-gray-600 mt-4">Sign out from all other sessions to protect your account.</p>
              <button className="w-full mt-4 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm">
                Sign Out All Other Sessions
              </button>
            </div>
          </div>
        </div>

        {/* Connected Accounts */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Connected Accounts</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {["Google", "GitHub", "Microsoft"].map((provider) => (
              <div key={provider} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <span className="font-medium text-gray-900">{provider}</span>
                <button className="px-3 py-1 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition">
                  Connect
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* API Keys */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">API Keys</h2>
            <div className="space-y-3">
              <p className="text-sm text-gray-600 mb-4">Generate API keys for developer access</p>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-600 mb-2">No API keys generated</p>
              </div>
              <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium text-sm">
                Generate New Key
              </button>
            </div>
          </div>

          {/* Login History */}
          <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Recent Login Activity</h2>
            <div className="space-y-3">
              <div className="text-sm border-b pb-3">
                <p className="font-medium text-gray-900">Signed in from this browser</p>
                <p className="text-gray-600 text-xs mt-1">Today</p>
              </div>
              <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm">
                View Full History
              </button>
            </div>
          </div>
        </div>

        {/* Data & Account Management */}
        <div className="bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Account Management</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-left">
              <p className="font-medium text-gray-900">Export Data</p>
              <p className="text-xs text-gray-600 mt-1">Download all your account data</p>
            </button>
            <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition text-left">
              <p className="font-medium text-gray-900">Privacy Settings</p>
              <p className="text-xs text-gray-600 mt-1">Manage privacy preferences</p>
            </button>
            <button className="p-4 border border-red-200 bg-red-50 rounded-lg hover:bg-red-100 transition text-left">
              <p className="font-medium text-red-900">Delete Account</p>
              <p className="text-xs text-red-700 mt-1">Permanently delete your account</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}