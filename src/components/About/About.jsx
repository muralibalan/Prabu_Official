import React from 'react';
import { Box, Container, Grid, Card, CardContent, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import SchoolIcon from '@mui/icons-material/School';
import GroupsIcon from '@mui/icons-material/Groups';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import BuildIcon from '@mui/icons-material/Build';

const About = () => {
  const stats = [
    {
      icon: <SchoolIcon sx={{ fontSize: '3rem' }} />,
      title: 'Teaching Experience',
      value: '19+',
      unit: 'Years',
      color: '#10b981',
    },
    {
      icon: <GroupsIcon sx={{ fontSize: '3rem' }} />,
      title: 'Soft Skills Training',
      value: '10+',
      unit: 'Years',
      color: '#f59e0b',
    },
    {
      icon: <EmojiEventsIcon sx={{ fontSize: '3rem' }} />,
      title: 'Leadership',
      description: 'Excellent communication & motivational speaker',
      color: '#06b6d4',
    },
    {
      icon: <BuildIcon sx={{ fontSize: '3rem' }} />,
      title: 'Skills',
      description: 'Organizational & interpersonal abilities',
      color: '#8b5cf6',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <Box
      id="about"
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
              About Me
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

        {/* About Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Box sx={{ mb: 10, textAlign: 'center' }}>
            <Typography
              variant="body1"
              sx={{
                color: '#cbd5e1',
                fontSize: { xs: '1rem', md: '1.125rem' },
                maxWidth: '700px',
                mx: 'auto',
                lineHeight: 1.8,
                mb: 3,
              }}
            >
              With over 19 years of teaching experience and 10 years of soft skills training,
              I am passionate about empowering individuals with knowledge and leadership skills.
              As a motivational speaker and experienced educator, I believe in fostering growth,
              building confidence, and creating positive change through effective communication
              and organizational excellence.
            </Typography>
          </Box>
        </motion.div>

        {/* Stats Cards */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
         <Box
  sx={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 3, // Cards-ku naduvula irukira uniform spacing
    justifyContent: 'center',
    width: '100%',
  }}
>
  {stats.map((stat, index) => (
    <Box
      key={index}
      component={motion.div}
      variants={cardVariants}
      sx={{
        // Responsive Width Calculation:
        // Desktop (lg): 4 items per row -> (100% / 4) minus gap compensation
        // Tablet (md/sm): 2 items per row -> (100% / 2)
        // Mobile (xs): 1 item per row -> 100%
        flexBasis: {
          xs: '100%',
          sm: 'calc(50% - 12px)',
          md: 'calc(50% - 12px)',
          lg: 'calc(25% - 18px)',
        },
        flexGrow: 1,
        display: 'flex',
      }}
    >
      <Card
        sx={{
          width: '100%',
          // Dynamic text length irundhalum core structure ore height maintain panna flex layout help pannum
          display: 'flex',
          flexDirection: 'column', 
          minHeight: '220px', // Ungaluku thavaiyana common minimal height inga set pannikalam
          background: `linear-gradient(135deg, rgba(${
            stat.color === '#10b981'
              ? '16, 185, 129'
              : stat.color === '#f59e0b'
              ? '245, 158, 11'
              : stat.color === '#06b6d4'
              ? '6, 182, 212'
              : '139, 92, 246'
          }, 0.1) 0%, rgba(${
            stat.color === '#10b981'
              ? '16, 185, 129'
              : stat.color === '#f59e0b'
              ? '245, 158, 11'
              : stat.color === '#06b6d4'
              ? '6, 182, 212'
              : '139, 92, 246'
          }, 0.05) 100%)`,
          backdropFilter: 'blur(10px)',
          border: `1px solid ${stat.color}20`,
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-8px)',
            borderColor: `${stat.color}60`,
            boxShadow: `0 20px 40px ${stat.color}30`,
          },
        }}
      >
        <CardContent
          sx={{
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center', // Content-ah card-oda center-la fix pannum
            flexGrow: 1, // Card ulla irukira space-ah equally distribute pannum
            p: 3,
            '&:last-child': { pb: 3 }, // MUI standard extra bottom padding override panna
          }}
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            style={{
              color: stat.color,
              marginBottom: '1rem',
            }}
          >
            {stat.icon}
          </motion.div>

          <Typography
            variant="h5"
            sx={{
              color: '#f1f5f9',
              fontWeight: 700,
              mb: 1,
            }}
          >
            {stat.title}
          </Typography>

          {stat.value ? (
            <>
              <Typography
                sx={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  background: `linear-gradient(135deg, ${stat.color} 0%, #fff 100%)`,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 0.5,
                }}
              >
                {stat.value}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: '#cbd5e1',
                }}
              >
                {stat.unit}
              </Typography>
            </>
          ) : (
            <Typography
              variant="body2"
              sx={{
                color: '#cbd5e1',
                lineHeight: 1.6,
              }}
            >
              {stat.description}
            </Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  ))}
</Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default About;
