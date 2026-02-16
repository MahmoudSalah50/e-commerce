'use client';

import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  Button,
  IconButton,
  Grid,
  Rating,
} from '@mui/material';
import { Close, AddShoppingCart, FavoriteBorder } from '@mui/icons-material';
import Swal from 'sweetalert2';
import { useCart } from '@/context/CartContext';
import { getProductById } from '@/data/products';

export interface QuickViewProduct {
  id?: string;
  name: string;
  price: string;
  image: string;
  description?: string;
  rating?: number;
  discount?: string;
  badge?: string;
}

interface QuickViewProps {
  open: boolean;
  onClose: () => void;
  product: QuickViewProduct | null;
}

export function QuickView({ open, onClose, product }: QuickViewProps) {
  const { addToCart } = useCart();
  if (!product) return null;

  const handleAddToCart = () => {
    if (product.id) {
      const p = getProductById(product.id);
      if (p) addToCart(p);
    }
    Swal.fire({
      icon: 'success',
      title: 'تمت الإضافة!',
      text: `تم إضافة ${product.name} إلى السلة`,
      confirmButtonColor: '#00d4ff',
      timer: 2000,
      timerProgressBar: true,
    });
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '20px',
          overflow: 'hidden',
          maxHeight: '90vh',
        },
      }}
    >
      <IconButton
        onClick={onClose}
        sx={{
          position: 'absolute',
          top: 12,
          right: 12,
          zIndex: 1,
          bgcolor: 'rgba(0,0,0,0.5)',
          color: 'white',
          '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' },
        }}
      >
        <Close />
      </IconButton>

      <DialogContent sx={{ p: 0 }}>
        <Grid container>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                position: 'relative',
                pt: '100%',
                bgcolor: '#f5f5f5',
              }}
            >
              <Box
                component="img"
                src={product.image}
                alt={product.name}
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  p: 3,
                }}
              />
              {product.badge && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    bgcolor: '#00d4ff',
                    color: '#0a0a1a',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: '8px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                  }}
                >
                  {product.badge}
                </Box>
              )}
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }} sx={{ p: { xs: 2, md: 4 }, display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              {product.name}
            </Typography>
            {product.rating != null && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Rating value={product.rating} readOnly size="small" />
                <Typography variant="body2" color="text.secondary">
                  {product.rating}/5
                </Typography>
              </Box>
            )}
            <Typography variant="h4" sx={{ color: '#00d4ff', fontWeight: 800, mb: 2 }}>
              {product.price}
            </Typography>
            {product.description && (
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3, flexGrow: 1 }}>
                {product.description}
              </Typography>
            )}
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                startIcon={<AddShoppingCart />}
                onClick={handleAddToCart}
                sx={{
                  bgcolor: '#0f0f23',
                  px: 3,
                  py: 1.5,
                  borderRadius: '12px',
                  '&:hover': { bgcolor: '#1a1a3e' },
                }}
              >
                أضف للسلة
              </Button>
              <Button
                variant="outlined"
                startIcon={<FavoriteBorder />}
                sx={{
                  borderColor: '#0f0f23',
                  color: '#0f0f23',
                  borderRadius: '12px',
                  '&:hover': { borderColor: '#00d4ff', color: '#00d4ff' },
                }}
              >
                المفضلة
              </Button>
              <Button
                variant="outlined"
                onClick={onClose}
                sx={{
                  borderColor: '#0f0f23',
                  color: '#0f0f23',
                  borderRadius: '12px',
                }}
              >
                عرض كامل
              </Button>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
    </Dialog>
  );
}
