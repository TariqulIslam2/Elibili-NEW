import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="dashboard-page">
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{
          color: '#fff',
          fontFamily: 'var(--heading-font)',
          fontSize: '32px',
          fontWeight: '600',
          marginBottom: '10px'
        }}>
          Dashboard
        </h1>
        <p style={{ color: '#7b7b7b', fontSize: '16px' }}>
          Welcome to the admin dashboard
        </p>
      </div>

      <div className="row" style={{ marginTop: '30px' }}>
        <div className="col-lg-3 col-md-6 mb-4">
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            padding: '25px',
            transition: 'all 0.3s'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <p style={{ color: '#7b7b7b', fontSize: '14px', margin: 0 }}>Total Blogs</p>
                <h3 style={{ color: '#fff', fontSize: '28px', fontWeight: '600', margin: '10px 0 0' }}>24</h3>
              </div>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'linear-gradient(0deg, #ffef6a 0%, #bef741 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <i className="bi bi-journal-text" style={{ fontSize: '24px', color: '#101210' }}></i>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-4">
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            padding: '25px',
            transition: 'all 0.3s'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <p style={{ color: '#7b7b7b', fontSize: '14px', margin: 0 }}>Total Services</p>
                <h3 style={{ color: '#fff', fontSize: '28px', fontWeight: '600', margin: '10px 0 0' }}>12</h3>
              </div>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'linear-gradient(0deg, #7becfe 0%, #4fc1f0 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <i className="bi bi-briefcase" style={{ fontSize: '24px', color: '#101210' }}></i>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-4">
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            padding: '25px',
            transition: 'all 0.3s'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <p style={{ color: '#7b7b7b', fontSize: '14px', margin: 0 }}>Team Members</p>
                <h3 style={{ color: '#fff', fontSize: '28px', fontWeight: '600', margin: '10px 0 0' }}>8</h3>
              </div>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'linear-gradient(0deg, #a8ff9c 0%, #bef741 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <i className="bi bi-people" style={{ fontSize: '24px', color: '#101210' }}></i>
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-3 col-md-6 mb-4">
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            padding: '25px',
            transition: 'all 0.3s'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <p style={{ color: '#7b7b7b', fontSize: '14px', margin: 0 }}>Subscribers</p>
                <h3 style={{ color: '#fff', fontSize: '28px', fontWeight: '600', margin: '10px 0 0' }}>156</h3>
              </div>
              <div style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                background: 'linear-gradient(0deg, #ffde5d 0%, #ffef6a 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <i className="bi bi-envelope" style={{ fontSize: '24px', color: '#101210' }}></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row" style={{ marginTop: '30px' }}>
        <div className="col-lg-12">
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '10px',
            padding: '30px'
          }}>
            <h3 style={{
              color: '#fff',
              fontFamily: 'var(--heading-font)',
              fontSize: '24px',
              fontWeight: '600',
              marginBottom: '20px'
            }}>
              Recent Activity
            </h3>
            <p style={{ color: '#7b7b7b' }}>
              No recent activity to display.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

