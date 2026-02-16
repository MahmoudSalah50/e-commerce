'use client';

import { Box, Container, Typography, TextField, Button } from '@mui/material';
import { Send } from '@mui/icons-material';
import { useState } from 'react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter signup:', email);
    setEmail('');
  };

  return (
    <Box
      sx={{
        py: 6,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
      }}
    >
      <Container>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 3,
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
              اشترك في نشرتنا البريدية
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              احصل على آخر التحديثات والنصائح مباشرة في بريدك
            </Typography>
          </Box>
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', minWidth: { xs: '100%', md: 400 } }}
          >
            <TextField
              type="email"
              placeholder="بريدك الإلكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              sx={{
                flexGrow: 1,
                minWidth: 200,
                '& .MuiOutlinedInput-root': {
                  backgroundColor: 'white',
                  borderRadius: 2,
                },
              }}
            />
            <Button
              type="submit"
              variant="contained"
              endIcon={<Send />}
              sx={{
                backgroundColor: 'white',
                color: '#667eea',
                fontWeight: 'bold',
                px: 3,
              }}
            >
              اشترك
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
