'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  InputAdornment,
  MenuItem,
  Chip,
} from '@mui/material';
import { Search } from '@mui/icons-material';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { QuickView } from '@/components/QuickView';
import type { QuickViewProduct } from '@/components/QuickView';
import { products } from '@/data/products';

const categories = ['الكل', 'هواتف', 'لابتوبات', 'سماعات', 'ساعات', 'أجهزة لوحية'];

function ProductsContent() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get('cat');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(catParam || 'الكل');
  const [quickViewProduct, setQuickViewProduct] = useState<QuickViewProduct | null>(null);

  useEffect(() => {
    if (catParam) setCategory(catParam);
  }, [catParam]);

  const filtered = products.filter((p) => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'الكل' || p.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fc' }}>
      <Header />
      <Box sx={{ pt: 4, pb: 8 }}>
        <Container>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 4, color: '#0f0f23' }}>
            جميع المنتجات
          </Typography>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              gap: 2,
              mb: 4,
            }}
          >
            <TextField
              placeholder="ابحث عن منتج..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
              sx={{
                maxWidth: 400,
                '& .MuiOutlinedInput-root': {
                  borderRadius: '16px',
                  bgcolor: 'white',
                },
              }}
            />
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
              {categories.map((cat) => (
                <Chip
                  key={cat}
                  label={cat}
                  onClick={() => setCategory(cat)}
                  sx={{
                    borderRadius: '12px',
                    fontWeight: 600,
                    bgcolor: category === cat ? '#0f0f23' : 'white',
                    color: category === cat ? 'white' : '#0f0f23',
                    '&:hover': {
                      bgcolor: category === cat ? '#1a1a3e' : 'rgba(0,212,255,0.1)',
                    },
                  }}
                />
              ))}
            </Box>
          </Box>
          <Grid container spacing={3}>
          {filtered.map((product) => (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={product.id}>
              <ProductCard
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                description={product.description}
                rating={product.rating}
                badge={product.badge}
                discount={product.discount}
                onQuickView={setQuickViewProduct}
              />
            </Grid>
          ))}
          </Grid>
          {filtered.length === 0 && (
            <Typography variant="h6" color="text.secondary" sx={{ textAlign: 'center', py: 8 }}>
              لا توجد منتجات مطابقة
            </Typography>
          )}
        </Container>
      </Box>
      <QuickView
        open={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        product={quickViewProduct}
      />
      <Footer />
    </Box>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>جاري التحميل...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
