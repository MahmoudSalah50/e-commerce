'use client';

import NextLink from 'next/link';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
  InputBase,
  Button,
} from '@mui/material';
import {
  Smartphone,
  Facebook,
  Twitter,
  Instagram,
  YouTube,
  LocationOn,
  Phone,
  Email,
  Send,
} from '@mui/icons-material';

const footerLinks = {
  تسوق: [
    { label: 'الهواتف الذكية', href: '/products?cat=هواتف' },
    { label: 'اللابتوبات', href: '/products?cat=لابتوبات' },
    { label: 'سماعات الرأس', href: '/products?cat=سماعات' },
    { label: 'الساعات الذكية', href: '/products?cat=ساعات' },
    { label: 'الإكسسوارات', href: '/products' },
  ],
  المساعدة: [
    { label: 'الأسئلة الشائعة', href: '/#faq' },
    { label: 'السلة', href: '/cart' },
    { label: 'تتبع الطلب', href: '/products' },
    { label: 'الشحن والتوصيل', href: '/about' },
    { label: 'الاستبدال والإرجاع', href: '/contact' },
    { label: 'الدعم الفني', href: '/contact' },
  ],
  الشركة: [
    { label: 'من نحن', href: '/about' },
    { label: 'الوظائف', href: '/contact' },
    { label: 'المدونة', href: '/' },
    { label: 'اتصل بنا', href: '/contact' },
    { label: 'الشروط والأحكام', href: '/contact' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: YouTube, href: '#', label: 'YouTube' },
];

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        background: 'linear-gradient(180deg, #0a0a1a 0%, #0f0f23 100%)',
        color: 'white',
        pt: 8,
        pb: 2,
      }}
    >
      {/* Newsletter CTA */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, rgba(0,212,255,0.15) 0%, rgba(124,58,237,0.15) 100%)',
          borderRadius: '16px',
          p: 4,
          mb: 6,
          mx: 2,
        }}
      >
        <Container>
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
                اشترك في نشرتنا
              </Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                احصل على آخر العروض والمنتجات الجديدة مباشرة في بريدك
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  display: 'flex',
                  gap: 1,
                  bgcolor: 'rgba(0,0,0,0.3)',
                  borderRadius: '12px',
                  p: 0.5,
                }}
              >
                <InputBase
                  placeholder="بريدك الإلكتروني"
                  sx={{
                    flex: 1,
                    color: 'white',
                    px: 2,
                    '& input::placeholder': { color: 'rgba(255,255,255,0.6)' },
                  }}
                />
                <Button
                  variant="contained"
                  endIcon={<Send />}
                  sx={{
                    bgcolor: '#00d4ff',
                    color: '#0a0a1a',
                    fontWeight: 'bold',
                    px: 3,
                    '&:hover': { bgcolor: '#00b8e6' },
                  }}
                >
                  اشترك
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container>
        <Grid container spacing={6}>
          {/* Brand */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #00d4ff 0%, #7c3aed 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Smartphone sx={{ color: 'white', fontSize: 28 }} />
              </Box>
              <Typography variant="h5" fontWeight={800}>
                تك<span style={{ color: '#00d4ff' }}>تكنو</span>
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mb: 2, maxWidth: 280 }}>
              متجرك الموثوق للإلكترونيات بأفضل الأسعار وضمان وجودة عالية
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <IconButton
                  key={label}
                  href={href}
                  sx={{
                    color: 'rgba(255,255,255,0.7)',
                    bgcolor: 'rgba(255,255,255,0.05)',
                    '&:hover': { bgcolor: '#00d4ff', color: '#0a0a1a' },
                  }}
                >
                  <Icon />
                </IconButton>
              ))}
            </Box>
            <Box sx={{ mt: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <LocationOn sx={{ fontSize: 18, color: '#00d4ff' }} />
                <Typography variant="body2">الرياض، المملكة العربية السعودية</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Phone sx={{ fontSize: 18, color: '#00d4ff' }} />
                <Typography variant="body2">+966 50 123 4567</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Email sx={{ fontSize: 18, color: '#00d4ff' }} />
                <Typography variant="body2">info@tectono.com</Typography>
              </Box>
            </Box>
          </Grid>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <Grid size={{ xs: 6, md: 2 }} key={title}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                {title}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {links.map((link) => (
                  <Link
                    key={link.label}
                    component={NextLink}
                    href={link.href}
                    sx={{
                      color: 'rgba(255,255,255,0.7)',
                      textDecoration: 'none',
                      fontSize: '0.9rem',
                      '&:hover': { color: '#00d4ff' },
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.1)' }} />

        {/* Bottom */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
            © 2026 تكتكنو. جميع الحقوق محفوظة.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Link href="#" sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', textDecoration: 'none' }}>
              سياسة الخصوصية
            </Link>
            <Link href="#" sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', textDecoration: 'none' }}>
              الشروط والأحكام
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
