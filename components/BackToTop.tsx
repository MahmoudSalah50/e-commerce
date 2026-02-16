'use client';

import { useState, useEffect } from 'react';
import { IconButton } from '@mui/material';
import { KeyboardArrowUp } from '@mui/icons-material';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <IconButton
      onClick={scrollToTop}
      sx={{
        position: 'fixed',
        bottom: 100,
        right: 24,
        zIndex: 999,
        width: 48,
        height: 48,
        bgcolor: 'rgba(15, 15, 35, 0.9)',
        color: 'white',
        boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(255,255,255,0.1)',
        transition: 'all 0.3s',
        '&:hover': {
          bgcolor: '#00d4ff',
          color: '#0a0a1a',
          transform: 'translateY(-4px)',
        },
      }}
    >
      <KeyboardArrowUp sx={{ fontSize: 28 }} />
    </IconButton>
  );
}
