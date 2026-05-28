import React from 'react';
import { Box, Container, Card, CardContent, Typography, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import StarIcon from '@mui/icons-material/Star';

const Achievements = () => {
  const achievementsData = [
    {
      title: 'Outstanding Zone President Excellence Award',
      year: '2015',
      description: 'Recognized for exceptional leadership and organizational excellence',
      icon: '🏆',
      color: '#f59e0b',
    },
    {
      title: '5 Zone Awards',
      year: '2016',
      description: 'Achieved multiple zone-level awards for outstanding contributions and performance',
      icon: '⭐',
      color: '#fcd34d',
    },
    {
      title: 'State First in Quiz Competitions',
      year: 'School Days',
      description: 'Secured top position in state-level quiz competitions during academic years',
      icon: '🎯',
      color: '#10b981',
    },
    {
      title: 'Motivational Speaker Recognition',
      year: 'Ongoing',
      description: 'Recognized for powerful motivational speaking and inspiring audiences across events',
      icon: '🎤',
      color: '#ec4899',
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
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.6, type: 'spring', stiffness: 100 },
    },
  };

  return (
    <Box
      id="achievements"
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
              Achievements & Recognition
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

        {/* Achievements Grid */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
         <Box
  sx={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 4, // Grid spacing={4} oda exact equal layout spacing gap (32px)
    justifyContent: 'center',
    width: '100%',
  }}
>
  {achievementsData.map((achievement, index) => (
    <Box
      key={index}
      component={motion.div}
      variants={cardVariants}
      sx={{
        // Responsive Width Calculation:
        // Desktop / Tablet (md and up): 2 items per row -> (100% / 2) minus gap compensation
        // Mobile (xs): 1 item per row -> 100%
        flexBasis: {
          xs: '100%',
          md: 'calc(50% - 16px)', 
        },
        flexGrow: 1,
        display: 'flex', // Card automatic full height extend aaga ithu romba mukkiyam
      }}
    >
      <Card
        sx={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column', // Dynamic inner alignment push panna flex grid system
          background: `linear-gradient(135deg, ${achievement.color}15 0%, ${achievement.color}05 100%)`,
          backdropFilter: 'blur(10px)',
          border: `2px solid ${achievement.color}40`,
          transition: 'all 0.3s ease',
          position: 'relative',
          overflow: 'hidden',
          '&:hover': {
            transform: 'translateY(-12px)',
            boxShadow: `0 25px 50px ${achievement.color}30`,
            borderColor: `${achievement.color}70`,
            '&::before': {
              opacity: 1,
            },
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: '-50%',
            right: '-50%',
            width: '200px',
            height: '200px',
            background: `radial-gradient(circle, ${achievement.color}30 0%, transparent 70%)`,
            borderRadius: '50%',
            opacity: 0,
            transition: 'opacity 0.3s ease',
          },
        }}
      >
        <CardContent 
          sx={{ 
            p: 4, 
            position: 'relative', 
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            flexGrow: 1, // Full card space contents cover panna fix pannuthu
            '&:last-child': { pb: 4 } // MUI native container dynamic margin default spacing-ah fix panna
          }}
        >
          {/* Icon and Year */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <motion.div
              whileHover={{ scale: 1.2, rotate: 10 }}
              style={{
                fontSize: '2.5rem',
                display: 'inline-block', // CSS animation properly axis center path alignment rotate aaga
              }}
            >
              {achievement.icon}
            </motion.div>
            <Box
              sx={{
                px: 2,
                py: 1,
                borderRadius: '8px',
                background: `linear-gradient(135deg, ${achievement.color} 0%, ${achievement.color}80 100%)`,
                color: '#0f172a',
                fontWeight: 700,
                fontSize: '0.875rem',
              }}
            >
              {achievement.year}
            </Box>
          </Box>

          {/* Title */}
          <Typography
            variant="h6"
            sx={{
              color: '#f1f5f9',
              fontWeight: 700,
              mb: 1,
              fontSize: '1.1rem',
              lineHeight: 1.4,
            }}
          >
            {achievement.title}
          </Typography>

          {/* Description */}
          <Typography
            variant="body2"
            sx={{
              color: '#cbd5e1',
              lineHeight: 1.6,
              flex: 1, // Intha flex layer content gap height difference balance panni dynamic star elements ah paduda bottom structure-ku thallidum!
              mb: 2,
            }}
          >
            {achievement.description}
          </Typography>

          {/* Decorative stars */}
          <Box sx={{ display: 'flex', gap: 0.5, mt: 'auto' }}>
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
                style={{ display: 'inline-block' }}
              >
                <StarIcon
                  sx={{
                    fontSize: '1rem',
                    color: achievement.color,
                    opacity: 0.7,
                  }}
                />
              </motion.div>
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  ))}
</Box>
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Box
            sx={{
              mt: 10,
              p: 4,
              borderRadius: '16px',
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(245, 158, 11, 0.1) 100%)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              textAlign: 'center',
            }}
          >
            <Typography
              variant="h5"
              sx={{
                color: '#10b981',
                fontWeight: 700,
                mb: 1,
              }}
            >
              19+ Years of Excellence
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: '#cbd5e1',
                lineHeight: 1.8,
              }}
            >
              A proven track record of excellence in education, leadership, training, and organizational development.
              Dedicated to empowering individuals and creating lasting positive impact through knowledge and skills.
            </Typography>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Achievements;
