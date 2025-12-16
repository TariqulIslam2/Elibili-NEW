'use client';

export default function LoadingSpinner({ size = 20, color = '#ffef6a' }) {
  return (
    <div style={{
      display: 'inline-block',
      width: `${size}px`,
      height: `${size}px`,
      border: `3px solid rgba(255, 255, 255, 0.1)`,
      borderTopColor: color,
      borderRadius: '50%',
      animation: 'spin 0.8s linear infinite'
    }}>
      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

