'use client';

import { useState, useEffect } from 'react';
import Toast from '@/app/Components/Admin/Toast';
import LoadingSpinner from '@/app/Components/Admin/LoadingSpinner';

export default function SubscribersPage() {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' });

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const fetchSubscribers = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/subscribers');
      if (response.ok) {
        const data = await response.json();
        setSubscribers(data);
      } else {
        showToast('Failed to fetch subscribers', 'error');
      }
    } catch (error) {
      showToast('Error loading subscribers', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = async () => {
    try {
      setExporting(true);
      const response = await fetch('/api/admin/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'export' })
      });

      if (response.ok) {
        const data = await response.json();
        const csv = data.csv;
        
        // Create blob and download
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `subscribers_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showToast('CSV exported successfully', 'success');
      } else {
        showToast('Failed to export CSV', 'error');
      }
    } catch (error) {
      showToast('Error exporting CSV', 'error');
    } finally {
      setExporting(false);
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
    <div className="subscribers-admin-page">
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{
          color: 'var(--admin-text, #fff)',
          fontFamily: 'var(--heading-font)',
          fontSize: '32px',
          fontWeight: '600',
          marginBottom: '10px'
        }}>
          News Subscribers
        </h1>
        <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '16px' }}>
          Manage your newsletter subscribers
        </p>
      </div>

      <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
        borderRadius: '10px',
        overflow: 'hidden'
      }}>
        <div style={{ padding: '20px', borderBottom: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{
                color: 'var(--admin-text, #fff)',
                fontSize: '18px',
                fontWeight: '600',
                fontFamily: 'var(--heading-font)'
              }}>
                All Subscribers ({subscribers.length})
              </h3>
            </div>
            <button
              onClick={handleExportCSV}
              disabled={exporting}
              style={{
                background: exporting ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)',
                color: exporting ? 'var(--admin-text-secondary, #7b7b7b)' : '#101210',
                padding: '10px 20px',
                borderRadius: '5px',
                border: 'none',
                fontWeight: '600',
                fontSize: '14px',
                cursor: exporting ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              {exporting ? (
                <>
                  <LoadingSpinner size={16} color="#7b7b7b" />
                  Exporting...
                </>
              ) : (
                <>
                  <i className="bi bi-download"></i>
                  Export CSV
                </>
              )}
            </button>
          </div>
        </div>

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
                  Subscribed At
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
              </tr>
            </thead>
            <tbody>
              {subscribers.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ padding: '40px', textAlign: 'center', color: 'var(--admin-text-secondary, #7b7b7b)' }}>
                    No subscribers found
                  </td>
                </tr>
              ) : (
                subscribers.map((subscriber) => (
                  <tr key={subscriber.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <td style={{ padding: '15px 20px', color: 'var(--admin-text, #fff)', fontSize: '14px' }}>
                      #{subscriber.id}
                    </td>
                    <td style={{ padding: '15px 20px', color: 'var(--admin-text, #fff)', fontSize: '14px' }}>
                      {subscriber.email}
                    </td>
                    <td style={{ padding: '15px 20px', color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '14px' }}>
                      {subscriber.subscribedAt}
                    </td>
                    <td style={{ padding: '15px 20px' }}>
                      <span style={{
                        padding: '5px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        background: subscriber.status === 'active' 
                          ? 'rgba(190, 247, 65, 0.2)' 
                          : 'rgba(255, 107, 107, 0.2)',
                        color: subscriber.status === 'active' ? '#bef741' : '#ff6b6b'
                      }}>
                        {subscriber.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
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
