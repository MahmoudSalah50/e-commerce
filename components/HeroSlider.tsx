'use client';

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import { Box, Typography, Button, Container } from '@mui/material';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export type SlideType = 'image' | 'video';

export interface SlideItem {
  type: SlideType;
  src: string;
  title?: string;
  subtitle?: string;
  overlay?: boolean;
}

const defaultSlides: SlideItem[] = [
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1920&q=80',
    title: 'تكتكنو - متجرك للإلكترونيات',
    subtitle: 'هواتف، لابتوبات، سماعات وأحدث التقنيات بأفضل الأسعار',
    overlay: true,
  },
  {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80',
    title: 'عروض حصرية على الهواتف الذكية',
    subtitle: 'خصومات تصل إلى 30% على أشهر الماركات العالمية',
    overlay: true,
  },
  {
    type: 'video',
    src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    title: 'تجربة تسوق متكاملة',
    subtitle: 'شحن مجاني • ضمان سنتين • دعم فني 24/7',
    overlay: true,
  },
];

export function HeroSlider({ slides = defaultSlides }: { slides?: SlideItem[] }) {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height: { xs: '70vh', md: '85vh' },
        minHeight: 400,
        overflow: 'hidden',
      }}
    >
      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        spaceBetween={0}
        slidesPerView={1}
        loop
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          bulletClass: 'swiper-pagination-bullet',
          bulletActiveClass: 'swiper-pagination-bullet-active',
        }}
        navigation={{
          prevEl: '.hero-swiper-prev',
          nextEl: '.hero-swiper-next',
        }}
        speed={800}
        effect="fade"
        className="hero-swiper"
        style={
          {
            '--swiper-pagination-color': '#fff',
            '--swiper-pagination-bullet-inactive-opacity': '0.5',
            '--swiper-pagination-bullet-size': '12px',
          } as React.CSSProperties
        }
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                height: '100%',
              }}
            >
              {/* Media (Image or Video) */}
              {slide.type === 'image' ? (
                <Box
                  component="img"
                  src={slide.src}
                  alt={slide.title || ''}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              ) : (
                <Box
                  component="video"
                  src={slide.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              )}

              {/* Overlay */}
              {slide.overlay && (
                <Box
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                  }}
                >
                  <Container
                    sx={{
                      pb: { xs: 6, md: 8 },
                      pt: 4,
                      textAlign: 'center',
                    }}
                  >
                    <Typography
                      variant="h3"
                      sx={{
                        color: 'white',
                        fontWeight: 'bold',
                        mb: 2,
                        textShadow: '0 2px 20px rgba(0,0,0,0.5)',
                        fontSize: { xs: '1.75rem', md: '2.5rem' },
                      }}
                    >
                      {slide.title}
                    </Typography>
                    {slide.subtitle && (
                      <Typography
                        variant="h6"
                        sx={{
                          color: 'rgba(255,255,255,0.95)',
                          mb: 3,
                          maxWidth: 600,
                          mx: 'auto',
                          textShadow: '0 1px 10px rgba(0,0,0,0.5)',
                          fontSize: { xs: '1rem', md: '1.25rem' },
                        }}
                      >
                        {slide.subtitle}
                      </Typography>
                    )}
                    <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                      <Button
                        variant="contained"
                        sx={{
                          backgroundColor: 'white',
                          color: '#667eea',
                          fontWeight: 'bold',
                          px: 3,
                          py: 1.5,
                        }}
                      >
                        ابدأ الآن
                      </Button>
                      <Button
                        variant="outlined"
                        component="a"
                        href="#pricing"
                        sx={{
                          borderColor: 'white',
                          color: 'white',
                          fontWeight: 'bold',
                          px: 3,
                          py: 1.5,
                        }}
                      >
                        اعرف المزيد
                      </Button>
                    </Box>
                  </Container>
                </Box>
              )}
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Arrows */}
      <Box
        className="hero-swiper-prev"
        sx={{
          position: 'absolute',
          left: { xs: 8, md: 24 },
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          width: 48,
          height: 48,
          borderRadius: '50%',
          bgcolor: 'rgba(255,255,255,0.2)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s',
          color: 'white',
          '&:hover': {
            bgcolor: 'rgba(255,255,255,0.35)',
          },
          '&::after': {
            content: '"‹"',
            fontSize: 32,
            fontWeight: 'bold',
            lineHeight: 1,
          },
        }}
      />
      <Box
        className="hero-swiper-next"
        sx={{
          position: 'absolute',
          right: { xs: 8, md: 24 },
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 10,
          width: 48,
          height: 48,
          borderRadius: '50%',
          bgcolor: 'rgba(255,255,255,0.2)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s',
          color: 'white',
          '&:hover': {
            bgcolor: 'rgba(255,255,255,0.35)',
          },
          '&::after': {
            content: '"›"',
            fontSize: 32,
            fontWeight: 'bold',
            lineHeight: 1,
          },
        }}
      />
    </Box>
  );
}
