import React from 'react';
import { Box, Container, Card, CardContent, Typography, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import WorkIcon from '@mui/icons-material/Work';

const Employment = () => {
  const employmentData = [
    {
      position: 'Junior Programmer',
      company: 'Invictus Technology (P) Ltd.',
      location: 'Chennai',
      description: 'Developed software solutions and gained hands-on programming experience',
      color: '#10b981',
    },
    {
      position: 'Team Leader',
      company: 'Zen-e-Solutions (P) Ltd.',
      location: 'Chennai',
      description: 'Led development teams, managed projects, and mentored junior developers',
      color: '#f59e0b',
    },
  ];

  return (
    <Box
      id="experience"
      sx={{
        py: 12,
        background: 'linear-gradient(135deg, #1a2332 0%, #0f172a 100%)',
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
              Employment History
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

        {/* Employment Cards */}
        <Grid container spacing={4}>
          {employmentData.map((job, index) => (
            <Grid item xs={12} md={6} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    background: `linear-gradient(135deg, rgba(${
                      job.color === '#10b981' ? '16, 185, 129' : '245, 158, 11'
                    }, 0.1) 0%, rgba(${
                      job.color === '#10b981' ? '16, 185, 129' : '245, 158, 11'
                    }, 0.05) 100%)`,
                    backdropFilter: 'blur(10px)',
                    border: `1px solid ${job.color}30`,
                    borderTop: `3px solid ${job.color}`,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-10px)',
                      boxShadow: `0 20px 40px ${job.color}30`,
                      borderColor: `${job.color}60`,
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: -5 }}
                      style={{
                        marginBottom: '1.5rem',
                      }}
                    >
                      <Box
                        sx={{
                          width: '50px',
                          height: '50px',
                          borderRadius: '10px',
                          background: `linear-gradient(135deg, ${job.color} 0%, ${job.color}99 100%)`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <WorkIcon sx={{ color: '#0f172a', fontSize: '1.5rem' }} />
                      </Box>
                    </motion.div>

                    {/* Position */}
                    <Typography
                      variant="h5"
                      sx={{
                        color: '#f1f5f9',
                        fontWeight: 700,
                        mb: 1,
                      }}
                    >
                      {job.position}
                    </Typography>

                    {/* Company */}
                    <Typography
                      variant="body1"
                      sx={{
                        color: job.color,
                        fontWeight: 600,
                        mb: 1,
                      }}
                    >
                      {job.company}
                    </Typography>

                    {/* Location */}
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#cbd5e1',
                        mb: 2,
                      }}
                    >
                      📍 {job.location}
                    </Typography>

                    {/* Description */}
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#cbd5e1',
                        lineHeight: 1.7,
                      }}
                    >
                      {job.description}
                    </Typography>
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

export default Employment;
