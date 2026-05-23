import React from 'react';
import { Box, Container, Typography, Card, CardContent, Grid } from '@mui/material';
import { motion } from 'framer-motion';

const JCIExperience = () => {
  const timelineData = [
    {
      year: '2009',
      title: 'Joined JCI Mayiladuthurai',
      description: 'Started professional journey with JCI Mayiladuthurai, focusing on community development',
      color: '#10b981',
    },
    {
      year: '2015',
      title: 'Vice President',
      description: 'Promoted to Vice President, leading strategic initiatives and organizational growth',
      color: '#6ee7b7',
    },
    {
      year: '2016',
      title: 'JCI President',
      description: 'Elected as President, overseeing organizational excellence and member engagement',
      color: '#f59e0b',
    },
    {
      year: '2016',
      title: 'Zone Trainer',
      description: 'Graduated as Zone Trainer, certified to develop and mentor JCI leaders',
      color: '#fcd34d',
    },
    {
      year: '2020-Present',
      title: 'Zone Director G&D',
      description: 'Currently serving as Zone Director Growth & Development, driving transformational leadership',
      color: '#ec4899',
    },
  ];

  return (
    <Box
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
              JCI Experience Timeline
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

        {/* Timeline */}
        <Box sx={{ position: 'relative' }}>
          {/* Vertical line for desktop */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: '2px',
              background: 'linear-gradient(180deg, #10b981 0%, #f59e0b 100%)',
              transformOrigin: 'top',
              display: 'none',
            }}
            sx={{
              '@media (min-width: 900px)': {
                display: 'block',
              },
            }}
          />

          <Grid container spacing={4}>
            {timelineData.map((item, index) => (
              <Grid
                item
                xs={12}
                md={6}
                key={index}
                sx={{
                  display: 'flex',
                  justifyContent: index % 2 === 0 ? { md: 'flex-end' } : { md: 'flex-start' },
                }}
              >
                <motion.div
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  style={{
                    width: '100%',
                    maxWidth: '350px',
                  }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      background: `linear-gradient(135deg, rgba(${
                        item.color === '#10b981'
                          ? '16, 185, 129'
                          : item.color === '#6ee7b7'
                          ? '110, 231, 183'
                          : item.color === '#f59e0b'
                          ? '245, 158, 11'
                          : item.color === '#fcd34d'
                          ? '252, 211, 77'
                          : '236, 72, 153'
                      }, 0.15) 0%, rgba(${
                        item.color === '#10b981'
                          ? '16, 185, 129'
                          : item.color === '#6ee7b7'
                          ? '110, 231, 183'
                          : item.color === '#f59e0b'
                          ? '245, 158, 11'
                          : item.color === '#fcd34d'
                          ? '252, 211, 77'
                          : '236, 72, 153'
                      }, 0.05) 100%)`,
                      backdropFilter: 'blur(10px)',
                      border: `1px solid ${item.color}40`,
                      borderLeft: `4px solid ${item.color}`,
                      transition: 'all 0.3s ease',
                      position: 'relative',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: `0 20px 40px ${item.color}40`,
                      },
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        right: -30,
                        top: '30px',
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        backgroundColor: item.color,
                        border: '3px solid #0f172a',
                        display: 'none',
                      },
                      '@media (min-width: 900px)': {
                        '&::before': {
                          display: 'block',
                        },
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      {/* Year Badge */}
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        style={{
                          display: 'inline-block',
                          marginBottom: '0.75rem',
                        }}
                      >
                        <Box
                          sx={{
                            px: 2,
                            py: 0.5,
                            borderRadius: '20px',
                            background: `linear-gradient(135deg, ${item.color} 0%, ${item.color}80 100%)`,
                            color: '#0f172a',
                            fontWeight: 700,
                            fontSize: '0.875rem',
                          }}
                        >
                          {item.year}
                        </Box>
                      </motion.div>

                      {/* Title */}
                      <Typography
                        variant="h6"
                        sx={{
                          color: '#f1f5f9',
                          fontWeight: 700,
                          mb: 1,
                          fontSize: '1.1rem',
                        }}
                      >
                        {item.title}
                      </Typography>

                      {/* Description */}
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#cbd5e1',
                          lineHeight: 1.6,
                        }}
                      >
                        {item.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default JCIExperience;
