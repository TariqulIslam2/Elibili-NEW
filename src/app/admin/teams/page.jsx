'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ConfirmationModal from '@/app/Components/Admin/ConfirmationModal';
import Toast from '@/app/Components/Admin/Toast';
import LoadingSpinner from '@/app/Components/Admin/LoadingSpinner';

export default function TeamsPage() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, teamId: null, teamName: '' });
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' });

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/teams');
      if (response.ok) {
        const data = await response.json();
        setTeams(data);
      } else {
        showToast('Failed to fetch team members', 'error');
      }
    } catch (error) {
      showToast('Error loading team members', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(`/api/admin/teams/${deleteModal.teamId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        showToast('Team member deleted successfully', 'success');
        fetchTeams();
        setDeleteModal({ isOpen: false, teamId: null, teamName: '' });
      } else {
        showToast('Failed to delete team member', 'error');
      }
    } catch (error) {
      showToast('Error deleting team member', 'error');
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
    <div className="teams-admin-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{
            color: 'var(--admin-text, #fff)',
            fontFamily: 'var(--heading-font)',
            fontSize: '32px',
            fontWeight: '600',
            marginBottom: '10px'
          }}>
            Team Management
          </h1>
          <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '16px' }}>
            Manage your team members
          </p>
        </div>
        <Link
          href="/admin/teams/new"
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
          Add New Member
        </Link>
      </div>

      {teams.length === 0 ? (
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
          borderRadius: '10px',
          padding: '40px',
          textAlign: 'center'
        }}>
          <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '16px' }}>
            No team members found. Add your first team member!
          </p>
        </div>
      ) : (
        <div className="row">
          {teams.map((member, index) => (
            <div key={index} className="col-lg-3 col-md-6 mb-4">
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
                borderRadius: '10px',
                padding: '25px',
                textAlign: 'center',
                transition: 'all 0.3s'
              }}>
                <div style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  margin: '0 auto 20px',
                  overflow: 'hidden',
                  border: '3px solid var(--admin-border, rgba(255, 255, 255, 0.1))'
                }}>
                  <Image src={member.img} alt={member.title} width={120} height={120} style={{ objectFit: 'cover' }} />
                </div>
                <h3 style={{
                  color: 'var(--admin-text, #fff)',
                  fontSize: '20px',
                  fontWeight: '600',
                  marginBottom: '8px',
                  fontFamily: 'var(--heading-font)'
                }}>
                  {member.title}
                </h3>
                <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '14px', marginBottom: '15px' }}>
                  {member.desc}
                </p>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                  <Link
                    href={`/admin/teams/${index + 1}/edit`}
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'var(--admin-text, #fff)',
                      padding: '8px 16px',
                      borderRadius: '5px',
                      textDecoration: 'none',
                      fontSize: '13px'
                    }}
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => setDeleteModal({ isOpen: true, teamId: index + 1, teamName: member.title })}
                    style={{
                      background: 'rgba(255, 107, 107, 0.1)',
                      color: '#ff6b6b',
                      padding: '8px 16px',
                      borderRadius: '5px',
                      border: '1px solid rgba(255, 107, 107, 0.3)',
                      fontSize: '13px',
                      cursor: 'pointer'
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, teamId: null, teamName: '' })}
        onConfirm={handleDelete}
        title="Delete Team Member"
        message={`Are you sure you want to delete "${deleteModal.teamName}"? This action cannot be undone.`}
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
