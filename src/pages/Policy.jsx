import { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Shield,
  Users,
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Settings,
  UserPlus
} from 'lucide-react';

const ROLES = [
  { id: 'admin', name: 'Admin', description: 'Full access to all features and settings', color: 'bg-red-100 text-red-700' },
  { id: 'operator', name: 'Operator', description: 'Can execute transactions and manage wallets', color: 'bg-blue-100 text-blue-700' },
  { id: 'viewer', name: 'Viewer', description: 'Read-only access to view wallets and transactions', color: 'bg-gray-100 text-gray-700' },
];

const PERMISSIONS = [
  { id: 'create_wallet', name: 'Create Wallets', category: 'Wallets' },
  { id: 'view_wallet', name: 'View Wallets', category: 'Wallets' },
  { id: 'mint_burn', name: 'Mint/Burn USDC', category: 'Operations' },
  { id: 'send_payment', name: 'Send Payments', category: 'Operations' },
  { id: 'swap', name: 'Swap Stablecoins', category: 'Operations' },
  { id: 'manage_users', name: 'Manage Users', category: 'Admin' },
  { id: 'manage_policy', name: 'Manage Policies', category: 'Admin' },
];

const rolePermissions = {
  admin: ['create_wallet', 'view_wallet', 'mint_burn', 'send_payment', 'swap', 'manage_users', 'manage_policy'],
  operator: ['create_wallet', 'view_wallet', 'mint_burn', 'send_payment', 'swap'],
  viewer: ['view_wallet'],
};

function AddUserModal({ isOpen, onClose, onAdd }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('viewer');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ name, email, role });
    setName('');
    setEmail('');
    setRole('viewer');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Add Team Member</h2>
          <p className="text-sm text-gray-500 mt-1">Invite a new user to your organization</p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Full name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="email@company.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
            <div className="space-y-2">
              {ROLES.map((r) => (
                <label
                  key={r.id}
                  className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-colors ${
                    role === r.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="role"
                    value={r.id}
                    checked={role === r.id}
                    onChange={() => setRole(r.id)}
                    className="sr-only"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{r.name}</p>
                    <p className="text-sm text-gray-500">{r.description}</p>
                  </div>
                  {role === r.id && <Check className="w-5 h-5 text-blue-500" />}
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Add User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function PolicyCard({ policy, users, onToggle, onUpdateApprovers }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              policy.enabled ? 'bg-green-100' : 'bg-gray-100'
            }`}>
              <Shield className={`w-5 h-5 ${policy.enabled ? 'text-green-600' : 'text-gray-400'}`} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{policy.name}</h3>
              <p className="text-sm text-gray-500">{policy.description}</p>
            </div>
          </div>
          <button
            onClick={() => onToggle(policy.id)}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              policy.enabled ? 'bg-green-500' : 'bg-gray-300'
            }`}
          >
            <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
              policy.enabled ? 'left-6' : 'left-0.5'
            }`} />
          </button>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-4 h-4" />
              Hide details
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              View details
            </>
          )}
        </button>
      </div>

      {expanded && (
        <div className="border-t border-gray-200 bg-gray-50 p-5 space-y-4">
          {policy.threshold && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Threshold Amount
              </label>
              <div className="flex items-center gap-2">
                <span className="text-gray-500">$</span>
                <input
                  type="number"
                  value={policy.threshold}
                  readOnly
                  className="px-3 py-2 bg-white border border-gray-300 rounded-lg w-32"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Approvers ({policy.approvers.length})
            </label>
            <div className="space-y-2">
              {policy.approvers.map((approverId) => {
                const user = users.find(u => u.id === approverId);
                return user ? (
                  <div key={approverId} className="flex items-center justify-between p-2 bg-white rounded-lg border border-gray-200">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <span className="text-xs font-medium text-gray-600">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                    <Check className="w-4 h-4 text-green-500" />
                  </div>
                ) : null;
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Policy() {
  const { users, policies, addUser, updateUser, deleteUser, updatePolicy } = useApp();
  const [activeTab, setActiveTab] = useState('users');
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const handleTogglePolicy = (policyId) => {
    const policy = policies.find(p => p.id === policyId);
    if (policy) {
      updatePolicy(policyId, { enabled: !policy.enabled });
    }
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to remove this user?')) {
      deleteUser(userId);
    }
  };

  const handleRoleChange = (userId, newRole) => {
    updateUser(userId, { role: newRole });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Policy & Access Control</h1>
        <p className="text-gray-500">Manage user permissions and transaction policies</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex gap-8">
          <button
            onClick={() => setActiveTab('users')}
            className={`pb-4 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'users'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Team Members
            </div>
          </button>
          <button
            onClick={() => setActiveTab('policies')}
            className={`pb-4 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'policies'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Policies
            </div>
          </button>
          <button
            onClick={() => setActiveTab('permissions')}
            className={`pb-4 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'permissions'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Role Permissions
            </div>
          </button>
        </nav>
      </div>

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Team Members</h2>
              <p className="text-sm text-gray-500">{users.length} users in your organization</p>
            </div>
            <button
              onClick={() => setShowAddUserModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <UserPlus className="w-5 h-5" />
              Add User
            </button>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {users.map((user) => {
                  const role = ROLES.find(r => r.id === user.role);
                  return (
                    <tr key={user.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-gray-600">
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">{user.name}</p>
                            <p className="text-sm text-gray-500">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={user.role}
                          onChange={(e) => handleRoleChange(user.id, e.target.value)}
                          className={`px-2 py-1 text-xs font-medium rounded-full ${role?.color}`}
                        >
                          {ROLES.map((r) => (
                            <option key={r.id} value={r.id}>{r.name}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                          Active
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          disabled={user.role === 'admin' && users.filter(u => u.role === 'admin').length === 1}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Policies Tab */}
      {activeTab === 'policies' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Transaction Policies</h2>
            <p className="text-sm text-gray-500">Configure approval requirements for transactions</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {policies.map((policy) => (
              <PolicyCard
                key={policy.id}
                policy={policy}
                users={users}
                onToggle={handleTogglePolicy}
                onUpdateApprovers={(approvers) => updatePolicy(policy.id, { approvers })}
              />
            ))}
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-amber-800">Policy Changes</p>
              <p className="text-sm text-amber-700 mt-1">
                Changes to policies take effect immediately. Ensure you have appropriate approvers configured before enabling policies.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Permissions Tab */}
      {activeTab === 'permissions' && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Role Permissions</h2>
            <p className="text-sm text-gray-500">View permissions for each role</p>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Permission
                  </th>
                  {ROLES.map((role) => (
                    <th key={role.id} className="text-center px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {role.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {['Wallets', 'Operations', 'Admin'].map((category) => (
                  <>
                    <tr key={category} className="bg-gray-50">
                      <td colSpan={4} className="px-6 py-2 text-xs font-semibold text-gray-500 uppercase">
                        {category}
                      </td>
                    </tr>
                    {PERMISSIONS.filter(p => p.category === category).map((permission) => (
                      <tr key={permission.id}>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {permission.name}
                        </td>
                        {ROLES.map((role) => (
                          <td key={role.id} className="px-6 py-4 text-center">
                            {rolePermissions[role.id].includes(permission.id) ? (
                              <Check className="w-5 h-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="w-5 h-5 text-gray-300 mx-auto" />
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AddUserModal
        isOpen={showAddUserModal}
        onClose={() => setShowAddUserModal(false)}
        onAdd={addUser}
      />
    </div>
  );
}
