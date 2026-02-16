'use client';

import { Box, Container, Typography, Grid, Card, CardContent, Avatar } from '@mui/material';

const teamMembers = [
  {
    name: 'أحمد الشامي',
    role: 'المؤسس والمدير التنفيذي',
    avatar: 'أ',
    color: '#667eea',
  },
  {
    name: 'سارة الميداني',
    role: 'رئيسة قسم التصميم',
    avatar: 'س',
    color: '#764ba2',
  },
  {
    name: 'محمد العلي',
    role: 'المطور الرئيسي',
    avatar: 'م',
    color: '#4facfe',
  },
  {
    name: 'فاطمة أحمد',
    role: 'مديرة دعم العملاء',
    avatar: 'ف',
    color: '#f093fb',
  },
];

export function TeamSection() {
  return (
    <Box sx={{ py: 8, backgroundColor: '#fff' }}>
      <Container>
        <Typography
          variant="h4"
          sx={{ textAlign: 'center', mb: 2, fontWeight: 'bold', color: '#333' }}
        >
          فريق العمل
        </Typography>
        <Typography
          variant="body1"
          sx={{ textAlign: 'center', mb: 4, color: 'text.secondary' }}
        >
          تعرّف على الأشخاص وراء نجاحنا
        </Typography>
        <Grid container spacing={3} justifyContent="center">
          {teamMembers.map((member, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Card
                sx={{
                  textAlign: 'center',
                  transition: 'transform 0.3s',
                  '&:hover': { transform: 'translateY(-8px)' },
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                }}
              >
                <CardContent sx={{ pt: 4, pb: 4 }}>
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      mx: 'auto',
                      mb: 2,
                      bgcolor: member.color,
                      fontSize: '2rem',
                    }}
                  >
                    {member.avatar}
                  </Avatar>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 0.5 }}>
                    {member.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {member.role}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
