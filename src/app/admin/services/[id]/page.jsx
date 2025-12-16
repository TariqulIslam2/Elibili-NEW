'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import ConfirmationModal from '@/app/Components/Admin/ConfirmationModal';
import Toast from '@/app/Components/Admin/Toast';
import LoadingSpinner from '@/app/Components/Admin/LoadingSpinner';

export default function ServiceDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false });
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' });

  useEffect(() => {
    if (params.id) {
      fetchService();
    }
  }, [params.id]);

  const fetchService = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/admin/services/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setService(data);
      } else {
        showToast('Failed to fetch service', 'error');
        router.push('/admin/services');
      }
    } catch (error) {
      showToast('Error loading service', 'error');
      router.push('/admin/services');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      const response = await fetch(`/api/admin/services/${params.id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        showToast('Service deleted successfully', 'success');
        setTimeout(() => {
          router.push('/admin/services');
        }, 1000);
      } else {
        showToast('Failed to delete service', 'error');
      }
    } catch (error) {
      showToast('Error deleting service', 'error');
    } finally {
      setDeleting(false);
      setDeleteModal({ isOpen: false });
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

  if (!service) {
    return null;
  }

  return (
    <div className="service-details-admin-page">
      <div style={{ marginBottom: '30px' }}>
        <Link
          href="/admin/services"
          style={{
            color: 'var(--admin-text-secondary, #7b7b7b)',
            textDecoration: 'none',
            fontSize: '14px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '20px'
          }}
        >
          <i className="bi bi-arrow-left"></i>
          Back to Services List
        </Link>
        <h1 style={{
          color: 'var(--admin-text, #fff)',
          fontFamily: 'var(--heading-font)',
          fontSize: '32px',
          fontWeight: '600',
          marginBottom: '10px'
        }}>
          {service.title}
        </h1>
      </div>

      <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
        borderRadius: '10px',
        padding: '30px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '30px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '10px',
            background: 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Image src={service.icon} alt={service.title} width={40} height={40} />
          </div>
          <div>
            <h3 style={{
              color: 'var(--admin-text, #fff)',
              fontSize: '24px',
              fontWeight: '600',
              marginBottom: '10px',
              fontFamily: 'var(--heading-font)'
            }}>
              {service.title}
            </h3>
            <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '16px' }}>
              {service.desc}
            </p>
          </div>
        </div>

        <div style={{
          padding: '20px',
          background: 'rgba(255, 255, 255, 0.02)',
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <h4 style={{
            color: 'var(--admin-text, #fff)',
            fontSize: '18px',
            fontWeight: '600',
            marginBottom: '15px',
            fontFamily: 'var(--heading-font)'
          }}>
            Service Details
          </h4>
          <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '15px', lineHeight: '1.8' }}>
            Collaboratively provide access to an expanded array via timely leadership. Enthusiastically evolve transparent 
            technologies whereas timely functionalities. Continually repurpose e-business information and prospective 
            intellectual capital. Enthusiastically create strategic communities without reliable infrastructures.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <Link
            href={`/admin/services/${params.id}/edit`}
            style={{
              background: 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)',
              color: '#101210',
              padding: '12px 24px',
              borderRadius: '5px',
              textDecoration: 'none',
              fontWeight: '600',
              fontSize: '14px'
            }}
          >
            Edit Service
          </Link>
          <button
            onClick={() => setDeleteModal({ isOpen: true })}
            disabled={deleting}
            style={{
              background: 'rgba(255, 107, 107, 0.1)',
              color: '#ff6b6b',
              padding: '12px 24px',
              borderRadius: '5px',
              border: '1px solid rgba(255, 107, 107, 0.3)',
              fontWeight: '600',
              fontSize: '14px',
              cursor: deleting ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {deleting ? (
              <>
                <LoadingSpinner size={16} color="#ff6b6b" />
                Deleting...
              </>
            ) : (
              'Delete Service'
            )}
          </button>
        </div>
      </div>

      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false })}
        onConfirm={handleDelete}
        title="Delete Service"
        message={`Are you sure you want to delete "${service.title}"? This action cannot be undone.`}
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
