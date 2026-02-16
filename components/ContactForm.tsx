'use client';

import { Button, TextField, Box, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import { useState } from 'react';
import Swal from 'sweetalert2';

interface ContactFormProps {
  variant?: 'default' | 'footer' | 'inline';
}

export function ContactForm({ variant = 'default' }: ContactFormProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) {
      Swal.fire({
        icon: 'warning',
        title: 'يرجى إكمال الحقول',
        text: 'الاسم، البريد والرسالة مطلوبة',
        confirmButtonColor: '#00d4ff',
      });
      return;
    }
    Swal.fire({
      icon: 'success',
      title: 'تم الإرسال!',
      text: 'شكراً لتواصلك، سنرد عليك قريباً',
      confirmButtonColor: '#00d4ff',
    });
    if (variant !== 'inline') handleClose();
    setFormData({ name: '', email: '', message: '' });
  };

  const buttonSx = variant === 'footer'
    ? { backgroundColor: 'white', color: '#2c3e50', '&:hover': { backgroundColor: '#f5f5f5' } }
    : { mt: 4 };

  const formContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField
        label="الاسم"
        name="name"
        value={formData.name}
        onChange={handleChange}
        fullWidth
        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
      />
      <TextField
        label="البريد الإلكتروني"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        fullWidth
        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
      />
      <TextField
        label="الرسالة"
        name="message"
        value={formData.message}
        onChange={handleChange}
        multiline
        rows={4}
        fullWidth
        sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
      />
      <Button
        variant="contained"
        onClick={handleSubmit}
        sx={{
          bgcolor: '#00d4ff',
          color: '#0a0a1a',
          py: 1.5,
          borderRadius: '12px',
          '&:hover': { bgcolor: '#00b8e6' },
        }}
      >
        إرسال
      </Button>
    </Box>
  );

  if (variant === 'inline') {
    return formContent;
  }

  return (
    <>
      <Button variant="contained" onClick={handleOpen} sx={{ ...buttonSx, borderRadius: '12px' }}>
        اتصل بنا
      </Button>

      <Dialog open={open} onClose={handleClose} PaperProps={{ sx: { borderRadius: '20px' } }}>
        <DialogTitle>نموذج التواصل</DialogTitle>
        <DialogContent sx={{ minWidth: { xs: '100%', sm: 400 } }}>
          {formContent}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleClose}>إلغاء</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
