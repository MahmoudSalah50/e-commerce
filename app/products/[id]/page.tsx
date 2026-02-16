'use client';

import { useParams, useRouter } from 'next/navigation';
import { Box, Container, Typography, Button, Grid, IconButton, Rating, Chip } from '@mui/material';
import { AddShoppingCart, FavoriteBorder, ArrowBack, LocalShipping, Verified, Support } from '@mui/icons-material';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { getProductById, products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import Swal from 'sweetalert2';
import Link from 'next/link';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const product = getProductById(params.id as string);
  const { addToCart } = useCart();

  if (!product) {
    return (
      <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fc' }}>
        <Header />
        <Container sx={{ py: 8, textAlign: 'center' }}>
          <Typography variant="h5" color="text.secondary">المنتج غير موجود</Typography>
          <Button component={Link} href="/products" sx={{ mt: 2 }}>العودة للمنتجات</Button>
        </Container>
      </Box>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    Swal.fire({
      icon: 'success',
      title: 'تمت الإضافة!',
      text: `تم إضافة ${product.name} إلى السلة`,
      confirmButtonColor: '#00d4ff',
      timer: 2000,
      timerProgressBar: true,
    });
  };

  const handleBuyNow = () => {
    addToCart(product);
    router.push('/cart');
  };

  const relatedProducts = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fc' }}>
      <Header />
      <Box sx={{ py: 6 }}>
        <Container>
          <Button component={Link} href="/products" startIcon={<ArrowBack />} sx={{ mb: 4, color: '#0f0f23', '&:hover': { bgcolor: 'rgba(15,15,35,0.06)' } }}>
            العودة للمنتجات
          </Button>
          <Grid container spacing={6}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  borderRadius: '24px',
                  overflow: 'hidden',
                  bgcolor: '#fff',
                  boxShadow: '0 8px 40px rgba(0,0,0,0.08)',
                  border: '1px solid rgba(0,0,0,0.04)',
                  transition: 'all 0.4s',
                  '&:hover': {
                    boxShadow: '0 20px 60px rgba(0,212,255,0.15)',
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <Box component="img" src={product.image} alt={product.name} sx={{ width: '100%', aspectRatio: '1', objectFit: 'contain', p: 5, transition: 'transform 0.5s', '&:hover': { transform: 'scale(1.05)' } }} />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: 'flex', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                {product.badge && <Chip label={product.badge} sx={{ bgcolor: '#00d4ff', color: '#0a0a1a', fontWeight: 700 }} />}
                {product.discount && <Chip label={product.discount} sx={{ bgcolor: '#ef4444', color: 'white', fontWeight: 700 }} />}
                <Chip icon={<Verified sx={{ fontSize: 18 }} />} label="منتج أصلي" size="small" variant="outlined" />
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>{product.name}</Typography>
              {product.rating && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Rating value={product.rating} readOnly size="small" />
                  <Typography variant="body2" color="text.secondary">({product.rating}/5)</Typography>
                </Box>
              )}
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.8 }}>{product.description}</Typography>
              <Typography variant="h3" sx={{ color: '#00d4ff', fontWeight: 800, mb: 4 }}>{product.price}</Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button variant="contained" size="large" startIcon={<AddShoppingCart />} onClick={handleAddToCart} sx={{ bgcolor: '#0f0f23', px: 4, py: 1.5, borderRadius: '14px', fontSize: '1rem', transition: 'all 0.3s', '&:hover': { bgcolor: '#1a1a3e', transform: 'translateY(-2px)' } }}>
                  أضف للسلة
                </Button>
                <Button variant="contained" size="large" onClick={handleBuyNow} sx={{ bgcolor: '#00d4ff', color: '#0a0a1a', px: 4, py: 1.5, borderRadius: '14px', fontSize: '1rem', transition: 'all 0.3s', '&:hover': { bgcolor: '#00b8e6', transform: 'translateY(-2px)' } }}>
                  شراء الآن
                </Button>
                <IconButton sx={{ border: '2px solid #0f0f23', borderRadius: '14px', transition: 'all 0.3s', '&:hover': { bgcolor: '#0f0f23', color: 'white' } }}>
                  <FavoriteBorder />
                </IconButton>
              </Box>
              <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ p: 3, bgcolor: '#fff', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', gap: 2, transition: 'all 0.3s', '&:hover': { borderColor: '#00d4ff', boxShadow: '0 4px 20px rgba(0,212,255,0.1)' } }}>
                  <LocalShipping sx={{ color: '#00d4ff', fontSize: 32 }} />
                  <Box>
                    <Typography variant="subtitle2" fontWeight={700}>شحن مجاني</Typography>
                    <Typography variant="body2" color="text.secondary">للطلبات فوق 500 ر.س</Typography>
                  </Box>
                </Box>
                <Box sx={{ p: 3, bgcolor: '#fff', borderRadius: '20px', border: '1px solid rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', gap: 2, transition: 'all 0.3s', '&:hover': { borderColor: '#00d4ff', boxShadow: '0 4px 20px rgba(0,212,255,0.1)' } }}>
                  <Support sx={{ color: '#00d4ff', fontSize: 32 }} />
                  <Box>
                    <Typography variant="subtitle2" fontWeight={700}>دعم فني 24/7</Typography>
                    <Typography variant="body2" color="text.secondary">ضمان سنة من الشركة</Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          </Grid>
          {relatedProducts.length > 0 && (
            <Box sx={{ mt: 10 }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 4 }}>منتجات ذات صلة</Typography>
              <Grid container spacing={3}>
                {relatedProducts.map((item) => (
                  <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.id}>
                    <ProductCard
                      id={item.id}
                      name={item.name}
                      price={item.price}
                      image={item.image}
                      description={item.description}
                      rating={item.rating}
                      badge={item.badge}
                      discount={item.discount}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
