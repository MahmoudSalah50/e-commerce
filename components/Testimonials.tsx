'use client';

import { Box, Card, CardContent, Container, Typography, Grid, Rating } from '@mui/material';

interface TestimonialProps {
  name: string;
  role: string;
  message: string;
  rating: number;
  image?: string;
}

export function TestimonialCard({ name, role, message, rating }: TestimonialProps) {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        boxShadow: '0 8px 16px rgba(31, 38, 135, 0.15)',
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Rating value={rating} readOnly sx={{ mb: 2 }} />
        <Typography variant="body1" sx={{ mb: 3, fontStyle: 'italic', color: '#444' }}>
          "{message}"
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 0.5 }}>
          {name}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {role}
        </Typography>
      </CardContent>
    </Card>
  );
}

export function TestimonialsSection() {
  const testimonials: TestimonialProps[] = [
    {
      name: 'أحمد الشمري',
      role: 'عميل منذ 2023',
      message: 'اشتريت آيفون 15 من تكتكنو، الشحن سريع والضمان أصلي. أنصح بشدة!',
      rating: 5,
    },
    {
      name: 'نورة العتيبي',
      role: 'مشترية لابتوب',
      message: 'أفضل متجر إلكترونيات. الدعم الفني ساعدني في اختيار اللابتوب المناسب.',
      rating: 5,
    },
    {
      name: 'خالد القحطاني',
      role: 'عميل VIP',
      message: 'الأسعار منافسة والمنتجات أصلية. أصبحت أطلب كل إلكترونياتي من هنا.',
      rating: 5,
    },
  ];

  return (
    <Box sx={{ pt: 6, pb: 6, backgroundColor: '#fff' }}>
      <Container>
      <Typography
        variant="h4"
        sx={{
          textAlign: 'center',
          mb: 4,
          fontWeight: 'bold',
          color: '#333',
        }}
      >
        آراء المستخدمين
      </Typography>

      <Grid container spacing={3}>
        {testimonials.map((testimonial, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
            <TestimonialCard {...testimonial} />
          </Grid>
        ))}
      </Grid>
      </Container>
    </Box>
  );
}
