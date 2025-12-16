'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Toast from '@/app/Components/Admin/Toast';
import LoadingSpinner from '@/app/Components/Admin/LoadingSpinner';

export default function NewServicePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    desc: '',
    icon: '/assets/images/resource/icon1.png'
  });
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.desc) {
      showToast('Title and description are required', 'error');
      return;
    }

    try {
      setLoading(true);
      const response = await fetch('/api/admin/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        showToast('Service created successfully', 'success');
        setTimeout(() => router.push('/admin/services'), 1000);
      } else {
        showToast('Failed to create service', 'error');
      }
    } catch (error) {
      showToast('Error creating service', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ isVisible: true, message, type });
  };

  return (
    <div className="new-service-page">
      <div style={{ marginBottom: '30px' }}>
        <Link href="/admin/services" style={{ color: 'var(--admin-text-secondary, #7b7b7b)', textDecoration: 'none', fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
          <i className="bi bi-arrow-left"></i> Back to Services
        </Link>
        <h1 style={{ color: 'var(--admin-text, #fff)', fontFamily: 'var(--heading-font)', fontSize: '32px', fontWeight: '600' }}>
          Add New Service
        </h1>
      </div>

      <form onSubmit={handleSubmit} style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '10px', padding: '30px' }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'var(--admin-text, #fff)', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Title *</label>
          <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required
            style={{ width: '100%', padding: '12px 15px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '5px', color: 'var(--admin-text, #fff)', fontSize: '14px' }} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'var(--admin-text, #fff)', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Description *</label>
          <textarea value={formData.desc} onChange={(e) => setFormData({ ...formData, desc: e.target.value })} required rows="3"
            style={{ width: '100%', padding: '12px 15px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '5px', color: 'var(--admin-text, #fff)', fontSize: '14px', resize: 'vertical' }} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'var(--admin-text, #fff)', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Icon URL</label>
          <input type="text" value={formData.icon} onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
            style={{ width: '100%', padding: '12px 15px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '5px', color: 'var(--admin-text, #fff)', fontSize: '14px' }} />
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" disabled={loading} style={{ background: loading ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)', color: loading ? 'var(--admin-text-secondary, #7b7b7b)' : '#101210', padding: '12px 24px', borderRadius: '5px', border: 'none', fontWeight: '600', fontSize: '14px', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {loading ? <><LoadingSpinner size={16} color="#7b7b7b" /> Creating...</> : 'Create Service'}
          </button>
          <Link href="/admin/services" style={{ background: 'rgba(255, 255, 255, 0.05)', color: 'var(--admin-text, #fff)', padding: '12px 24px', borderRadius: '5px', textDecoration: 'none', fontSize: '14px', fontWeight: '600' }}>Cancel</Link>
        </div>
      </form>
      <Toast isVisible={toast.isVisible} message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, isVisible: false })} />
    </div>
  );
}

