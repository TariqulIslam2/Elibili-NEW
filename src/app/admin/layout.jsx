'use client';

import Sidebar from '../Components/Admin/Sidebar';
import AdminHeader from '../Components/Admin/AdminHeader';
import { ThemeProvider } from '../Components/Admin/ThemeProvider';

export default function AdminLayout({ children }) {
  return (
    <ThemeProvider>
      <div className="admin-layout" style={{ display: 'flex', minHeight: '100vh', background: 'var(--admin-bg, #101210)' }}>
        <Sidebar />
        <div className="admin-content" style={{ flex: 1, marginLeft: '260px' }}>
          <AdminHeader />
          <main style={{ padding: '30px', minHeight: 'calc(100vh - 80px)' }}>
            {children}
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
}

