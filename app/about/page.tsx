'use client';

import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Verified, LocalShipping, Support, Security } from '@mui/icons-material';

const values = [
  {
    icon: Verified,
    title: 'منتجات أصلية 100%',
    desc: 'جميع منتجاتنا من وكلاء معتمدين مع ضمان الشركة المصنعة',
    color: '#00d4ff',
  },
  {
    icon: LocalShipping,
    title: 'شحن سريع وآمن',
    desc: 'توصيل لجميع مناطق المملكة خلال 2-4 أيام مع تتبع مباشر',
    color: '#7c3aed',
  },
  {
    icon: Support,
    title: 'دعم فني 24/7',
    desc: 'فريق دعم متخصص لمساعدتك قبل وبعد الشراء',
    color: '#22c55e',
  },
  {
    icon: Security,
    title: 'دفع آمن',
    desc: 'معاملات مشفرة وآمنة مع خيارات دفع متعددة',
    color: '#f59e0b',
  },
];

export default function AboutPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fc' }}>
      <Header />
      <Box sx={{ py: 8 }}>
        <Container>
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography variant="overline" sx={{ color: '#00d4ff', fontWeight: 700, letterSpacing: 2 }}>
              من نحن
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#0f0f23', mt: 1 }}>
              تكتكنو - متجرك الموثوق للإلكترونيات
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', mt: 2 }}>
              نقدم أحدث الهواتف واللابتوبات والإكسسوارات بأفضل الأسعار وضمان وجودة عالية.
            </Typography>
          </Box>
          <Grid container spacing={4}>
            {values.map(({ icon: Icon, title, desc, color }) => (
              <Grid size={{ xs: 12, sm: 6 }} key={title}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    borderRadius: '20px',
                    border: '1px solid rgba(0,0,0,0.06)',
                    height: '100%',
                    transition: 'all 0.3s',
                    '&:hover': {
                      boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 64,
                      height: 64,
                      borderRadius: '16px',
                      bgcolor: `${color}20`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2,
                    }}
                  >
                    <Icon sx={{ fontSize: 32, color }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                    {title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {desc}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
