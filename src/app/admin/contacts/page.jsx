'use client';

import { useState, useEffect } from 'react';
import ConfirmationModal from '@/app/Components/Admin/ConfirmationModal';
import Toast from '@/app/Components/Admin/Toast';
import LoadingSpinner from '@/app/Components/Admin/LoadingSpinner';

export default function ContactsPage() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, contactId: null, contactName: '' });
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/contacts');
      if (response.ok) {
        const data = await response.json();
        setContacts(data);
      } else {
        showToast('Failed to fetch contact messages', 'error');
      }
    } catch (error) {
      showToast('Error loading contact messages', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(`/api/admin/contacts?id=${deleteModal.contactId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        showToast('Contact message deleted successfully', 'success');
        fetchContacts();
        setDeleteModal({ isOpen: false, contactId: null, contactName: '' });
      } else {
        showToast('Failed to delete contact message', 'error');
      }
    } catch (error) {
      showToast('Error deleting contact message', 'error');
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      const response = await fetch('/api/admin/contacts', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: 'read' })
      });

      if (response.ok) {
        setContacts(contacts.map(c => c.id === id ? { ...c, status: 'read' } : c));
        showToast('Marked as read', 'success');
      }
    } catch (error) {
      showToast('Error updating status', 'error');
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
    <div className="contacts-admin-page">
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{
          color: 'var(--admin-text, #fff)',
          fontFamily: 'var(--heading-font)',
          fontSize: '32px',
          fontWeight: '600',
          marginBottom: '10px'
        }}>
          Contact Us Messages
        </h1>
        <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '16px' }}>
          Manage contact form submissions
        </p>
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
                  Subject
                </th>
                <th style={{
                  padding: '15px 20px',
                  textAlign: 'left',
                  color: 'var(--admin-text-secondary, #7b7b7b)',
                  fontSize: '14px',
                  fontWeight: '600',
                  borderBottom: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))'
                }}>
                  Message
                </th>
                <th style={{
                  padding: '15px 20px',
                  textAlign: 'left',
                  color: 'var(--admin-text-secondary, #7b7b7b)',
                  fontSize: '14px',
                  fontWeight: '600',
                  borderBottom: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))'
                }}>
                  Date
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
              {contacts.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ padding: '40px', textAlign: 'center', color: 'var(--admin-text-secondary, #7b7b7b)' }}>
                    No contact messages found
                  </td>
                </tr>
              ) : (
                contacts.map((contact) => (
                  <tr key={contact.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                    <td style={{ padding: '15px 20px', color: 'var(--admin-text, #fff)', fontSize: '14px' }}>
                      #{contact.id}
                    </td>
                    <td style={{ padding: '15px 20px', color: 'var(--admin-text, #fff)', fontSize: '14px' }}>
                      {contact.name}
                    </td>
                    <td style={{ padding: '15px 20px', color: 'var(--admin-text, #fff)', fontSize: '14px' }}>
                      {contact.email}
                    </td>
                    <td style={{ padding: '15px 20px', color: 'var(--admin-text, #fff)', fontSize: '14px' }}>
                      {contact.subject}
                    </td>
                    <td style={{ padding: '15px 20px', color: 'var(--admin-text, #fff)', fontSize: '14px', maxWidth: '300px' }}>
                      <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {contact.message}
                      </div>
                    </td>
                    <td style={{ padding: '15px 20px', color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '14px' }}>
                      {new Date(contact.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ padding: '15px 20px' }}>
                      <span style={{
                        padding: '5px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: '600',
                        background: contact.status === 'read' 
                          ? 'rgba(190, 247, 65, 0.2)' 
                          : 'rgba(255, 239, 106, 0.2)',
                        color: contact.status === 'read' ? '#bef741' : '#ffef6a'
                      }}>
                        {contact.status}
                      </span>
                    </td>
                    <td style={{ padding: '15px 20px' }}>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        {contact.status === 'new' && (
                          <button
                            onClick={() => handleMarkAsRead(contact.id)}
                            style={{
                              background: 'rgba(190, 247, 65, 0.1)',
                              color: '#bef741',
                              border: '1px solid rgba(190, 247, 65, 0.3)',
                              padding: '6px 12px',
                              borderRadius: '5px',
                              fontSize: '12px',
                              cursor: 'pointer'
                            }}
                          >
                            Mark Read
                          </button>
                        )}
                        <button
                          onClick={() => setDeleteModal({ isOpen: true, contactId: contact.id, contactName: contact.name })}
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, contactId: null, contactName: '' })}
        onConfirm={handleDelete}
        title="Delete Contact Message"
        message={`Are you sure you want to delete the message from "${deleteModal.contactName}"? This action cannot be undone.`}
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

