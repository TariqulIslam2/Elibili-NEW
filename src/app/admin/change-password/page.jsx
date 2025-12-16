import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function ChangePasswordPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="change-password-page">
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{
          color: '#fff',
          fontFamily: 'var(--heading-font)',
          fontSize: '32px',
          fontWeight: '600',
          marginBottom: '10px'
        }}>
          Change Password
        </h1>
        <p style={{ color: '#7b7b7b', fontSize: '16px' }}>
          Update your account password
        </p>
      </div>

      <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '10px',
        padding: '30px',
        maxWidth: '600px'
      }}>
        <form>
          <div className="mb-4">
            <label style={{
              color: '#fff',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '8px',
              display: 'block'
            }}>
              Current Password
            </label>
            <input
              type="password"
              required
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '5px',
                padding: '12px 15px',
                color: '#fff',
                fontSize: '15px'
              }}
              placeholder="Enter current password"
            />
          </div>

          <div className="mb-4">
            <label style={{
              color: '#fff',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '8px',
              display: 'block'
            }}>
              New Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '5px',
                padding: '12px 15px',
                color: '#fff',
                fontSize: '15px'
              }}
              placeholder="Enter new password"
            />
          </div>

          <div className="mb-4">
            <label style={{
              color: '#fff',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '8px',
              display: 'block'
            }}>
              Confirm New Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '5px',
                padding: '12px 15px',
                color: '#fff',
                fontSize: '15px'
              }}
              placeholder="Confirm new password"
            />
          </div>

          <div style={{ marginTop: '30px' }}>
            <button
              type="submit"
              style={{
                background: 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)',
                color: '#101210',
                padding: '12px 30px',
                borderRadius: '5px',
                border: 'none',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer'
              }}
            >
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

