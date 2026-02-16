'use client';

import { Box, Container, Typography } from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { products } from '@/data/products';
import { ProductCard } from './ProductCard';
import 'swiper/css';
import 'swiper/css/navigation';

export function ProductsSlider() {
  return (
    <Box sx={{ py: 8, bgcolor: '#fff', position: 'relative' }}>
      <Container sx={{ position: 'relative', '& .swiper': { pb: 2 } }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography variant="overline" sx={{ color: '#00d4ff', fontWeight: 700, letterSpacing: 2 }}>
            العروض الحصرية
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#0f0f23', mt: 1 }}>
            أفضل العروض لك
          </Typography>
        </Box>
        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            480: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          navigation={{
            prevEl: '.products-swiper-prev',
            nextEl: '.products-swiper-next',
          }}
          loop
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                description={product.description}
                rating={product.rating}
                badge={product.badge}
                discount={product.discount}
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <Box
          className="products-swiper-prev"
          sx={{
            position: 'absolute',
            right: { xs: 8, md: 24 },
            top: '45%',
            zIndex: 10,
            width: 48,
            height: 48,
            borderRadius: '50%',
            bgcolor: 'rgba(15,15,35,0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'white',
            transition: 'all 0.3s',
            '&:hover': { bgcolor: '#00d4ff', color: '#0a0a1a', transform: 'scale(1.1)' },
          }}
        >
          ‹
        </Box>
        <Box
          className="products-swiper-next"
          sx={{
            position: 'absolute',
            left: { xs: 8, md: 24 },
            top: '45%',
            zIndex: 10,
            width: 48,
            height: 48,
            borderRadius: '50%',
            bgcolor: 'rgba(15,15,35,0.9)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: 'white',
            fontSize: 24,
            fontWeight: 'bold',
            transition: 'all 0.3s',
            '&:hover': { bgcolor: '#00d4ff', color: '#0a0a1a', transform: 'scale(1.1)' },
          }}
        >
          ›
        </Box>
      </Container>
    </Box>
  );
}
