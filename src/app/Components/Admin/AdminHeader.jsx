'use client';

import { useState, useRef, useEffect } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTheme } from './ThemeProvider';

export default function AdminHeader() {
  const { data: session } = useSession();
  const router = useRouter();
  const { theme, changeTheme } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const themeDropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (themeDropdownRef.current && !themeDropdownRef.current.contains(event.target)) {
        setThemeDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push('/login');
  };

  return (
    <header className="admin-header" style={{
      background: 'var(--admin-bg-secondary, #0F110F)',
      borderBottom: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
      padding: '15px 30px',
      position: 'sticky',
      top: 0,
      zIndex: 999,
      marginLeft: '260px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{
            color: 'var(--admin-text, #fff)',
            fontFamily: 'var(--heading-font)',
            fontSize: '24px',
            fontWeight: '600',
            margin: 0
          }}>
            Welcome, {session?.user?.name || 'User'}
          </h2>
        </div>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }} ref={themeDropdownRef}>
            <button
              onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
                borderRadius: '5px',
                padding: '8px 12px',
                color: 'var(--admin-text, #fff)',
                cursor: 'pointer',
                fontSize: '14px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <i className={`bi ${theme === 'light' ? 'bi-sun' : theme === 'dark' ? 'bi-moon' : 'bi-circle-half'}`}></i>
              <span style={{ textTransform: 'capitalize' }}>{theme}</span>
            </button>
            {themeDropdownOpen && (
              <div style={{
                position: 'absolute',
                top: '45px',
                right: 0,
                background: 'var(--admin-bg, #101210)',
                border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
                borderRadius: '8px',
                minWidth: '150px',
                boxShadow: '0 5px 20px rgba(0, 0, 0, 0.3)',
                overflow: 'hidden'
              }}>
                {['light', 'dark', 'system'].map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      changeTheme(t);
                      setThemeDropdownOpen(false);
                    }}
                    style={{
                      display: 'block',
                      width: '100%',
                      padding: '10px 15px',
                      background: theme === t ? 'rgba(255, 239, 106, 0.1)' : 'transparent',
                      border: 'none',
                      color: 'var(--admin-text, #fff)',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontSize: '14px',
                      textTransform: 'capitalize'
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div style={{ position: 'relative' }} ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
              borderRadius: '50%',
              width: '45px',
              height: '45px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--admin-text, #fff)',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(255, 255, 255, 0.05)';
            }}
          >
            <i className="bi bi-person-circle" style={{ fontSize: '24px' }}></i>
          </button>

          {dropdownOpen && (
            <div style={{
              position: 'absolute',
              top: '55px',
              right: 0,
              background: 'var(--admin-bg, #101210)',
              border: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))',
              borderRadius: '8px',
              minWidth: '200px',
              boxShadow: '0 5px 20px rgba(0, 0, 0, 0.3)',
              overflow: 'hidden'
            }}>
              <Link
                href="/admin/profile"
                style={{
                  display: 'block',
                  padding: '12px 20px',
                  color: 'var(--admin-text, #fff)',
                  textDecoration: 'none',
                  fontSize: '14px',
                  transition: 'all 0.3s',
                  borderBottom: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                }}
                onClick={() => setDropdownOpen(false)}
              >
                <i className="bi bi-person" style={{ marginRight: '10px' }}></i>
                Profile
              </Link>
              <Link
                href="/admin/change-password"
                style={{
                  display: 'block',
                  padding: '12px 20px',
                  color: 'var(--admin-text, #fff)',
                  textDecoration: 'none',
                  fontSize: '14px',
                  transition: 'all 0.3s',
                  borderBottom: '1px solid var(--admin-border, rgba(255, 255, 255, 0.1))'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                }}
                onClick={() => setDropdownOpen(false)}
              >
                <i className="bi bi-key" style={{ marginRight: '10px' }}></i>
                Change Password
              </Link>
              <button
                onClick={handleLogout}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '12px 20px',
                  background: 'transparent',
                  border: 'none',
                  color: '#ff6b6b',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(255, 107, 107, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                }}
              >
                <i className="bi bi-box-arrow-right" style={{ marginRight: '10px' }}></i>
                Logout
              </button>
            </div>
          )}
          </div>
        </div>
      </div>
    </header>
  );
}

