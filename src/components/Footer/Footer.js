import React from 'react';
import { Box, Container, Typography, Grid, Divider } from '@mui/material';
import { motion } from 'framer-motion';
import CopyrightIcon from '@mui/icons-material/Copyright';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #0a0f1b 0%, #1a2332 100%)',
        borderTop: '1px solid rgba(16, 185, 129, 0.2)',
        py: 4,
        mt: 4,
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Grid container spacing={4} sx={{ mb: 3 }}>
            {/* Brand */}
            <Grid item xs={12} md={4}>
              <Box>
                <Typography
                  sx={{
                    fontSize: '1.5rem',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #10b981 0%, #f59e0b 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    mb: 1,
                  }}
                >
                  Jc.T.Prabu
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#cbd5e1',
                    lineHeight: 1.6,
                  }}
                >
                  Zone Director G&D | Managing Director – Green Apple Computer Education
                </Typography>
              </Box>
            </Grid>

            {/* Quick Links */}
            <Grid item xs={12} md={4}>
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    color: '#f1f5f9',
                    fontWeight: 700,
                    mb: 2,
                  }}
                >
                  Quick Links
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {['About', 'Education', 'Experience', 'Contact'].map((link, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Typography
                        component="a"
                        href={`#${link.toLowerCase()}`}
                        sx={{
                          color: '#cbd5e1',
                          textDecoration: 'none',
                          fontSize: '0.95rem',
                          transition: 'color 0.3s ease',
                          '&:hover': {
                            color: '#10b981',
                          },
                        }}
                      >
                        {link}
                      </Typography>
                    </motion.div>
                  ))}
                </Box>
              </Box>
            </Grid>

            {/* Contact Summary */}
            <Grid item xs={12} md={4}>
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    color: '#f1f5f9',
                    fontWeight: 700,
                    mb: 2,
                  }}
                >
                  Contact
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#cbd5e1',
                    mb: 1,
                  }}
                >
                  📧 itsmeurprabu@gmail.com
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: '#cbd5e1',
                  }}
                >
                  📱 +91 99422 77822
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Divider
            sx={{
              my: 3,
              backgroundColor: 'rgba(16, 185, 129, 0.2)',
            }}
          />

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Box
              sx={{
                textAlign: 'center',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1,
                flexWrap: 'wrap',
              }}
            >
              <CopyrightIcon sx={{ fontSize: '1rem', color: '#10b981' }} />
              <Typography
                variant="body2"
                sx={{
                  color: '#cbd5e1',
                }}
              >
                {currentYear} Jc.T.Prabu. All rights reserved.
              </Typography>
            </Box>
          </motion.div>

          {/* Scroll to Top Button */}
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            style={{
              position: 'fixed',
              bottom: '30px',
              right: '30px',
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              backgroundColor: '#10b981',
              border: 'none',
              color: '#fff',
              cursor: 'pointer',
              fontSize: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 25px rgba(16, 185, 129, 0.4)',
              zIndex: 100,
            }}
          >
            ↑
          </motion.button>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Footer;
