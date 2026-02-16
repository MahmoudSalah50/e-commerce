'use client';

import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ContactForm } from '@/components/ContactForm';
import { LocationOn, Phone, Email, Schedule } from '@mui/icons-material';

export default function ContactPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fc' }}>
      <Header />
      <Box sx={{ py: 8 }}>
        <Container>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography variant="overline" sx={{ color: '#00d4ff', fontWeight: 700, letterSpacing: 2 }}>
              تواصل معنا
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, color: '#0f0f23', mt: 1 }}>
              نسعد بتواصلك
            </Typography>
          </Box>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: '20px',
                  border: '1px solid rgba(0,0,0,0.06)',
                  height: '100%',
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                  معلومات التواصل
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <LocationOn sx={{ color: '#00d4ff', mt: 0.5 }} />
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600}>العنوان</Typography>
                      <Typography variant="body2" color="text.secondary">
                        الرياض، حي النخيل، شارع الملك فهد
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <Phone sx={{ color: '#00d4ff', mt: 0.5 }} />
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600}>الهاتف</Typography>
                      <Typography variant="body2" color="text.secondary">
                        +966 50 123 4567
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <Email sx={{ color: '#00d4ff', mt: 0.5 }} />
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600}>البريد</Typography>
                      <Typography variant="body2" color="text.secondary">
                        info@tectono.com
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <Schedule sx={{ color: '#00d4ff', mt: 0.5 }} />
                    <Box>
                      <Typography variant="subtitle2" fontWeight={600}>ساعات العمل</Typography>
                      <Typography variant="body2" color="text.secondary">
                        السبت - الخميس: 9 ص - 10 م
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Paper>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: '20px',
                  border: '1px solid rgba(0,0,0,0.06)',
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                  أرسل رسالتك
                </Typography>
                <ContactForm variant="inline" />
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
