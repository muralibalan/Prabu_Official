import React from 'react';
import { Box, Container, Card, CardContent, Typography, Grid, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import PsychologyIcon from '@mui/icons-material/Psychology';
import GroupsIcon from '@mui/icons-material/Groups';
import SchoolIcon from '@mui/icons-material/School';
import ThumbUpAltIcon from '@mui/icons-material/ThumbUpAlt';
import CodeIcon from '@mui/icons-material/Code';

const Skills = () => {
  const skillsData = [
    {
      title: 'Team Building Workshops',
      icon: <GroupsIcon sx={{ fontSize: '2.5rem' }} />,
      description: 'Fostering collaboration and team cohesion through interactive workshops',
      skills: ['Team Dynamics', 'Collaboration', 'Trust Building', 'Problem Solving'],
      color: '#10b981',
    },
    {
      title: 'Learning Styles Training',
      icon: <PsychologyIcon sx={{ fontSize: '2.5rem' }} />,
      description: 'Tailored training programs for diverse learning preferences',
      skills: ['Visual Learning', 'Auditory Learning', 'Kinesthetic Learning', 'Adaptation'],
      color: '#f59e0b',
    },
    {
      title: 'Technical Skills Training',
      icon: <CodeIcon sx={{ fontSize: '2.5rem' }} />,
      description: 'Comprehensive technical education for children and adults (10-50 years)',
      skills: ['Programming', 'Software Training', 'Technical Support', 'Curriculum Design'],
      color: '#06b6d4',
    },
    {
      title: 'Soft Skills Development',
      icon: <ThumbUpAltIcon sx={{ fontSize: '2.5rem' }} />,
      description: 'Communication, leadership, and interpersonal skills training',
      skills: ['Communication', 'Leadership', 'Confidence Building', 'Presentation'],
      color: '#8b5cf6',
    },
    {
      title: 'Training & Instructional Design',
      icon: <SchoolIcon sx={{ fontSize: '2.5rem' }} />,
      description: 'Designing and delivering effective learning experiences',
      skills: ['Curriculum Design', 'Content Development', 'Learning Assessment', 'Facilitation'],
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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <Box
      id="skills"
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
              Training & Instructional Design Skills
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

        {/* Skills Grid */}
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
         <Box
  sx={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: 4, // Grid spacing={4} oda exact equal layout gap
    justifyContent: 'center',
    width: '100%',
  }}
>
  {skillsData.map((skill, index) => (
    <Box
      key={index}
      component={motion.div}
      variants={cardVariants}
      sx={{
        // Responsive Width Calculation:
        // Desktop (lg): 3 items per row -> (100% / 3) minus gap compensation
        // Tablet (md): 2 items per row -> (100% / 2)
        // Mobile (xs): 1 item per row -> 100%
        flexBasis: {
          xs: '100%',
          md: 'calc(50% - 16px)',
          lg: 'calc(33.333% - 22px)',
        },
        flexGrow: 1,
        display: 'flex', // Inner card dynamic stretch aaga ithu mukkiyam
      }}
    >
      <Card
        sx={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: `linear-gradient(135deg, rgba(${
            skill.color === '#10b981'
              ? '16, 185, 129'
              : skill.color === '#f59e0b'
              ? '245, 158, 11'
              : skill.color === '#06b6d4'
              ? '6, 182, 212'
              : skill.color === '#8b5cf6'
              ? '139, 92, 246'
              : '236, 72, 153'
          }, 0.1) 0%, rgba(${
            skill.color === '#10b981'
              ? '16, 185, 129'
              : skill.color === '#f59e0b'
              ? '245, 158, 11'
              : skill.color === '#06b6d4'
              ? '6, 182, 212'
              : skill.color === '#8b5cf6'
              ? '139, 92, 246'
              : '236, 72, 153'
          }, 0.05) 100%)`,
          backdropFilter: 'blur(10px)',
          border: `1px solid ${skill.color}30`,
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-12px)',
            boxShadow: `0 25px 50px ${skill.color}30`,
            borderColor: `${skill.color}60`,
          },
        }}
      >
        <CardContent 
          sx={{ 
            p: 3, 
            display: 'flex', 
            flexDirection: 'column',
            flexGrow: 1, // Full vertical space-ah card ulla extend pannum
            '&:last-child': { pb: 3 } // MUI default extra bottom spacing fix panna
          }}
        >
          {/* Icon */}
          <motion.div
            whileHover={{ scale: 1.15, rotate: 10 }}
            whileTap={{ scale: 0.95 }}
            style={{
              marginBottom: '1rem',
              color: skill.color,
              display: 'inline-block', // Animation rotate property base core alignment aaga
            }}
          >
            {skill.icon}
          </motion.div>

          {/* Title */}
          <Typography
            variant="h6"
            sx={{
              color: '#f1f5f9',
              fontWeight: 700,
              mb: 1,
            }}
          >
            {skill.title}
          </Typography>

          {/* Description */}
          <Typography
            variant="body2"
            sx={{
              color: '#cbd5e1',
              mb: 3,
              lineHeight: 1.6,
              flex: 1, // Description gap-ah dynamic push panni tags ah bottom la straight ah nikkaveikum
            }}
          >
            {skill.description}
          </Typography>

          {/* Skills Tags */}
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 'auto' }}>
            {skill.skills.map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Chip
                  label={s}
                  size="small"
                  sx={{
                    backgroundColor: `${skill.color}20`,
                    color: skill.color,
                    border: `1px solid ${skill.color}40`,
                    fontWeight: 600,
                    '&:hover': {
                      backgroundColor: `${skill.color}40`,
                    },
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
      </Container>
    </Box>
  );
};

export default Skills;
