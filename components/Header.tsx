'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  IconButton,
  InputBase,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material';
import {
  Menu,
  Search,
  ShoppingCart,
  Person,
  Smartphone,
  Computer,
  Headphones,
  Close,
} from '@mui/icons-material';

const navLinks = [
  { label: 'الرئيسية', href: '/' },
  { label: 'المنتجات', href: '/products' },
  { label: 'السلة', href: '/cart' },
  { label: 'من نحن', href: '/about' },
  { label: 'العروض', href: '/#pricing' },
  { label: 'تواصل معنا', href: '/contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a3e 50%, #0d0d1f 100%)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {/* Top bar */}
      <Box
        sx={{
          bgcolor: 'rgba(0,0,0,0.2)',
          py: 0.5,
          px: 2,
          display: { xs: 'none', md: 'flex' },
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
          🚚 شحن مجاني للطلبات فوق 500 ر.س
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button size="small" color="inherit" sx={{ fontSize: '0.75rem' }}>
            تتبع الطلب
          </Button>
          <Button size="small" color="inherit" sx={{ fontSize: '0.75rem' }}>
            دعم فني
          </Button>
        </Box>
      </Box>

      <Toolbar sx={{ py: 1, justifyContent: 'space-between', gap: 2 }}>
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #00d4ff 0%, #7c3aed 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Smartphone sx={{ color: 'white', fontSize: 24 }} />
          </Box>
          <Typography
            variant="h6"
            component={Link}
            href="/"
            sx={{
              fontWeight: 800,
              color: 'white',
              textDecoration: 'none',
              letterSpacing: '-0.5px',
              '& span': { color: '#00d4ff' },
            }}
          >
            تك<span>تكنو</span>
          </Typography>
        </Box>

        {/* Search - Desktop */}
        <Box
          sx={{
            flex: 1,
            maxWidth: 500,
            mx: 4,
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            bgcolor: 'rgba(255,255,255,0.08)',
            borderRadius: '12px',
            px: 2,
            py: 0.75,
          }}
        >
          <Search sx={{ color: 'rgba(255,255,255,0.5)', mr: 1 }} />
          <InputBase
            placeholder="ابحث عن هاتف، لابتوب، إكسسوارات..."
            sx={{
              color: 'white',
              flex: 1,
              '& input::placeholder': { opacity: 0.7 },
            }}
          />
        </Box>

        {/* Nav - Desktop */}
        <Box sx={{ display: { xs: 'none', lg: 'flex' }, gap: 0.5 }}>
          {navLinks.map((link) => (
            <Button
              key={link.label}
              component={Link}
              href={link.href}
              color="inherit"
              sx={{
                fontSize: '0.9rem',
                fontWeight: 500,
                '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' },
              }}
            >
              {link.label}
            </Button>
          ))}
        </Box>

        {/* Actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <IconButton color="inherit" onClick={() => setSearchOpen(!searchOpen)} sx={{ display: { md: 'none' } }}>
            <Search />
          </IconButton>
          <IconButton component={Link} href="/cart" color="inherit" sx={{ position: 'relative' }}>
            <ShoppingCart />
            {totalItems > 0 && (
              <Box
                sx={{
                  position: 'absolute',
                  top: 4,
                  right: 4,
                  bgcolor: '#00d4ff',
                  color: '#0f0f23',
                  fontSize: '0.65rem',
                  fontWeight: 'bold',
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {totalItems}
              </Box>
            )}
          </IconButton>
          <IconButton color="inherit" sx={{ display: { xs: 'none', sm: 'flex' } }}>
            <Person />
          </IconButton>
          <IconButton color="inherit" onClick={() => setMobileOpen(true)} sx={{ display: { lg: 'none' } }}>
            <Menu />
          </IconButton>
        </Box>
      </Toolbar>

      {/* Mobile Search */}
      {searchOpen && (
        <Box sx={{ px: 2, pb: 2, display: { md: 'none' } }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              bgcolor: 'rgba(255,255,255,0.08)',
              borderRadius: '12px',
              px: 2,
              py: 1,
            }}
          >
            <Search sx={{ color: 'rgba(255,255,255,0.5)', mr: 1 }} />
            <InputBase
              placeholder="ابحث..."
              autoFocus
              sx={{ color: 'white', flex: 1 }}
            />
            <IconButton size="small" color="inherit" onClick={() => setSearchOpen(false)}>
              <Close />
            </IconButton>
          </Box>
        </Box>
      )}

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            bgcolor: '#0f0f23',
            color: 'white',
          },
        }}
      >
        <Box sx={{ py: 2, px: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6" fontWeight="bold">
              القائمة
            </Typography>
            <IconButton color="inherit" onClick={() => setMobileOpen(false)}>
              <Close />
            </IconButton>
          </Box>
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.label} disablePadding>
                <ListItemButton component={Link} href={link.href} onClick={() => setMobileOpen(false)}>
                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Button variant="contained" fullWidth startIcon={<Person />} sx={{ bgcolor: '#00d4ff', color: '#0f0f23' }}>
              تسجيل الدخول
            </Button>
            <Button component={Link} href="/cart" variant="outlined" fullWidth startIcon={<ShoppingCart />} sx={{ borderColor: '#00d4ff', color: '#00d4ff' }}>
              السلة ({totalItems})
            </Button>
          </Box>
        </Box>
      </Drawer>
    </AppBar>
  );
}
