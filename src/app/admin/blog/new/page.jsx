'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Toast from '@/app/Components/Admin/Toast';
import LoadingSpinner from '@/app/Components/Admin/LoadingSpinner';

export default function NewBlogPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    desc: '',
    img: '/assets/images/resource/blog1.jpg',
    content: ''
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
      const response = await fetch('/api/admin/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        showToast('Blog created successfully', 'success');
        setTimeout(() => {
          router.push('/admin/blog');
        }, 1000);
      } else {
        showToast('Failed to create blog', 'error');
      }
    } catch (error) {
      showToast('Error creating blog', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ isVisible: true, message, type });
  };

  return (
    <div className="new-blog-page">
      <div style={{ marginBottom: '30px' }}>
        <Link
          href="/admin/blog"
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
          Back to Blog List
        </Link>
        <h1 style={{
          color: 'var(--admin-text, #fff)',
          fontFamily: 'var(--heading-font)',
          fontSize: '32px',
          fontWeight: '600',
          marginBottom: '10px'
        }}>
          Add New Blog
        </h1>
      </div>

      <form onSubmit={handleSubmit} style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
        borderRadius: '10px',
        padding: '30px'
      }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            color: 'var(--admin-text, #fff)',
            fontSize: '14px',
            fontWeight: '600',
            marginBottom: '8px'
          }}>
            Title *
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
            style={{
              width: '100%',
              padding: '12px 15px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
              borderRadius: '5px',
              color: 'var(--admin-text, #fff)',
              fontSize: '14px'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            color: 'var(--admin-text, #fff)',
            fontSize: '14px',
            fontWeight: '600',
            marginBottom: '8px'
          }}>
            Description *
          </label>
          <textarea
            value={formData.desc}
            onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
            required
            rows="3"
            style={{
              width: '100%',
              padding: '12px 15px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
              borderRadius: '5px',
              color: 'var(--admin-text, #fff)',
              fontSize: '14px',
              resize: 'vertical'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            color: 'var(--admin-text, #fff)',
            fontSize: '14px',
            fontWeight: '600',
            marginBottom: '8px'
          }}>
            Image URL
          </label>
          <input
            type="text"
            value={formData.img}
            onChange={(e) => setFormData({ ...formData, img: e.target.value })}
            style={{
              width: '100%',
              padding: '12px 15px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
              borderRadius: '5px',
              color: 'var(--admin-text, #fff)',
              fontSize: '14px'
            }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            color: 'var(--admin-text, #fff)',
            fontSize: '14px',
            fontWeight: '600',
            marginBottom: '8px'
          }}>
            Content
          </label>
          <textarea
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            rows="6"
            style={{
              width: '100%',
              padding: '12px 15px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
              borderRadius: '5px',
              color: 'var(--admin-text, #fff)',
              fontSize: '14px',
              resize: 'vertical'
            }}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="submit"
            disabled={loading}
            style={{
              background: loading ? 'rgba(255, 255, 255, 0.1)' : 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)',
              color: loading ? 'var(--admin-text-secondary, #7b7b7b)' : '#101210',
              padding: '12px 24px',
              borderRadius: '5px',
              border: 'none',
              fontWeight: '600',
              fontSize: '14px',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {loading ? (
              <>
                <LoadingSpinner size={16} color="#7b7b7b" />
                Creating...
              </>
            ) : (
              'Create Blog'
            )}
          </button>
          <Link
            href="/admin/blog"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              color: 'var(--admin-text, #fff)',
              padding: '12px 24px',
              borderRadius: '5px',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: '600'
            }}
          >
            Cancel
          </Link>
        </div>
      </form>

      <Toast
        isVisible={toast.isVisible}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, isVisible: false })}
      />
    </div>
  );
}

