'use client';

import { Box, Container, Typography, Button, Grid, IconButton, Paper } from '@mui/material';
import { Delete, Add, Remove } from '@mui/icons-material';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fc' }}>
        <Header />
        <Container sx={{ py: 12, textAlign: 'center' }}>
          <Typography variant="h5" sx={{ mb: 2 }}>سلة المشتريات فارغة</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>ابدأ التسوق وأضف المنتجات إلى سلتك</Typography>
          <Button component={Link} href="/products" variant="contained" sx={{ bgcolor: '#00d4ff', color: '#0a0a1a', px: 4, py: 1.5, borderRadius: '14px' }}>تصفح المنتجات</Button>
        </Container>
        <Footer />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fc' }}>
      <Header />
      <Box sx={{ py: 6 }}>
        <Container>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 4 }}>سلة المشتريات ({totalItems} منتج)</Typography>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, lg: 8 }}>
              {items.map((item) => (
                <Paper key={item.product.id} elevation={0} sx={{ p: 3, mb: 2, borderRadius: '20px', border: '1px solid rgba(0,0,0,0.06)', display: 'flex', gap: 3, alignItems: 'center' }}>
                  <Box component="img" src={item.product.image} alt={item.product.name} sx={{ width: 120, height: 120, objectFit: 'cover', borderRadius: '16px' }} />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>{item.product.name}</Typography>
                    <Typography variant="body1" sx={{ color: '#00d4ff', fontWeight: 700 }}>{item.product.price}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <IconButton size="small" onClick={() => updateQuantity(item.product.id, item.quantity - 1)} sx={{ border: '1px solid #ddd', borderRadius: '10px' }}><Remove fontSize="small" /></IconButton>
                    <Typography sx={{ minWidth: 32, textAlign: 'center' }}>{item.quantity}</Typography>
                    <IconButton size="small" onClick={() => updateQuantity(item.product.id, item.quantity + 1)} sx={{ border: '1px solid #ddd', borderRadius: '10px' }}><Add fontSize="small" /></IconButton>
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, minWidth: 100 }}>{(item.product.priceValue * item.quantity).toLocaleString('ar-SA')} ر.س</Typography>
                  <IconButton onClick={() => removeFromCart(item.product.id)} sx={{ color: '#ef4444' }}><Delete /></IconButton>
                </Paper>
              ))}
            </Grid>
            <Grid size={{ xs: 12, lg: 4 }}>
              <Paper elevation={0} sx={{ p: 4, borderRadius: '20px', border: '1px solid rgba(0,0,0,0.06)', position: 'sticky', top: 100 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>ملخص الطلب</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}><Typography color="text.secondary">عدد المنتجات</Typography><Typography fontWeight={600}>{totalItems}</Typography></Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}><Typography color="text.secondary">المجموع</Typography><Typography variant="h6" sx={{ color: '#00d4ff', fontWeight: 800 }}>{totalPrice.toLocaleString('ar-SA')} ر.س</Typography></Box>
                <Button component={Link} href="/checkout" variant="contained" fullWidth sx={{ bgcolor: '#0f0f23', py: 1.5, borderRadius: '14px', fontSize: '1rem', '&:hover': { bgcolor: '#1a1a3e' } }}>إتمام الطلب</Button>
                <Button component={Link} href="/products" fullWidth sx={{ mt: 2, color: '#0f0f23' }}>متابعة التسوق</Button>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
