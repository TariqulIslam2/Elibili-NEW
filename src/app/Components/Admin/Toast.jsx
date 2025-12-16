'use client';

import { useEffect } from 'react';

export default function Toast({ message, type = 'success', isVisible, onClose }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const bgColor = type === 'success' 
    ? 'rgba(190, 247, 65, 0.2)' 
    : type === 'error'
    ? 'rgba(255, 107, 107, 0.2)'
    : 'rgba(255, 239, 106, 0.2)';
  
  const textColor = type === 'success'
    ? '#bef741'
    : type === 'error'
    ? '#ff6b6b'
    : '#ffef6a';

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      background: bgColor,
      border: `1px solid ${textColor}40`,
      color: textColor,
      padding: '15px 20px',
      borderRadius: '8px',
      boxShadow: '0 5px 20px rgba(0, 0, 0, 0.3)',
      zIndex: 10001,
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      minWidth: '300px',
      animation: 'slideIn 0.3s ease-out'
    }}>
      <style jsx>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
      <i className={`bi ${type === 'success' ? 'bi-check-circle' : type === 'error' ? 'bi-x-circle' : 'bi-info-circle'}`} style={{ fontSize: '20px' }}></i>
      <span style={{ fontSize: '14px', fontWeight: '500' }}>{message}</span>
      <button
        onClick={onClose}
        style={{
          background: 'transparent',
          border: 'none',
          color: textColor,
          cursor: 'pointer',
          padding: '0',
          marginLeft: 'auto',
          fontSize: '18px'
        }}
      >
        <i className="bi bi-x"></i>
      </button>
    </div>
  );
}

