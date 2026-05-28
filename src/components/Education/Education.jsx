import React from 'react';
import { Box, Container, Card, CardContent, Typography, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import SchoolIcon from '@mui/icons-material/School';

const Education = () => {
  const educationData = [
    {
      degree: 'B.Sc., Computer Science',
      institution: 'A.R.C Viswanathan College',
      university: 'Bharathidhasan University',
      year: '2004',
    },
    {
      degree: 'M.Sc., Computer Science',
      institution: 'Dharumapuram Adhinam Arts College',
      university: 'Bharathidhasan University',
      year: '2007',
    },
  ];

  return (
    <Box
      id="education"
      sx={{
        py: 12,
        background: 'linear-gradient(135deg, #0f172a 0%, #1a2332 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ mb: 8, textAlign: 'center' }}>
            <Typography
              variant="h2"
              sx={{
                background: 'linear-gradient(135deg, #10b981 0%, #f59e0b 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2,
                fontSize: { xs: '2rem', md: '3rem' },
              }}
            >
              Education
            </Typography>
            <Box
              sx={{
                width: '60px',
                height: '4px',
                background: 'linear-gradient(90deg, #10b981, #f59e0b)',
                margin: '0 auto',
                borderRadius: '2px',
              }}
            />
          </Box>
        </motion.div>

        {/* Education Cards */}
        <Grid container spacing={4} sx={{ justifyContent: 'center' }}>
          {educationData.map((edu, index) => (
            <Grid item xs={12} md={8} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card
                  sx={{
                    background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(245, 158, 11, 0.05) 100%)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    borderLeft: '4px solid #10b981',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateX(10px)',
                      boxShadow: '0 20px 40px rgba(16, 185, 129, 0.2)',
                      borderLeftColor: '#f59e0b',
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        gap: 3,
                        alignItems: 'flex-start',
                      }}
                    >
                      {/* Icon */}
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        style={{
                          flexShrink: 0,
                        }}
                      >
                        <Box
                          sx={{
                            width: '60px',
                            height: '60px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #10b981 0%, #6ee7b7 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <SchoolIcon sx={{ color: '#0f172a', fontSize: '2rem' }} />
                        </Box>
                      </motion.div>

                      {/* Content */}
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="h5"
                          sx={{
                            color: '#10b981',
                            fontWeight: 700,
                            mb: 1,
                          }}
                        >
                          {edu.degree}
                        </Typography>

                        <Typography
                          variant="body1"
                          sx={{
                            color: '#cbd5e1',
                            mb: 1,
                            fontWeight: 500,
                          }}
                        >
                          {edu.institution}
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#f59e0b',
                              fontWeight: 600,
                            }}
                          >
                            {edu.university}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#6ee7b7',
                              fontWeight: 600,
                            }}
                          >
                            {edu.year}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Education;
