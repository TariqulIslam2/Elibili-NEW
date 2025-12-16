'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const menuItems = [
    {
      title: 'Dashboard',
      icon: 'bi-speedometer2',
      path: '/admin/dashboard',
      permission: 'dashboard'
    },
    {
      title: 'Blog',
      icon: 'bi-journal-text',
      path: '/admin/blog',
      permission: 'blog'
    },
    {
      title: 'Services',
      icon: 'bi-briefcase',
      path: '/admin/services',
      permission: 'services'
    },
    {
      title: 'Teams',
      icon: 'bi-people',
      path: '/admin/teams',
      permission: 'teams'
    },
    {
      title: 'News Subscribers',
      icon: 'bi-envelope',
      path: '/admin/subscribers',
      permission: 'subscribers'
    },
    {
      title: 'Users',
      icon: 'bi-person-badge',
      path: '/admin/users',
      permission: 'users'
    },
    {
      title: 'Assign Roles and Permissions',
      icon: 'bi-shield-check',
      path: '/admin/roles',
      permission: 'roles'
    },
    {
      title: 'Contact Us',
      icon: 'bi-envelope-paper',
      path: '/admin/contacts',
      permission: 'dashboard'
    }
  ];

  const hasPermission = (permission) => {
    if (!session?.user) return false;
    if (session.user.role === 'admin') return true;
    return session.user.permissions?.includes(permission) || false;
  };

  const filteredMenuItems = menuItems.filter(item => hasPermission(item.permission));

  return (
    <aside className="admin-sidebar" style={{
      width: '260px',
      background: 'var(--admin-bg-secondary, #0F110F)',
      minHeight: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      padding: '20px 0',
      borderRight: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
      zIndex: 1000
    }}>
      <div className="sidebar-header" style={{ padding: '0 20px 30px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
        <Link href="/admin/dashboard" style={{ display: 'block' }}>
          <h3 style={{
            color: 'var(--admin-text, #fff)',
            fontFamily: 'var(--heading-font)',
            fontSize: '24px',
            fontWeight: '600',
            margin: 0
          }}>
            Admin Panel
          </h3>
        </Link>
      </div>

      <nav className="sidebar-nav" style={{ padding: '20px 0' }}>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {filteredMenuItems.map((item, index) => {
            const isActive = pathname === item.path || pathname.startsWith(item.path + '/');
            return (
              <li key={index} style={{ marginBottom: '5px' }}>
                <Link
                  href={item.path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '12px 20px',
                    color: isActive ? '#101210' : 'var(--admin-text-secondary, #7b7b7b)',
                    textDecoration: 'none',
                    background: isActive ? 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)' : 'transparent',
                    transition: 'all 0.3s',
                    fontSize: '15px',
                    fontWeight: isActive ? '600' : '400'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.target.style.color = 'var(--admin-text, #fff)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.target.style.background = 'transparent';
                      e.target.style.color = 'var(--admin-text-secondary, #7b7b7b)';
                    }
                  }}
                >
                  <i className={`bi ${item.icon}`} style={{ marginRight: '12px', fontSize: '18px' }}></i>
                  <span>{item.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

