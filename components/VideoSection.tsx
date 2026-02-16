'use client';

import { Box, Container, Typography } from '@mui/material';

export function VideoSection() {
  return (
    <Box sx={{ py: 8, bgcolor: '#0f0f23' }}>
      <Container>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="overline" sx={{ color: '#00d4ff', fontWeight: 700, letterSpacing: 2 }}>
            شاهد الفيديو
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800, color: 'white', mt: 1 }}>
            تعرّف على تكتكنو
          </Typography>
        </Box>
        <Box
          sx={{
            position: 'relative',
            borderRadius: '24px',
            overflow: 'hidden',
            aspectRatio: '16/9',
            maxWidth: 900,
            mx: 'auto',
            boxShadow: '0 24px 60px rgba(0,212,255,0.2)',
            border: '2px solid rgba(0,212,255,0.3)',
            transition: 'all 0.4s',
            '&:hover': {
              transform: 'scale(1.02)',
              boxShadow: '0 32px 80px rgba(0,212,255,0.3)',
            },
          }}
        >
          <Box
            component="video"
            controls
            playsInline
            sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
          >
            <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" type="video/mp4" />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
