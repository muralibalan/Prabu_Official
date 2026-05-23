import React from 'react';
import { Box, Container, Grid, Card, CardContent, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PublicIcon from '@mui/icons-material/Public';
import EmojiEmotionsIcon from '@mui/icons-material/EmojiEmotions';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SwipeRightAltIcon from '@mui/icons-material/SwipeRightAlt';

const PersonalDetails = () => {
  const details = [
    {
      icon: <FavoriteIcon sx={{ fontSize: '2.5rem' }} />,
      title: 'Married',
      color: '#ec4899',
    },
    {
      icon: <PublicIcon sx={{ fontSize: '2.5rem' }} />,
      title: 'Indian',
      color: '#f59e0b',
    },
    {
      icon: <EmojiEmotionsIcon sx={{ fontSize: '2.5rem' }} />,
      title: 'Positive Thinker',
      color: '#10b981',
    },
    {
      icon: <CheckCircleIcon sx={{ fontSize: '2.5rem' }} />,
      title: 'Confident Leader',
      color: '#06b6d4',
    },
    {
      icon: <SwipeRightAltIcon sx={{ fontSize: '2.5rem' }} />,
      title: 'Flexible & Adaptable',
      color: '#8b5cf6',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.3 },
    },
  };

  return (
    <Box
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
            fontWeight: 800,
          }}
        >
          Personal Profile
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

    {/* Main Profile Layout Container */}
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' }, // Mobile single col, desktop side-by-side split
        gap: { xs: 4, md: 6 },
        alignItems: 'stretch', // Both columns will match exact same height
        justifyContent: 'center',
      }}
    >
      {/* Left Column: Photo Presentation Card */}
      <Box
        component={motion.div}
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        sx={{
          flexBasis: { xs: '100%', md: '40%' },
          display: 'flex',
        }}
      >
        <Box
          sx={{
            width: '100%',
            position: 'relative',
            borderRadius: '24px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            background: 'rgba(30, 41, 59, 0.4)',
            backdropFilter: 'blur(16px)',
            p: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 30px 60px rgba(0,0,0,0.4)',
            // Soft gradient glow behind the photo frame
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              height: '50%',
              background: 'linear-gradient(to top, rgba(16, 185, 129, 0.15), transparent)',
              zIndex: 1,
              pointerEvents: 'none',
            }
          }}
        >
          <Box
            component="img"
            src="images/prabu2.png"
            alt="Prabu Profile"
            sx={{
              width: '100%',
              height: { xs: '350px', sm: '450px', md: '100%' },
              minHeight: { md: '400px' },
              objectFit: 'cover',
              borderRadius: '16px',
              transition: 'transform 0.5s ease',
              zIndex: 2,
              '&:hover': {
                transform: 'scale(1.03)',
              }
            }}
          />
        </Box>
      </Box>

      {/* Right Column: Modern Trend List Sizing Info cards */}
      <Box
        component={motion.div}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        sx={{
          flexBasis: { xs: '100%', md: '60%' },
          display: 'flex',
          flexDirection: 'column',
          gap: 2, // Smooth space stacking
          justifyContent: 'center',
        }}
      >
        {details.map((detail, index) => (
          <Box
            key={index}
            component={motion.div}
            variants={cardVariants}
            whileHover="hover"
            sx={{
              display: 'flex',
              alignItems: 'center',
              p: 2.5,
              borderRadius: '16px',
              background: `linear-gradient(90deg, rgba(${
                detail.color === '#ec4899' ? '236, 72, 153' :
                detail.color === '#f59e0b' ? '245, 158, 11' :
                detail.color === '#10b981' ? '16, 185, 129' :
                detail.color === '#06b6d4' ? '6, 182, 212' : '139, 92, 246'
              }, 0.12) 0%, rgba(30, 41, 59, 0.2) 100%)`,
              backdropFilter: 'blur(10px)',
              border: `1px solid ${detail.color}25`,
              borderLeft: `4px solid ${detail.color}`, // Left accent line highlights item
              transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              '&:hover': {
                transform: 'translateX(10px)', // Slides right gracefully on hover
                background: `linear-gradient(90deg, rgba(${
                  detail.color === '#ec4899' ? '236, 72, 153' :
                  detail.color === '#f59e0b' ? '245, 158, 11' :
                  detail.color === '#10b981' ? '16, 185, 129' :
                  detail.color === '#06b6d4' ? '6, 182, 212' : '139, 92, 246'
                }, 0.2) 0%, rgba(30, 41, 59, 0.4) 100%)`,
                boxShadow: `0 10px 30px ${detail.color}15`,
                borderColor: `${detail.color}50`,
              },
            }}
          >
            {/* List Row Icon */}
            <Box
              component={motion.div}
              whileHover={{ scale: 1.2, rotate: 5 }}
              sx={{
                color: detail.color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mr: 3,
                p: 1.5,
                borderRadius: '12px',
                backgroundColor: `${detail.color}15`,
                fontSize: '1.75rem',
              }}
            >
              {detail.icon}
            </Box>

            {/* List Row Text Content */}
            <Typography
              variant="h6"
              sx={{
                color: '#f1f5f9',
                fontWeight: 600,
                fontSize: '1.1rem',
                letterSpacing: '0.5px',
              }}
            >
              {detail.title}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>

    {/* Summary Section */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <Box
        sx={{
          mt: 8,
          p: 4,
          borderRadius: '24px',
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.06) 0%, rgba(245, 158, 11, 0.06) 100%)',
          border: '1px solid rgba(16, 185, 129, 0.2)',
          textAlign: 'center',
          backdropFilter: 'blur(8px)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
        }}
      >
        <Typography
          variant="body1"
          sx={{
            color: '#cbd5e1',
            fontSize: '1.1rem',
            lineHeight: 1.8,
            maxWidth: '900px',
            margin: '0 auto',
          }}
        >
          A confident and flexible leader with a positive outlook on life. Dedicated to continuous learning,
          personal growth, and fostering excellence in others. Believes in adaptability, resilience, and the power
          of positive thinking in achieving extraordinary results.
        </Typography>
      </Box>
    </motion.div>
  </Container>
</Box>
  );
};

export default PersonalDetails;
