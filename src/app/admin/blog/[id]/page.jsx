'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import ConfirmationModal from '@/app/Components/Admin/ConfirmationModal';
import Toast from '@/app/Components/Admin/Toast';
import LoadingSpinner from '@/app/Components/Admin/LoadingSpinner';

export default function BlogDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false });
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' });

  useEffect(() => {
    if (params.id) {
      fetchBlog();
    }
  }, [params.id]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/admin/blogs/${params.id}`);
      if (response.ok) {
        const data = await response.json();
        setBlog(data);
      } else {
        showToast('Failed to fetch blog', 'error');
        router.push('/admin/blog');
      }
    } catch (error) {
      showToast('Error loading blog', 'error');
      router.push('/admin/blog');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      setDeleting(true);
      const response = await fetch(`/api/admin/blogs/${params.id}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        showToast('Blog deleted successfully', 'success');
        setTimeout(() => {
          router.push('/admin/blog');
        }, 1000);
      } else {
        showToast('Failed to delete blog', 'error');
      }
    } catch (error) {
      showToast('Error deleting blog', 'error');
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

  if (!blog) {
    return null;
  }

  return (
    <div className="blog-details-admin-page">
      <div style={{ marginBottom: '30px' }}>
        <Link
          href="/admin/blog"
          style={{
            color: '#7b7b7b',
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
          color: '#fff',
          fontFamily: 'var(--heading-font)',
          fontSize: '32px',
          fontWeight: '600',
          marginBottom: '10px'
        }}>
          {blog.title}
        </h1>
      </div>

      <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '10px',
        overflow: 'hidden'
      }}>
        <div style={{
          width: '100%',
          height: '400px',
          background: `url(${blog.img}) center/cover`,
          backgroundSize: 'cover'
        }}></div>
        <div style={{ padding: '30px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{
              color: '#fff',
              fontSize: '24px',
              fontWeight: '600',
              marginBottom: '15px',
              fontFamily: 'var(--heading-font)'
            }}>
              Description
            </h3>
            <p style={{ color: '#7b7b7b', fontSize: '16px', lineHeight: '1.8' }}>
              {blog.desc}
            </p>
          </div>

          <div style={{
            padding: '20px',
            background: 'rgba(255, 255, 255, 0.02)',
            borderRadius: '8px',
            marginBottom: '20px'
          }}>
            <h4 style={{
              color: '#fff',
              fontSize: '18px',
              fontWeight: '600',
              marginBottom: '15px',
              fontFamily: 'var(--heading-font)'
            }}>
              Full Content
            </h4>
            <p style={{ color: '#7b7b7b', fontSize: '15px', lineHeight: '1.8' }}>
              Ullamcorper risus ultrices risus lorem. Mollis libero in pellentesque Vulputate ut aliquam, consectetur turpis. 
              Credibly engineer high-payoff process improvements via equity invested data. Appropriately myo sustainable outside 
              the box thinking and focused systems. Uniquely engineer global human capital optimal outside the box thinking. 
              Continually generate ethical deliverables for multimedia based metrics.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <Link
                  href={`/admin/blog/${id}/edit`}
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
              Edit Blog Post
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
                'Delete Blog Post'
              )}
            </button>
          </div>
        </div>
      </div>

      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false })}
        onConfirm={handleDelete}
        title="Delete Blog Post"
        message={`Are you sure you want to delete "${blog.title}"? This action cannot be undone.`}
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

