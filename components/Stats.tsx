'use client';

import { Box, Card, CardContent, Container, Grid, Typography } from '@mui/material';
import { TrendingUp } from '@mui/icons-material';

interface StatCardProps {
  number: string;
  label: string;
  description: string;
}

function StatCard({ number, label, description }: StatCardProps) {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a3e 100%)',
        color: 'white',
        boxShadow: '0 8px 16px rgba(0, 0, 0, 0.1)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          right: 0,
          opacity: 0.1,
          fontSize: '100px',
        },
      }}
    >
      <CardContent sx={{ pt: 4, pb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <TrendingUp sx={{ fontSize: '40px' }} />
        </Box>
        <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 1 }}>
          {number}
        </Typography>
        <Typography variant="h6" sx={{ mb: 1 }}>
          {label}
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.9 }}>
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}

export function StatsSection() {
  const stats = [
    { number: '50K+', label: 'عميل سعيد', description: 'في المملكة والخليج' },
    { number: '800+', label: 'منتج إلكتروني', description: 'من أفضل الماركات العالمية' },
    { number: '24/7', label: 'دعم فني', description: 'متاح دائماً لمساعدتك' },
  ];

  return (
    <Box sx={{ py: 8, backgroundColor: '#f5f5f5' }}>
      <Container>
        <Grid container spacing={3}>
        {stats.map((stat, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
            <StatCard {...stat} />
          </Grid>
        ))}
      </Grid>
      </Container>
    </Box>
  );
}
