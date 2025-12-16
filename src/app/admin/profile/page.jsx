import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function ProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="profile-page">
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{
          color: '#fff',
          fontFamily: 'var(--heading-font)',
          fontSize: '32px',
          fontWeight: '600',
          marginBottom: '10px'
        }}>
          My Profile
        </h1>
        <p style={{ color: '#7b7b7b', fontSize: '16px' }}>
          Manage your profile information
        </p>
      </div>

      <div style={{
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '10px',
        padding: '30px'
      }}>
        <div style={{ marginBottom: '30px' }}>
          <div style={{
            width: '120px',
            height: '120px',
            borderRadius: '50%',
            background: 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px'
          }}>
            <i className="bi bi-person-circle" style={{ fontSize: '80px', color: '#101210' }}></i>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6 mb-3">
            <label style={{
              color: '#fff',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '8px',
              display: 'block'
            }}>
              Full Name
            </label>
            <input
              type="text"
              defaultValue={user.name}
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '5px',
                padding: '12px 15px',
                color: '#fff',
                fontSize: '15px'
              }}
            />
          </div>

          <div className="col-lg-6 mb-3">
            <label style={{
              color: '#fff',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '8px',
              display: 'block'
            }}>
              Email Address
            </label>
            <input
              type="email"
              defaultValue={user.email}
              disabled
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '5px',
                padding: '12px 15px',
                color: '#7b7b7b',
                fontSize: '15px'
              }}
            />
          </div>

          <div className="col-lg-6 mb-3">
            <label style={{
              color: '#fff',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '8px',
              display: 'block'
            }}>
              Role
            </label>
            <input
              type="text"
              defaultValue={user.role}
              disabled
              style={{
                width: '100%',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '5px',
                padding: '12px 15px',
                color: '#7b7b7b',
                fontSize: '15px',
                textTransform: 'capitalize'
              }}
            />
          </div>

          <div className="col-lg-6 mb-3">
            <label style={{
              color: '#fff',
              fontSize: '14px',
              fontWeight: '500',
              marginBottom: '8px',
              display: 'block'
            }}>
              Permissions
            </label>
            <div style={{
              width: '100%',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '5px',
              padding: '12px 15px',
              color: '#7b7b7b',
              fontSize: '15px',
              minHeight: '45px',
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px'
            }}>
              {user.permissions && user.permissions.length > 0 ? (
                user.permissions.map((perm, index) => (
                  <span
                    key={index}
                    style={{
                      padding: '4px 10px',
                      borderRadius: '15px',
                      fontSize: '12px',
                      background: 'rgba(190, 247, 65, 0.2)',
                      color: '#bef741'
                    }}
                  >
                    {perm}
                  </span>
                ))
              ) : (
                <span>No permissions assigned</span>
              )}
            </div>
          </div>
        </div>

        <div style={{ marginTop: '30px' }}>
          <button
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
            Update Profile
          </button>
        </div>
      </div>
    </div>
  );
}

