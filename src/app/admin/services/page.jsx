'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import ConfirmationModal from '@/app/Components/Admin/ConfirmationModal';
import Toast from '@/app/Components/Admin/Toast';
import LoadingSpinner from '@/app/Components/Admin/LoadingSpinner';

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, serviceId: null, serviceTitle: '' });
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/services');
      if (response.ok) {
        const data = await response.json();
        setServices(data);
      } else {
        showToast('Failed to fetch services', 'error');
      }
    } catch (error) {
      showToast('Error loading services', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(`/api/admin/services/${deleteModal.serviceId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        showToast('Service deleted successfully', 'success');
        fetchServices();
        setDeleteModal({ isOpen: false, serviceId: null, serviceTitle: '' });
      } else {
        showToast('Failed to delete service', 'error');
      }
    } catch (error) {
      showToast('Error deleting service', 'error');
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
    <div className="services-admin-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{
            color: 'var(--admin-text, #fff)',
            fontFamily: 'var(--heading-font)',
            fontSize: '32px',
            fontWeight: '600',
            marginBottom: '10px'
          }}>
            Services Management
          </h1>
          <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '16px' }}>
            Manage your services
          </p>
        </div>
        <Link
          href="/admin/services/new"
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
          Add New Service
        </Link>
      </div>

      {services.length === 0 ? (
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
          borderRadius: '10px',
          padding: '40px',
          textAlign: 'center'
        }}>
          <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '16px' }}>
            No services found. Create your first service!
          </p>
        </div>
      ) : (
        <div className="row">
          {services.map((service, index) => (
            <div key={index} className="col-lg-4 col-md-6 mb-4">
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
                borderRadius: '10px',
                padding: '25px',
                transition: 'all 0.3s'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '10px',
                  background: 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px'
                }}>
                  <i className={`bi ${service.icon || 'bi-briefcase'}`} style={{ fontSize: '24px', color: '#101210' }}></i>
                </div>
                <h3 style={{
                  color: 'var(--admin-text, #fff)',
                  fontSize: '20px',
                  fontWeight: '600',
                  marginBottom: '10px',
                  fontFamily: 'var(--heading-font)'
                }}>
                  {service.title}
                </h3>
                <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '14px', marginBottom: '15px' }}>
                  {service.desc}
                </p>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <Link
                    href={`/admin/services/${index + 1}`}
                    style={{
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: 'var(--admin-text, #fff)',
                      padding: '8px 16px',
                      borderRadius: '5px',
                      textDecoration: 'none',
                      fontSize: '13px'
                    }}
                  >
                    View Details
                  </Link>
                  <Link
                    href={`/admin/services/${index + 1}/edit`}
                    style={{
                      background: 'transparent',
                      color: '#ffde5d',
                      padding: '8px 16px',
                      borderRadius: '5px',
                      textDecoration: 'none',
                      fontSize: '13px',
                      border: '1px solid #ffde5d'
                    }}
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => setDeleteModal({ isOpen: true, serviceId: index + 1, serviceTitle: service.title })}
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
        onClose={() => setDeleteModal({ isOpen: false, serviceId: null, serviceTitle: '' })}
        onConfirm={handleDelete}
        title="Delete Service"
        message={`Are you sure you want to delete "${deleteModal.serviceTitle}"? This action cannot be undone.`}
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
