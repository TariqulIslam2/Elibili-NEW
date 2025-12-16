'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Toast from '@/app/Components/Admin/Toast';
import LoadingSpinner from '@/app/Components/Admin/LoadingSpinner';

export default function EditTeamPage() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({ title: '', desc: '', img: '' });
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' });

  useEffect(() => {
    if (params.id) fetchTeam();
  }, [params.id]);

  const fetchTeam = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/admin/teams/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({ title: data.title || '', desc: data.desc || '', img: data.img || '' });
      } else {
        showToast('Failed to fetch team member', 'error');
        router.push('/admin/teams');
      }
    } catch (error) {
      showToast('Error loading team member', 'error');
      router.push('/admin/teams');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.desc) {
      showToast('Name and position are required', 'error');
      return;
    }
    try {
      setSaving(true);
      const response = await fetch(`/api/admin/teams/${params.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        showToast('Team member updated successfully', 'success');
        setTimeout(() => router.push('/admin/teams'), 1000);
      } else {
        showToast('Failed to update team member', 'error');
      }
    } catch (error) {
      showToast('Error updating team member', 'error');
    } finally {
      setSaving(false);
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ isVisible: true, message, type });
  };

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}><LoadingSpinner size={40} /></div>;
  }

  return (
    <div className="edit-team-page">
      <div style={{ marginBottom: '30px' }}>
        <Link href="/admin/teams" style={{ color: 'var(--admin-text-secondary, #7b7b7b)', textDecoration: 'none', fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
          <i className="bi bi-arrow-left"></i> Back to Teams
        </Link>
        <h1 style={{ color: 'var(--admin-text, #fff)', fontFamily: 'var(--heading-font)', fontSize: '32px', fontWeight: '600' }}>Edit Team Member</h1>
      </div>
      <form onSubmit={handleSubmit} style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '10px', padding: '30px' }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'var(--admin-text, #fff)', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Name *</label>
          <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required
            style={{ width: '100%', padding: '12px 15px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '5px', color: 'var(--admin-text, #fff)', fontSize: '14px' }} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'var(--admin-text, #fff)', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Position *</label>
          <input type="text" value={formData.desc} onChange={(e) => setFormData({ ...formData, desc: e.target.value })} required
            style={{ width: '100%', padding: '12px 15px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '5px', color: 'var(--admin-text, #fff)', fontSize: '14px' }} />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: 'var(--admin-text, #fff)', fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>Image URL</label>
          <input type="text" value={formData.img} onChange={(e) => setFormData({ ...formData, img: e.target.value })}
            style={{ width: '100%', padding: '12px 15px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))', borderRadius: '5px', color: 'var(--admin-text, #fff)', fontSize: '14px' }} />
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" disabled={saving} style={{ background: saving ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)', color: saving ? 'var(--admin-text-secondary, #7b7b7b)' : '#101210', padding: '12px 24px', borderRadius: '5px', border: 'none', fontWeight: '600', fontSize: '14px', cursor: saving ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
            {saving ? <><LoadingSpinner size={16} color="#7b7b7b" /> Saving...</> : 'Update Team Member'}
          </button>
          <Link href="/admin/teams" style={{ background: 'rgba(255, 255, 255, 0.05)', color: 'var(--admin-text, #fff)', padding: '12px 24px', borderRadius: '5px', textDecoration: 'none', fontSize: '14px', fontWeight: '600' }}>Cancel</Link>
        </div>
      </form>
      <Toast isVisible={toast.isVisible} message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, isVisible: false })} />
    </div>
  );
}

