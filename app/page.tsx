'use client';

import { Box, Container, Typography } from '@mui/material';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSlider } from '@/components/HeroSlider';
import { CategoriesSection } from '@/components/CategoriesSection';
import { ProductsSlider } from '@/components/ProductsSlider';
import { FeaturedProducts } from '@/components/FeaturedProducts';
import { VideoSection } from '@/components/VideoSection';
import { StatsSection } from '@/components/Stats';
import { TestimonialsSection } from '@/components/Testimonials';
import { PricingSection } from '@/components/Pricing';
import { FAQSection } from '@/components/FAQ';
import { NewsletterSection } from '@/components/Newsletter';
import { ContactForm } from '@/components/ContactForm';

export default function Home() {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f8f9fc' }}>
      <Header />

      <HeroSlider />

      <CategoriesSection />

      <ProductsSlider />

      <FeaturedProducts />

      <VideoSection />

      <Box id="pricing">
        <PricingSection />
      </Box>

      <StatsSection />

      <TestimonialsSection />

      <FAQSection />

      <NewsletterSection />

      <Box id="contact" component="section" sx={{ py: 6, bgcolor: '#f8f9fc', textAlign: 'center' }}>
        <Container>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            تواصل معنا
          </Typography>
          <ContactForm />
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
