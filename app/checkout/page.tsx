'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  TextField,
  Paper,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
} from '@mui/material';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useCart } from '@/context/CartContext';
import Swal from 'sweetalert2';
import Link from 'next/link';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    address: '',
    payment: 'card',
  });

  useEffect(() => {
    if (items.length === 0) {
      router.replace('/cart');
    }
  }, [items.length, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
      Swal.fire({
        icon: 'warning',
        title: 'يرجى إكمال البيانات',
        text: 'الاسم والهاتف والعنوان مطلوبة',
        confirmButtonColor: '#00d4ff',
      });
      return;
    }
    Swal.fire({
      icon: 'success',
      title: 'تم الطلب بنجاح!',
      html: `
        <p>شكراً لك ${form.name}!</p>
        <p>رقم طلبك: #${Math.random().toString(36).slice(2, 10).toUpperCase()}</p>
        <p>سيتم التواصل معك على ${form.phone}</p>
      `,
      confirmButtonColor: '#00d4ff',
    }).then(() => {
      clearCart();
      router.push('/');
    });
  };

  if (items.length === 0) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography>جاري التحويل...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fc' }}>
      <Header />
      <Box sx={{ py: 6 }}>
        <Container>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 4 }}>
            إتمام الطلب
          </Typography>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={4}>
              <Grid size={{ xs: 12, lg: 7 }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    borderRadius: '20px',
                    border: '1px solid rgba(0,0,0,0.06)',
                    mb: 4,
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                    بيانات التوصيل
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <TextField
                      label="الاسم الكامل"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      fullWidth
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                    />
                    <TextField
                      label="البريد الإلكتروني"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      fullWidth
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                    />
                    <TextField
                      label="رقم الجوال"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      fullWidth
                      placeholder="05xxxxxxxx"
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                    />
                    <TextField
                      label="المدينة"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      fullWidth
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                    />
                    <TextField
                      label="العنوان"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      required
                      multiline
                      rows={2}
                      fullWidth
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                    />
                  </Box>
                </Paper>
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    borderRadius: '20px',
                    border: '1px solid rgba(0,0,0,0.06)',
                  }}
                >
                  <FormControl component="fieldset">
                    <FormLabel component="legend" sx={{ fontWeight: 700, mb: 2 }}>
                      طريقة الدفع
                    </FormLabel>
                    <RadioGroup name="payment" value={form.payment} onChange={handleChange}>
                      <FormControlLabel value="card" control={<Radio />} label="بطاقة ائتمان" />
                      <FormControlLabel value="mada" control={<Radio />} label="مدى" />
                      <FormControlLabel value="cod" control={<Radio />} label="الدفع عند الاستلام" />
                      <FormControlLabel value="bank" control={<Radio />} label="تحويل بنكي" />
                    </RadioGroup>
                  </FormControl>
                </Paper>
              </Grid>
              <Grid size={{ xs: 12, lg: 5 }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    borderRadius: '20px',
                    border: '1px solid rgba(0,0,0,0.06)',
                    position: 'sticky',
                    top: 100,
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                    ملخص الطلب
                  </Typography>
                  {items.map((item) => (
                    <Box
                      key={item.product.id}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        py: 1.5,
                        borderBottom: '1px solid rgba(0,0,0,0.06)',
                      }}
                    >
                      <Typography variant="body2">
                        {item.product.name} x {item.quantity}
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {(item.product.priceValue * item.quantity).toLocaleString('ar-SA')} ر.س
                      </Typography>
                    </Box>
                  ))}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, mb: 1 }}>
                    <Typography color="text.secondary">الشحن</Typography>
                    <Typography fontWeight={600}>
                      {totalPrice >= 500 ? 'مجاني' : '25 ر.س'}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                    <Typography variant="h6" fontWeight={700}>
                      الإجمالي
                    </Typography>
                    <Typography variant="h5" sx={{ color: '#00d4ff', fontWeight: 800 }}>
                      {(totalPrice + (totalPrice >= 500 ? 0 : 25)).toLocaleString('ar-SA')} ر.س
                    </Typography>
                  </Box>
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    sx={{
                      mt: 3,
                      bgcolor: '#00d4ff',
                      color: '#0a0a1a',
                      py: 1.5,
                      borderRadius: '14px',
                      fontSize: '1rem',
                      '&:hover': { bgcolor: '#00b8e6' },
                    }}
                  >
                    تأكيد الطلب
                  </Button>
                </Paper>
              </Grid>
            </Grid>
          </form>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
