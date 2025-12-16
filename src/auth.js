import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';

// In a real app, this would be a database
// For demo purposes, we'll use an in-memory store
const users = [
  {
    id: '1',
    email: 'admin@example.com',
    password: '$2b$10$XzmxyFi89PiZZ2dSFB1rTuyVpyM52HD1gFPGq2I5vxi9aXPYgTF1q', // password: admin123
    name: 'Admin User',
    role: 'admin',
    permissions: ['dashboard', 'blog', 'services', 'teams', 'subscribers', 'users', 'roles']
  },
  {
    id: '2',
    email: 'editor@example.com',
    password: '$2b$10$rrgRED6YOEQ9r9x5Bod/ROg2CZq1CeJJf8/o5h0EQSda6vR0/SJeG', // password: editor123
    name: 'Editor User',
    role: 'editor',
    permissions: ['dashboard', 'blog', 'services']
  }
];

export const { auth, signIn, signOut, handlers } = NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please enter your email and password');
        }

        const user = users.find(u => u.email === credentials.email);
        
        if (!user) {
          throw new Error('Invalid email or password');
        }

        const isPasswordValid = await bcrypt.compare(credentials.password, user.password);
        
        if (!isPasswordValid) {
          throw new Error('Invalid email or password');
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          permissions: user.permissions
        };
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.permissions = user.permissions;
      }
      return token;
    },
    async session({ session, token }) {
      if (session?.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.permissions = token.permissions;
      }
      return session;
    }
  },
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET || 'your-secret-key-change-in-production',
});

