'use client';

import { Box, Container, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';

const faqItems = [
  {
    question: 'كيف أتتبع طلبي؟',
    answer: 'بعد إتمام الطلب ستستلم رسالة بريد إلكتروني برقم التتبع. يمكنك أيضاً الدخول لحسابك وتتبع الطلب من صفحة "طلباتي".',
  },
  {
    question: 'ما سياسة الإرجاع والاستبدال؟',
    answer: 'لديك 14 يوماً للإرجاع أو الاستبدال من تاريخ الاستلام. المنتج يجب أن يكون في علبته الأصلية وغير مستخدم. بعض المنتجات لها سياسات خاصة.',
  },
  {
    question: 'هل المنتجات أصلية وموثقة؟',
    answer: 'نعم، جميع منتجاتنا أصلية 100% من وكيل معتمد. نوفر فواتير ضريبية وضمان الشركة المصنعة على كل المنتجات.',
  },
  {
    question: 'ما مدة الشحن؟',
    answer: 'الشحن داخل الرياض 1-2 يوم، وباقي المملكة 2-4 أيام. الشحن مجاني للطلبات فوق 500 ر.س. العضويات المميزة تشمل شحن سريع مجاني.',
  },
];

export function FAQSection() {
  return (
    <Box id="faq" component="section" sx={{ py: 8, backgroundColor: '#fff' }}>
      <Container>
        <Typography
          variant="h4"
          sx={{ textAlign: 'center', mb: 4, fontWeight: 'bold', color: '#333' }}
        >
          الأسئلة الشائعة
        </Typography>
        {faqItems.map((item, index) => (
          <Accordion
            key={index}
            sx={{
              mb: 1,
              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
              '&:before': { display: 'none' },
              borderRadius: '8px !important',
            }}
          >
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Typography sx={{ fontWeight: 600 }}>{item.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography color="text.secondary">{item.answer}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Box>
  );
}
