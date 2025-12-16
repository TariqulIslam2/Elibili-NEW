'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import ConfirmationModal from '@/app/Components/Admin/ConfirmationModal';
import Toast from '@/app/Components/Admin/Toast';
import LoadingSpinner from '@/app/Components/Admin/LoadingSpinner';

export default function BlogPage() {
  const router = useRouter();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, blogId: null, blogTitle: '' });
  const [toast, setToast] = useState({ isVisible: false, message: '', type: 'success' });

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/blogs');
      if (response.ok) {
        const data = await response.json();
        setBlogs(data);
      } else {
        showToast('Failed to fetch blogs', 'error');
      }
    } catch (error) {
      showToast('Error loading blogs', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      const response = await fetch(`/api/admin/blogs/${deleteModal.blogId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        showToast('Blog deleted successfully', 'success');
        fetchBlogs();
        setDeleteModal({ isOpen: false, blogId: null, blogTitle: '' });
      } else {
        showToast('Failed to delete blog', 'error');
      }
    } catch (error) {
      showToast('Error deleting blog', 'error');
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
    <div className="blog-admin-page">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{
            color: 'var(--admin-text, #fff)',
            fontFamily: 'var(--heading-font)',
            fontSize: '32px',
            fontWeight: '600',
            marginBottom: '10px'
          }}>
            Blog Management
          </h1>
          <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '16px' }}>
            Manage your blog posts
          </p>
        </div>
        <Link
          href="/admin/blog/new"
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
          Add New Blog
        </Link>
      </div>

      {blogs.length === 0 ? (
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
          borderRadius: '10px',
          padding: '40px',
          textAlign: 'center'
        }}>
          <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '16px' }}>
            No blogs found. Create your first blog post!
          </p>
        </div>
      ) : (
        <div className="row">
          {blogs.map((blog, index) => (
            <div key={index} className="col-lg-4 col-md-6 mb-4">
              <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
                borderRadius: '10px',
                overflow: 'hidden',
                transition: 'all 0.3s'
              }}>
                <div style={{
                  width: '100%',
                  height: '200px',
                  background: `url(${blog.img}) center/cover`,
                  backgroundSize: 'cover'
                }}></div>
                <div style={{ padding: '20px' }}>
                  <h3 style={{
                    color: 'var(--admin-text, #fff)',
                    fontSize: '18px',
                    fontWeight: '600',
                    marginBottom: '10px',
                    fontFamily: 'var(--heading-font)'
                  }}>
                    {blog.title}
                  </h3>
                  <p style={{ color: 'var(--admin-text-secondary, #7b7b7b)', fontSize: '14px', marginBottom: '15px' }}>
                    {blog.desc}
                  </p>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <Link
                      href={`/admin/blog/${index + 1}`}
                      style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        color: 'var(--admin-text, #fff)',
                        padding: '8px 16px',
                        borderRadius: '5px',
                        textDecoration: 'none',
                        fontSize: '13px',
                        transition: 'all 0.3s'
                      }}
                    >
                      View Details
                    </Link>
                    <Link
                      href={`/admin/blog/${index + 1}/edit`}
                      style={{
                        background: 'transparent',
                        color: '#ffde5d',
                        padding: '8px 16px',
                        borderRadius: '5px',
                        textDecoration: 'none',
                        fontSize: '13px',
                        border: '1px solid #ffde5d',
                        transition: 'all 0.3s'
                      }}
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => setDeleteModal({ isOpen: true, blogId: index + 1, blogTitle: blog.title })}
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
            </div>
          ))}
        </div>
      )}

      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, blogId: null, blogTitle: '' })}
        onConfirm={handleDelete}
        title="Delete Blog Post"
        message={`Are you sure you want to delete "${deleteModal.blogTitle}"? This action cannot be undone.`}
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
