import { auth } from '@/auth';

export async function getSession() {
  return await auth();
}

export async function getCurrentUser() {
  const session = await auth();
  return session?.user;
}

export function hasPermission(user, permission) {
  if (!user || !user.permissions) return false;
  return user.permissions.includes(permission) || user.role === 'admin';
}

export function hasRole(user, role) {
  if (!user) return false;
  return user.role === role;
}

