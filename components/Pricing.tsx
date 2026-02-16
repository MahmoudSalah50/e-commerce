'use client';

import { Box, Container, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { Check } from '@mui/icons-material';

const plans = [
  {
    name: 'عضوية أساسية',
    price: 'مجاني',
    description: 'تصفح وعروض محدودة',
    features: ['عروض أسبوعية', 'دعم البريد الإلكتروني', 'شحن عادي'],
    color: '#00d4ff',
    popular: false,
  },
  {
    name: 'عضوية بريميوم',
    price: '49',
    period: '/شهر',
    description: 'للعملاء الدائمين',
    features: ['عروض حصرية', 'شحن مجاني', 'ضمان إضافي سنة', 'دعم أولوية'],
    color: '#7c3aed',
    popular: true,
  },
  {
    name: 'عضوية VIP',
    price: '99',
    period: '/شهر',
    description: 'أفضل تجربة تسوق',
    features: ['كل مميزات بريميوم', 'خصم 10% دائم', 'ضمان 3 سنوات', 'دعم فني 24/7'],
    color: '#00d4ff',
    popular: false,
  },
];

export function PricingSection() {
  return (
    <Box sx={{ py: 8, backgroundColor: '#f5f5f5' }}>
      <Container>
        <Typography
          variant="h4"
          sx={{ textAlign: 'center', mb: 2, fontWeight: 'bold', color: '#333' }}
        >
          باقات العضوية
        </Typography>
        <Typography
          variant="body1"
          sx={{ textAlign: 'center', mb: 4, color: 'text.secondary' }}
        >
          استمتع بمزايا حصرية ووفر أكثر
        </Typography>
        <Grid container spacing={3} justifyContent="center">
          {plans.map((plan, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  border: plan.popular ? '2px solid #7c3aed' : 'none',
                  boxShadow: plan.popular ? '0 8px 24px rgba(124,58,237,0.25)' : '0 4px 12px rgba(0,0,0,0.08)',
                  transition: 'transform 0.3s',
                  '&:hover': { transform: 'translateY(-4px)' },
                }}
              >
                {plan.popular && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -12,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      bgcolor: '#7c3aed',
                      color: 'white',
                      px: 2,
                      py: 0.5,
                      borderRadius: 2,
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                    }}
                  >
                    الأكثر شعبية
                  </Box>
                )}
                <CardContent sx={{ flexGrow: 1, pt: plan.popular ? 3 : 2 }}>
                  <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {plan.name}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'baseline', mb: 2 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: plan.color }}>
                      {plan.price}
                    </Typography>
                    {plan.period && (
                      <Typography variant="body2" color="text.secondary" sx={{ mr: 0.5 }}>
                        {plan.period}
                      </Typography>
                    )}
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {plan.description}
                  </Typography>
                  <Box sx={{ mb: 3 }}>
                    {plan.features.map((feature, i) => (
                      <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Check sx={{ fontSize: 18, color: plan.color }} />
                        <Typography variant="body2">{feature}</Typography>
                      </Box>
                    ))}
                  </Box>
                  <Button
                    variant={plan.popular ? 'contained' : 'outlined'}
                    fullWidth
                    sx={{
                      bgcolor: plan.popular ? plan.color : 'transparent',
                      borderColor: plan.color,
                      color: plan.popular ? 'white' : plan.color,
                    }}
                  >
                    ابدأ الآن
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
