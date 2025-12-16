'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import ConfirmationModal from '@/app/Components/Admin/ConfirmationModal';
import Toast from '@/app/Components/Admin/Toast';
import LoadingSpinner from '@/app/Components/Admin/LoadingSpinner';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, userId: null, userName: '' });
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/users');
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      } else {
        showToast('Failed to fetch users', 'error');
      }
    } catch (error) {
      showToast('Error loading users', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(`/api/admin/users/${deleteModal.userId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        showToast('User deleted successfully', 'success');
        fetchUsers();
        setDeleteModal({ isOpen: false, userId: null, userName: '' });
      } else {
        const data = await response.json();
        showToast(data.error || 'Failed to delete user', 'error');
      }
    } catch (error) {
      showToast('Error deleting user', 'error');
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
    <div className="users-admin-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{
            color: 'var(--admin-text, #fff)',
            fontFamily: 'var(--heading-font)',
            fontSize: '32px',
            fontWeight: '600',
            marginBottom: '10px'
          }}>
            Users Management
          </h1>
          <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '16px' }}>
            Manage system users and their access
          </p>
        </div>
        <Link
          href="/admin/users/new"
          style={{
            background: 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)',
            color: '#101210',
            padding: '12px 24px',
            borderRadius: '5px',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '14px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <i className="bi bi-plus-circle"></i>
          Add New User
        </Link>
      </div>

      <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
        borderRadius: '10px',
        overflow: 'hidden'
      }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'rgba(255, 255, 255, 0.02)' }}>
                <th style={{
                  padding: '15px 20px',
                  textAlign: 'left',
                  color: 'var(--admin-text-secondary, #7b7b7b)',
                  fontSize: '14px',
                  fontWeight: '600',
                  borderBottom: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))'
                }}>
                  ID
                </th>
                <th style={{
                  padding: '15px 20px',
                  textAlign: 'left',
                  color: 'var(--admin-text-secondary, #7b7b7b)',
                  fontSize: '14px',
                  fontWeight: '600',
                  borderBottom: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))'
                }}>
                  Name
                </th>
                <th style={{
                  padding: '15px 20px',
                  textAlign: 'left',
                  color: 'var(--admin-text-secondary, #7b7b7b)',
                  fontSize: '14px',
                  fontWeight: '600',
                  borderBottom: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))'
                }}>
                  Email
                </th>
                <th style={{
                  padding: '15px 20px',
                  textAlign: 'left',
                  color: 'var(--admin-text-secondary, #7b7b7b)',
                  fontSize: '14px',
                  fontWeight: '600',
                  borderBottom: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))'
                }}>
                  Role
                </th>
                <th style={{
                  padding: '15px 20px',
                  textAlign: 'left',
                  color: 'var(--admin-text-secondary, #7b7b7b)',
                  fontSize: '14px',
                  fontWeight: '600',
                  borderBottom: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))'
                }}>
                  Status
                </th>
                <th style={{
                  padding: '15px 20px',
                  textAlign: 'left',
                  color: 'var(--admin-text-secondary, #7b7b7b)',
                  fontSize: '14px',
                  fontWeight: '600',
                  borderBottom: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))'
                }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <td style={{ padding: '15px 20px', color: 'var(--admin-text, #fff)', fontSize: '14px' }}>
                    #{u.id}
                  </td>
                  <td style={{ padding: '15px 20px', color: 'var(--admin-text, #fff)', fontSize: '14px' }}>
                    {u.name}
                  </td>
                  <td style={{ padding: '15px 20px', color: 'var(--admin-text, #fff)', fontSize: '14px' }}>
                    {u.email}
                  </td>
                  <td style={{ padding: '15px 20px' }}>
                    <span style={{
                      padding: '5px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600',
                      background: u.role === 'admin' 
                        ? 'rgba(255, 239, 106, 0.2)' 
                        : 'rgba(123, 236, 254, 0.2)',
                      color: u.role === 'admin' ? '#ffef6a' : '#7becfe'
                    }}>
                      {u.role}
                    </span>
                  </td>
                  <td style={{ padding: '15px 20px' }}>
                    <span style={{
                      padding: '5px 12px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600',
                      background: u.status === 'active' 
                        ? 'rgba(190, 247, 65, 0.2)' 
                        : 'rgba(255, 107, 107, 0.2)',
                      color: u.status === 'active' ? '#bef741' : '#ff6b6b'
                    }}>
                      {u.status}
                    </span>
                  </td>
                  <td style={{ padding: '15px 20px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link
                        href={`/admin/users/${u.id}/edit`}
                        style={{
                          background: 'rgba(255, 222, 93, 0.1)',
                          color: '#ffde5d',
                          border: '1px solid rgba(255, 222, 93, 0.3)',
                          padding: '6px 12px',
                          borderRadius: '5px',
                          textDecoration: 'none',
                          fontSize: '12px'
                        }}
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => setDeleteModal({ isOpen: true, userId: u.id, userName: u.name })}
                        style={{
                          background: 'rgba(255, 107, 107, 0.1)',
                          color: '#ff6b6b',
                          border: '1px solid rgba(255, 107, 107, 0.3)',
                          padding: '6px 12px',
                          borderRadius: '5px',
                          fontSize: '12px',
                          cursor: 'pointer'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, userId: null, userName: '' })}
        onConfirm={handleDelete}
        title="Delete User"
        message={`Are you sure you want to delete "${deleteModal.userName}"? This action cannot be undone.`}
        confirmText="Delete"
      />

      <Toast
        isVisible={toast.isVisible}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />
    </div>
  );
}
