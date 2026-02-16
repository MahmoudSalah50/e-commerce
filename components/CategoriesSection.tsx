'use client';

import { useRef } from 'react';
import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { Smartphone, Computer, Headphones, Watch, Gamepad, Cable } from '@mui/icons-material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const categories = [
  { icon: Smartphone, label: 'الهواتف', count: '250+', color: '#00d4ff', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80' },
  { icon: Computer, label: 'اللابتوبات', count: '120+', color: '#7c3aed', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80' },
  { icon: Headphones, label: 'سماعات', count: '80+', color: '#f43f5e', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80' },
  { icon: Watch, label: 'الساعات', count: '95+', color: '#22c55e', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80' },
  { icon: Gamepad, label: 'الألعاب', count: '60+', color: '#f59e0b', image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&q=80' },
  { icon: Cable, label: 'إكسسوارات', count: '200+', color: '#ec4899', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
];

export function CategoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!gridRef.current) return;
      const cards = gsap.utils.toArray<HTMLElement>(gridRef.current.children);
      cards.forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: 'top 90%' },
          y: 50,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.08,
          ease: 'power3.out',
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <Box ref={sectionRef} component="section" sx={{ py: 8, bgcolor: '#fff' }}>
      <Container>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="overline" sx={{ color: '#00d4ff', fontWeight: 700, letterSpacing: 2 }}>
            تصفح حسب الفئة
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f0f23', mt: 1 }}>
            تسوق بالإلكترونيات
          </Typography>
        </Box>
        <Grid container spacing={3} ref={gridRef}>
          {categories.map((cat) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={cat.label}>
              <Card
                sx={{
                  position: 'relative',
                  height: 200,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  borderRadius: '24px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  border: '1px solid rgba(0,0,0,0.04)',
                  '&:hover': {
                    transform: 'translateY(-8px) scale(1.02)',
                    boxShadow: '0 24px 48px rgba(0,0,0,0.12)',
                    '& .cat-overlay': { opacity: 0.92 },
                    '& .cat-image': { transform: 'scale(1.1)' },
                  },
                }}
              >
                <Box
                  className="cat-image"
                  component="img"
                  src={cat.image}
                  alt={cat.label}
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s ease',
                  }}
                />
                <Box
                  className="cat-overlay"
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: `linear-gradient(135deg, ${cat.color}dd 0%, ${cat.color}99 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    transition: 'opacity 0.3s',
                  }}
                >
                  <cat.icon sx={{ fontSize: 48, color: 'white', mb: 1 }} />
                  <Typography variant="h6" sx={{ color: 'white', fontWeight: 700 }}>
                    {cat.label}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                    {cat.count} منتج
                  </Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
