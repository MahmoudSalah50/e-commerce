'use client';

import { IconButton } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const PHONE = '966501234567'; // استبدل برقم الواتساب
const MESSAGE = 'مرحباً، أود الاستفسار عن منتجاتكم';

export function WhatsAppButton() {
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <IconButton
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      sx={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 999,
        width: 56,
        height: 56,
        bgcolor: '#25D366',
        color: 'white',
        boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
        transition: 'all 0.3s',
        '&:hover': {
          bgcolor: '#20bd5a',
          transform: 'scale(1.1)',
          boxShadow: '0 6px 24px rgba(37, 211, 102, 0.5)',
        },
      }}
    >
      <WhatsAppIcon sx={{ fontSize: 32 }} />
    </IconButton>
  );
}
