import { auth } from '@/auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const session = req.auth;
  const user = session?.user;
  const isAdminRoute = req.nextUrl.pathname.startsWith('/admin');
  const isLoginRoute = req.nextUrl.pathname.startsWith('/login');

  // If user is logged in and tries to access login page, redirect to dashboard
  if (isLoginRoute && session) {
    return NextResponse.redirect(new URL('/admin/dashboard', req.url));
  }

  // If accessing admin routes, check if user has admin role or permissions
  if (isAdminRoute) {
    if (!session || !user) {
      // Not authenticated, redirect to login
      return NextResponse.redirect(new URL('/login?error=unauthorized', req.url));
    }
    
    // Check if user has admin role or any permissions
    const userRole = user.role;
    const userPermissions = user.permissions;
    
    if (userRole === 'admin' || (userPermissions && userPermissions.length > 0)) {
      return NextResponse.next();
    }
    
    // Redirect non-admin users
    return NextResponse.redirect(new URL('/login?error=unauthorized', req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/admin/:path*', '/login'],
};

