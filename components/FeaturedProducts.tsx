'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { Box, Container, Typography, Grid, Button } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ProductCard } from './ProductCard';
import { QuickView } from './QuickView';
import type { QuickViewProduct } from './QuickView';
import { products } from '@/data/products';

gsap.registerPlugin(ScrollTrigger);

const featuredProducts = products.slice(0, 6);

export function FeaturedProducts() {
  const [quickViewProduct, setQuickViewProduct] = useState<QuickViewProduct | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
    },
    { scope: sectionRef }
  );

  return (
    <Box ref={sectionRef} component="section" sx={{ py: 8, bgcolor: '#f8f9fc' }} id="products">
      <Container>
        <Box ref={titleRef} sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="overline"
            sx={{ color: '#00d4ff', fontWeight: 700, letterSpacing: 2 }}
          >
            المنتجات المميزة
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f0f23', mt: 1 }}>
            أحدث الإلكترونيات
          </Typography>
        </Box>
        <Grid container spacing={3}>
          {featuredProducts.map((product) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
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
        <QuickView
          open={!!quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          product={quickViewProduct}
        />
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Button
            variant="outlined"
            component={Link}
            href="/products"
            endIcon={<ArrowBack />}
            sx={{
              borderColor: '#0f0f23',
              color: '#0f0f23',
              px: 4,
              py: 1.5,
              fontWeight: 600,
              '&:hover': { borderColor: '#00d4ff', color: '#00d4ff', bgcolor: 'rgba(0,212,255,0.05)' },
            }}
          >
            عرض الكل
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
