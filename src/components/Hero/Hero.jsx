import React, { useState, useEffect } from 'react';
import {
    Box,
    Container,
    Button,
    Typography,
    Grid,
    Chip,
} from '@mui/material';
import { motion } from 'framer-motion';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import SchoolIcon from '@mui/icons-material/School';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

const Hero = () => {
    const [displayedText, setDisplayedText] = useState('');
    const fullText =
        'Empowering Knowledge, Skills & Human Potential';
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (index < fullText.length) {
            const timer = setTimeout(() => {
                setDisplayedText((prev) => prev + fullText[index]);
                setIndex(index + 1);
            }, 45);

            return () => clearTimeout(timer);
        }
    }, [index]);

    return (
        <Box
            id="home"
            sx={{
                minHeight: '100vh',
                position: 'relative',
                overflow: 'hidden',
                background:
                    'linear-gradient(135deg,#020617 0%,#0f172a 45%,#111827 100%)',
                display: 'flex',
                alignItems: 'center',
                py: { xs: 10, md: 4 },
            }}
        >
            {/* Animated Background Glow */}
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.5, 0.2],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                }}
                style={{
                    position: 'absolute',
                    width: '500px',
                    height: '500px',
                    borderRadius: '50%',
                    background:
                        'radial-gradient(circle, rgba(16,185,129,0.25), transparent 70%)',
                    top: '-10%',
                    right: '-10%',
                    filter: 'blur(50px)',
                }}
            />

            <motion.div
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.15, 0.35, 0.15],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                }}
                style={{
                    position: 'absolute',
                    width: '450px',
                    height: '450px',
                    borderRadius: '50%',
                    background:
                        'radial-gradient(circle, rgba(245,158,11,0.18), transparent 70%)',
                    bottom: '-10%',
                    left: '-10%',
                    filter: 'blur(50px)',
                }}
            />

            {/* Small Floating Dots */}
            {[...Array(15)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                        duration: 3 + i,
                        repeat: Infinity,
                    }}
                    style={{
                        position: 'absolute',
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: '#10b981',
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                    }}
                />
            ))}

            <Container
                maxWidth="xl"
                sx={{
                    position: 'relative',
                    zIndex: 2,
                    px: { xs: 2, sm: 3, md: 4 },
                    overflow: 'hidden',
                }}
            >
                <Grid
                    container
                    spacing={{ xs: 4, md: 6 }}
                    alignItems="center"
                    justifyContent="center"
                >
                    {/* LEFT CONTENT */}
                    <Grid
                        item
                        xs={12}
                        md={6}
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                        }}
                    >
                        <Box
                            sx={{
                                width: '100%',
                                maxWidth: '650px',
                                textAlign: 'center',
                                mx: 'auto',
                            }}
                        >
                            {/* TOP CHIP */}
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <Chip
                                    label="Inspiring Thousands Of Students"
                                    sx={{
                                        mb: 3,
                                        px: 1,
                                        py: 2.5,
                                        borderRadius: '999px',
                                        background:
                                            'rgba(255,255,255,0.05)',
                                        backdropFilter: 'blur(12px)',
                                        color: '#10b981',
                                        fontWeight: 700,
                                        border:
                                            '1px solid rgba(255,255,255,0.08)',
                                    }}
                                />
                            </motion.div>

                            {/* NAME */}
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <Typography
                                    variant="h1"
                                    sx={{
                                        fontSize: {
                                            xs: '2.7rem',
                                            sm: '3.5rem',
                                            md: '5rem',
                                        },
                                        fontWeight: 900,
                                        lineHeight: 1.05,
                                        background:
                                            'linear-gradient(135deg,#10b981,#6ee7b7,#ffffff)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                        letterSpacing: '-0.03em',
                                    }}
                                >
                                    Jc.T.Prabu
                                </Typography>
                            </motion.div>

                            {/* ROLE */}
                            <Typography
                                sx={{
                                    color: '#f59e0b',
                                    mt: 2,
                                    mb: 1,
                                    fontSize: {
                                        xs: '1.2rem',
                                        md: '1.5rem',
                                    },
                                    fontWeight: 700,
                                }}
                            >
                                Zone Director G&D
                            </Typography>

                            <Typography
                                sx={{
                                    color: '#cbd5e1',
                                    maxWidth: '650px',
                                    lineHeight: 1.8,
                                    mb: 4,
                                    fontSize: {
                                        xs: '0.95rem',
                                        md: '1.1rem',
                                    },
                                    mx: { xs: 'auto', md: 0 },
                                }}
                            >
                                Managing Director – Green Apple Computer Education
                                & Motivational Speaker dedicated to transforming
                                students into future leaders.
                            </Typography>

                            {/* TYPING */}
                            <Typography
                                sx={{
                                    color: '#10b981',
                                    fontStyle: 'italic',
                                    fontSize: {
                                        xs: '1rem',
                                        md: '1.2rem',
                                    },
                                    mb: 4,
                                    minHeight: '40px',
                                }}
                            >
                                "{displayedText}"
                                <motion.span
                                    animate={{ opacity: [1, 0] }}
                                    transition={{
                                        duration: 0.8,
                                        repeat: Infinity,
                                    }}
                                >
                                    |
                                </motion.span>
                            </Typography>

                            {/* STATS */}
                            <Grid
                                container
                                spacing={2}
                                sx={{
                                    mb: 5,
                                    justifyContent: {
                                        xs: 'center',
                                        md: 'center',
                                    },
                                }}
                            >
                                {[
                                    {
                                        icon: <WorkspacePremiumIcon />,
                                        number: '19+',
                                        label: 'Years Experience',
                                    },
                                    {
                                        icon: <SchoolIcon />,
                                        number: '15000+',
                                        label: 'Students',
                                    },
                                    {
                                        icon: <EmojiEventsIcon />,
                                        number: '20+',
                                        label: 'Awards',
                                    },
                                ].map((item, i) => (
                                    <Grid item key={i}>
                                        <motion.div whileHover={{ y: -8 }}>
                                            <Box
                                                sx={{
                                                    width: '150px',
                                                    p: 2.5,
                                                    borderRadius: '24px',
                                                    background:
                                                        'rgba(255,255,255,0.05)',
                                                    border:
                                                        '1px solid rgba(255,255,255,0.08)',
                                                    backdropFilter: 'blur(14px)',
                                                    boxShadow:
                                                        '0 10px 40px rgba(0,0,0,0.3)',
                                                    textAlign: 'center',
                                                }}
                                            >
                                                <Box
                                                    sx={{
                                                        color: '#10b981',
                                                        mb: 1,
                                                    }}
                                                >
                                                    {item.icon}
                                                </Box>

                                                <Typography
                                                    sx={{
                                                        color: '#fff',
                                                        fontSize: '1.7rem',
                                                        fontWeight: 800,
                                                    }}
                                                >
                                                    {item.number}
                                                </Typography>

                                                <Typography
                                                    sx={{
                                                        color: '#94a3b8',
                                                        fontSize: '0.85rem',
                                                    }}
                                                >
                                                    {item.label}
                                                </Typography>
                                            </Box>
                                        </motion.div>
                                    </Grid>
                                ))}
                            </Grid>

                            {/* BUTTONS */}
                            <Box
                                sx={{
                                    display: 'flex',
                                    gap: 2,
                                    flexWrap: 'wrap',
                                    justifyContent: 'center',
                                }}
                            >
                                <Button
                                    variant="contained"
                                    size="large"
                                    sx={{
                                        px: 4,
                                        py: 1.5,
                                        borderRadius: '14px',
                                        textTransform: 'none',
                                        fontWeight: 700,
                                        fontSize: '1rem',
                                        background:
                                            'linear-gradient(135deg,#10b981,#059669)',
                                        boxShadow:
                                            '0 15px 35px rgba(16,185,129,0.35)',
                                        '&:hover': {
                                            transform: 'translateY(-4px)',
                                        },
                                    }}
                                >
                                    Contact Me
                                </Button>

                                <Button
                                    variant="outlined"
                                    size="large"
                                    sx={{
                                        px: 4,
                                        py: 1.5,
                                        borderRadius: '14px',
                                        textTransform: 'none',
                                        fontWeight: 700,
                                        fontSize: '1rem',
                                        borderColor: '#f59e0b',
                                        color: '#f59e0b',
                                        borderWidth: '2px',
                                        '&:hover': {
                                            borderWidth: '2px',
                                            background:
                                                'rgba(245,158,11,0.08)',
                                            transform: 'translateY(-4px)',
                                        },
                                    }}
                                >
                                    View Achievements
                                </Button>
                            </Box>
                        </Box>
                    </Grid>

                    {/* RIGHT IMAGE */}
                    <Grid
                        item
                        xs={12}
                        md={6}
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            px: { xs: 0, sm: 2 },
                            mx: 'auto',
                        }}
                    >
                        <Box
                            sx={{
                                width: '100%',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                            }}
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1 }}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    justifyContent: 'center',
                                }}
                            >
                                <Box
                                    sx={{
                                        position: 'relative',
                                        width: {
                                            xs: '88%',
                                            sm: '420px',
                                            md: '500px',
                                        },
                                        display: 'flex',
                                        justifyContent: 'center',
                                        mx: 'auto',
                                    }}
                                >
                                    {/* Animated Border */}
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{
                                            duration: 12,
                                            repeat: Infinity,
                                            ease: 'linear',
                                        }}
                                        style={{
                                            position: 'absolute',
                                            inset: '-8px',
                                            borderRadius: '30px',
                                            background:
                                                'conic-gradient(from 0deg,#10b981,#f59e0b,#10b981)',
                                            zIndex: 1,
                                            filter: 'blur(12px)',
                                        }}
                                    />

                                    {/* Main Card */}
                                    <Box
                                        sx={{
                                            position: 'relative',
                                            zIndex: 2,
                                            width: '100%',
                                            borderRadius: '30px',
                                            overflow: 'hidden',
                                            background: 'rgba(255,255,255,0.05)',
                                            backdropFilter: 'blur(20px)',
                                            border: '1px solid rgba(255,255,255,0.08)',
                                            boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
                                        }}
                                    >
                                        <Box
                                            component="img"
                                            src="/images/prabu.png"
                                            alt="Prabu"
                                            sx={{
                                                width: '100%',
                                                height: {
                                                    xs: '420px',
                                                    sm: '500px',
                                                    md: '650px',
                                                },
                                                objectFit: 'cover',
                                                display: 'block',
                                            }}
                                        />

                                        {/* Overlay */}
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                inset: 0,
                                                background:
                                                    'linear-gradient(to top, rgba(2,6,23,0.85), transparent 45%)',
                                            }}
                                        />

                                        {/* Badge */}
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                top: 20,
                                                left: 20,
                                                px: 2,
                                                py: 1,
                                                borderRadius: '12px',
                                                background: 'rgba(16,185,129,0.15)',
                                                backdropFilter: 'blur(10px)',
                                                border: '1px solid rgba(16,185,129,0.3)',
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    color: '#10b981',
                                                    fontWeight: 700,
                                                    fontSize: '0.8rem',
                                                }}
                                            >
                                                Motivational Speaker
                                            </Typography>
                                        </Box>

                                        {/* Bottom Card */}
                                        <Box
                                            sx={{
                                                position: 'absolute',
                                                bottom: 20,
                                                left: 20,
                                                right: 20,
                                                p: 2,
                                                borderRadius: '20px',
                                                background: 'rgba(255,255,255,0.05)',
                                                backdropFilter: 'blur(14px)',
                                                border: '1px solid rgba(255,255,255,0.08)',
                                            }}
                                        >
                                            <Typography
                                                sx={{
                                                    color: '#fff',
                                                    fontWeight: 700,
                                                    mb: 0.5,
                                                }}
                                            >
                                                Inspiring Future Leaders
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    color: '#cbd5e1',
                                                    fontSize: '0.9rem',
                                                    lineHeight: 1.6,
                                                }}
                                            >
                                                Helping students unlock confidence,
                                                communication & leadership skills.
                                            </Typography>
                                        </Box>
                                    </Box>
                                </Box>
                            </motion.div>
                        </Box>
                    </Grid>
                </Grid>
            </Container>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                }}
                style={{
                    position: 'absolute',
                    bottom: 20,
                    left: '50%',
                    transform: 'translateX(-50%)',
                }}
            >
                <ArrowDownwardIcon
                    sx={{
                        color: '#10b981',
                        fontSize: '2rem',
                    }}
                />
            </motion.div>
        </Box>
    );
};

export default Hero;