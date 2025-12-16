'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Toast from '@/app/Components/Admin/Toast';
import LoadingSpinner from '@/app/Components/Admin/LoadingSpinner';

export default function NewUserPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'editor', status: 'active' });
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !formData.role) {
      showToast('All fields are required', 'error');
      return;
    }
    try {
      setLoading(true);
      const response = await fetch('/api/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        showToast('User created successfully', 'success');
        setTimeout(() => router.push('/admin/users'), 1000);
      } else {
        const data = await response.json();
        showToast(data.error || 'Failed to create user', 'error');
      }
    } catch (error) {
      showToast('Error creating user', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ isVisible: true, message, type });
  };

  return (
    <div className="new-user-page">
      <div style={{ marginBottom: '30px' }}>
        <Link href="/admin/users" style={{ color: 'var(--admin-text-secondary, #7b7b7b)', textDecoration: 'none', fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
          <i className="bi bi-arrow-left"></i> Back to Users
        </Link>
        <h1 style={{ color: 'var(--admin-text, #fff)', fontFamily: 'var(--heading-font)', fontSize: '32px', fontWeight: '600' }}>Add New User</h1>
      </div>
      <form onSubmit={handleSubmit} style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '10px', padding: '30px' }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'var(--admin-text, #fff)', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Name *</label>
          <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required
            style={{ width: '100%', padding: '12px 15px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '5px', color: 'var(--admin-text, #fff)', fontSize: '14px' }} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'var(--admin-text, #fff)', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Email *</label>
          <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required
            style={{ width: '100%', padding: '12px 15px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '5px', color: 'var(--admin-text, #fff)', fontSize: '14px' }} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'var(--admin-text, #fff)', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Password *</label>
          <input type="password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required
            style={{ width: '100%', padding: '12px 15px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '5px', color: 'var(--admin-text, #fff)', fontSize: '14px' }} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'var(--admin-text, #fff)', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Role *</label>
          <select value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} required
            style={{ width: '100%', padding: '12px 15px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '5px', color: 'var(--admin-text, #fff)', fontSize: '14px' }}>
            <option value="admin">Admin</option>
            <option value="editor">Editor</option>
            <option value="viewer">Viewer</option>
          </select>
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'var(--admin-text, #fff)', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Status *</label>
          <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} required
            style={{ width: '100%', padding: '12px 15px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '5px', color: 'var(--admin-text, #fff)', fontSize: '14px' }}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" disabled={loading} style={{ background: loading ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)', color: loading ? 'var(--admin-text-secondary, #7b7b7b)' : '#101210', padding: '12px 24px', borderRadius: '5px', border: 'none', fontWeight: '600', fontSize: '14px', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {loading ? <><LoadingSpinner size={16} color="#7b7b7b" /> Creating...</> : 'Create User'}
          </button>
          <Link href="/admin/users" style={{ background: 'rgba(255, 255, 255, 0.05)', color: 'var(--admin-text, #fff)', padding: '12px 24px', borderRadius: '5px', textDecoration: 'none', fontSize: '14px', fontWeight: '600' }}>Cancel</Link>
        </div>
      </form>
      <Toast isVisible={toast.isVisible} message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, isVisible: false })} />
    </div>
  );
}

