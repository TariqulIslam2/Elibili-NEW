'use client';

import { useState, useEffect } from 'react';
import Toast from '@/app/Components/Admin/Toast';
import LoadingSpinner from '@/app/Components/Admin/LoadingSpinner';
import ConfirmationModal from '@/app/Components/Admin/ConfirmationModal';

export default function RolesPage() {
  const [roles, setRoles] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingRole, setEditingRole] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [selectedRoleId, setSelectedRoleId] = useState('');
  const [assigning, setAssigning] = useState(false);
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' });

  const allPermissions = ['dashboard', 'blog', 'services', 'teams', 'subscribers', 'users', 'roles'];

  useEffect(() => {
    fetchRoles();
    fetchUsers();
  }, []);

  const fetchRoles = async () => {
    try {
      const response = await fetch('/api/admin/roles');
      if (response.ok) {
        const data = await response.json();
        setRoles(data);
      } else {
        showToast('Failed to fetch roles', 'error');
      }
    } catch (error) {
      showToast('Error loading roles', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/admin/users');
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    } catch (error) {
      // Silently fail - users are optional for this page
    }
  };

  const handlePermissionToggle = async (roleId, permission) => {
    const role = roles.find(r => r.id === roleId);
    if (!role) return;

    const newPermissions = role.permissions.includes(permission)
      ? role.permissions.filter(p => p !== permission)
      : [...role.permissions, permission];

    try {
      const response = await fetch('/api/admin/roles', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roleId, permissions: newPermissions })
      });

      if (response.ok) {
        setRoles(roles.map(r => r.id === roleId ? { ...r, permissions: newPermissions } : r));
        showToast('Permissions updated successfully', 'success');
      } else {
        showToast('Failed to update permissions', 'error');
      }
    } catch (error) {
      showToast('Error updating permissions', 'error');
    }
  };

  const handleAssignRole = async () => {
    if (!selectedUserId || !selectedRoleId) {
      showToast('Please select both user and role', 'error');
      return;
    }

    try {
      setAssigning(true);
      const response = await fetch('/api/admin/roles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: selectedUserId, roleId: selectedRoleId })
      });

      if (response.ok) {
        showToast('Role assigned successfully', 'success');
        setSelectedUserId('');
        setSelectedRoleId('');
        fetchUsers();
      } else {
        showToast('Failed to assign role', 'error');
      }
    } catch (error) {
      showToast('Error assigning role', 'error');
    } finally {
      setAssigning(false);
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ isVisible: true, message, type });
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <LoadingSpinner size={40} />
      </div>
    );
  }

  return (
    <div className="roles-admin-page">
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{
          color: 'var(--admin-text, #fff)',
          fontFamily: 'var(--heading-font)',
          fontSize: '32px',
          fontWeight: '600',
          marginBottom: '10px'
        }}>
          Roles and Permissions
        </h1>
        <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '16px' }}>
          Manage user roles and their permissions
        </p>
      </div>

      <div className="row">
        {roles.map((role) => (
          <div key={role.id} className="col-lg-4 col-md-6 mb-4">
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
              borderRadius: '10px',
              padding: '25px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
                <div>
                  <h3 style={{
                    color: 'var(--admin-text, #fff)',
                    fontSize: '20px',
                    fontWeight: '600',
                    marginBottom: '5px',
                    fontFamily: 'var(--heading-font)'
                  }}>
                    {role.name}
                  </h3>
                  <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '14px' }}>
                    {role.description}
                  </p>
                </div>
                <button
                  onClick={() => setEditingRole(editingRole === role.id ? null : role.id)}
                  style={{
                    background: 'rgba(255, 222, 93, 0.1)',
                    color: '#ffde5d',
                    border: '1px solid rgba(255, 222, 93, 0.3)',
                    padding: '6px 12px',
                    borderRadius: '5px',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  {editingRole === role.id ? 'Cancel' : 'Edit'}
                </button>
              </div>

              <div style={{ marginTop: '20px' }}>
                <h4 style={{
                  color: 'var(--admin-text, #fff)',
                  fontSize: '14px',
                  fontWeight: '600',
                  marginBottom: '12px',
                  fontFamily: 'var(--heading-font)'
                }}>
                  Permissions:
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {allPermissions.map((permission) => (
                    <button
                      key={permission}
                      onClick={() => editingRole === role.id && handlePermissionToggle(role.id, permission)}
                      disabled={editingRole !== role.id}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '500',
                        background: role.permissions.includes(permission)
                          ? 'rgba(190, 247, 65, 0.2)'
                          : 'rgba(123, 123, 123, 0.2)',
                        color: role.permissions.includes(permission) ? '#bef741' : 'var(--admin-text-secondary, #7b7b7b)',
                        border: role.permissions.includes(permission)
                          ? '1px solid rgba(190, 247, 65, 0.3)'
                          : '1px solid rgba(123, 123, 123, 0.3)',
                        cursor: editingRole === role.id ? 'pointer' : 'default',
                        transition: 'all 0.3s'
                      }}
                      onMouseEnter={(e) => {
                        if (editingRole === role.id) {
                          e.target.style.opacity = '0.8';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (editingRole === role.id) {
                          e.target.style.opacity = '1';
                        }
                      }}
                    >
                      {permission}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
        borderRadius: '10px',
        padding: '25px',
        marginTop: '30px'
      }}>
        <h3 style={{
          color: 'var(--admin-text, #fff)',
          fontSize: '20px',
          fontWeight: '600',
          marginBottom: '15px',
          fontFamily: 'var(--heading-font)'
        }}>
          Assign Role to User
        </h3>
        <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '14px', marginBottom: '20px' }}>
          Select a user and assign them a role with specific permissions.
        </p>
        <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={{ display: 'block', color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '14px', marginBottom: '8px' }}>
              Select User
            </label>
            <select
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
                borderRadius: '5px',
                padding: '10px 15px',
                color: 'var(--admin-text, #fff)',
                fontSize: '14px',
                width: '100%'
              }}
            >
              <option value="">Select User</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>{user.name} ({user.email})</option>
              ))}
            </select>
          </div>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={{ display: 'block', color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '14px', marginBottom: '8px' }}>
              Select Role
            </label>
            <select
              value={selectedRoleId}
              onChange={(e) => setSelectedRoleId(e.target.value)}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
                borderRadius: '5px',
                padding: '10px 15px',
                color: 'var(--admin-text, #fff)',
                fontSize: '14px',
                width: '100%'
              }}
            >
              <option value="">Select Role</option>
              {roles.map((role) => (
                <option key={role.id} value={role.id}>{role.name}</option>
              ))}
            </select>
          </div>
          <button
            onClick={handleAssignRole}
            disabled={assigning || !selectedUserId || !selectedRoleId}
            style={{
              background: (assigning || !selectedUserId || !selectedRoleId) 
                ? 'rgba(255, 255, 255, 0.1)' 
                : 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)',
              color: (assigning || !selectedUserId || !selectedRoleId) 
                ? 'var(--admin-text-secondary, #7b7b7b)' 
                : '#101210',
              padding: '10px 24px',
              borderRadius: '5px',
              border: 'none',
              fontWeight: '600',
              fontSize: '14px',
              cursor: (assigning || !selectedUserId || !selectedRoleId) ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              height: 'fit-content'
            }}
          >
            {assigning ? (
              <>
                <LoadingSpinner size={16} color="#7b7b7b" />
                Assigning...
              </>
            ) : (
              'Assign Role'
            )}
          </button>
        </div>
      </div>

      <Toast
        isVisible={toast.isVisible}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />
    </div>
  );
}
