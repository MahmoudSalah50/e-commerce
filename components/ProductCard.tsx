'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { Card, CardContent, Box, Typography, Button, IconButton } from '@mui/material';
import { AddShoppingCart, FavoriteBorder, Visibility } from '@mui/icons-material';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Swal from 'sweetalert2';
import type { QuickViewProduct } from './QuickView';
import { useCart } from '@/context/CartContext';
import { getProductById } from '@/data/products';

export interface ProductCardProps extends QuickViewProduct {
  id?: string;
  onQuickView?: (product: QuickViewProduct) => void;
}

export function ProductCard({
  id,
  name,
  price,
  image,
  discount,
  badge,
  description,
  rating,
  onQuickView,
}: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  useGSAP(
    () => {
      if (!cardRef.current) return;
      gsap.from(cardRef.current, {
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        y: 40,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
      });
    },
    { dependencies: [] }
  );

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (id) {
      const product = getProductById(id);
      if (product) addToCart(product);
    }
    Swal.fire({
      icon: 'success',
      title: 'تمت الإضافة!',
      text: `تم إضافة ${name} إلى السلة`,
      confirmButtonColor: '#00d4ff',
      timer: 2000,
      timerProgressBar: true,
    });
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    onQuickView?.({
      id,
      name,
      price,
      image,
      description,
      rating,
      discount,
      badge,
    });
  };

  const cardContent = (
    <Card
      ref={cardRef}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#fff',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        border: '1px solid rgba(0,0,0,0.04)',
        '&:hover': {
          transform: 'translateY(-12px)',
          boxShadow: '0 28px 56px rgba(0,212,255,0.15)',
          borderColor: 'rgba(0,212,255,0.4)',
          '& .product-image': { transform: 'scale(1.1)' },
          '& .product-actions': { opacity: 1, transform: 'translateX(-50%) translateY(0)' },
          '& .quick-view-btn': { opacity: 1 },
          '& .product-title': { color: '#00d4ff' },
        },
      }}
    >
      <Box sx={{ position: 'relative', overflow: 'hidden', pt: '100%' }}>
        <Box
          className="product-image"
          component="img"
          src={image}
          alt={name}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
          }}
        />
        {badge && (
          <Box sx={{ position: 'absolute', top: 14, right: 14, bgcolor: '#00d4ff', color: '#0a0a1a', px: 1.5, py: 0.5, borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold', boxShadow: '0 2px 8px rgba(0,212,255,0.4)' }}>
            {badge}
          </Box>
        )}
        {discount && (
          <Box sx={{ position: 'absolute', top: 14, left: 14, bgcolor: '#ef4444', color: 'white', px: 1.5, py: 0.5, borderRadius: '12px', fontSize: '0.75rem', fontWeight: 'bold', boxShadow: '0 2px 8px rgba(239,68,68,0.4)' }}>
            {discount}
          </Box>
        )}
        {onQuickView && (
          <IconButton
            className="quick-view-btn"
            onClick={handleQuickView}
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              bgcolor: 'rgba(255,255,255,0.95)',
              color: '#0f0f23',
              opacity: 0,
              transition: 'all 0.3s',
              width: 56,
              height: 56,
              '&:hover': { bgcolor: '#00d4ff', color: 'white', transform: 'translate(-50%, -50%) scale(1.1)' },
            }}
          >
            <Visibility />
          </IconButton>
        )}
        <Box
          className="product-actions"
          sx={{
            position: 'absolute',
            bottom: 16,
            left: '50%',
            transform: 'translateX(-50%) translateY(20px)',
            display: 'flex',
            gap: 1,
            opacity: 0,
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            bgcolor: 'rgba(15,15,35,0.9)',
            backdropFilter: 'blur(12px)',
            p: 0.75,
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <Button
            size="small"
            variant="contained"
            startIcon={<AddShoppingCart />}
            onClick={handleAddToCart}
            sx={{
              bgcolor: '#00d4ff',
              color: '#0a0a1a',
              borderRadius: '12px',
              transition: 'all 0.3s',
              '&:hover': { bgcolor: '#00b8e6', transform: 'scale(1.05)' },
            }}
          >
            أضف
          </Button>
          <IconButton
            size="small"
            sx={{
              border: '1px solid rgba(255,255,255,0.3)',
              color: 'white',
              borderRadius: '12px',
              transition: 'all 0.3s',
              '&:hover': { bgcolor: 'rgba(255,255,255,0.2)', transform: 'scale(1.05)' },
            }}
          >
            <FavoriteBorder fontSize="small" />
          </IconButton>
        </Box>
      </Box>
      <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
        <Typography className="product-title" variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5, transition: 'color 0.3s' }}>
          {name}
        </Typography>
        <Typography variant="h6" sx={{ color: '#00d4ff', fontWeight: 800, fontSize: '1.1rem' }}>
          {price}
        </Typography>
      </CardContent>
    </Card>
  );

  if (id) {
    return (
      <Link href={`/products/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        {cardContent}
      </Link>
    );
  }
  return cardContent;
}
