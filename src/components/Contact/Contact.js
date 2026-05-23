import React, { useState } from 'react';
import {
    Box,
    Container,
    Grid,
    TextField,
    Button,
    Typography,
    Card,
    CardContent,
    Link as MuiLink,
} from '@mui/material';
import { motion } from 'framer-motion';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const [submitted, setSubmitted] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const message = `
🔥 New Contact Form Submission

👤 Name: ${formData.name}
📧 Email: ${formData.email}
💬 Message: ${formData.message}
  `;

        const whatsappNumber = "919942277822";

        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

        setSubmitted(true);

        setTimeout(() => {
            setSubmitted(false);
            setFormData({
                name: '',
                email: '',
                message: '',
            });
        }, 3000);
    };

    const contactInfo = [
        {
            icon: <EmailIcon sx={{ fontSize: '2rem' }} />,
            title: 'Email',
            value: 'itsmeurprabu@gmail.com',
            link: 'mailto:itsmeurprabu@gmail.com',
            color: '#10b981',
        },
        {
            icon: <PhoneIcon sx={{ fontSize: '2rem' }} />,
            title: 'Phone',
            value: '+91 99422 77822',
            link: 'tel:+919942277822',
            color: '#f59e0b',
        },
        {
            icon: <LocationOnIcon sx={{ fontSize: '2rem' }} />,
            title: 'Address',
            value: '#30/5c1, Ground Floor, Deen Plaza, State Bank Road, Mayiladuthurai – 609001',
            link: '#',
            color: '#06b6d4',
        },
    ];

    const socialLinks = [
        { icon: <LinkedInIcon />, href: '#', color: '#0a66c2', name: 'LinkedIn' },
        { icon: <FacebookIcon />, href: '#', color: '#1877f2', name: 'Facebook' },
        { icon: <TwitterIcon />, href: '#', color: '#1da1f2', name: 'Twitter' },
    ];

    return (
        <Box
            id="contact"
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
                            Get In Touch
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

                <Grid container spacing={4}>
                    {/* Contact Information */}
                    <Grid item xs={12} md={5}>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <Box>
                                <Typography
                                    variant="h5"
                                    sx={{
                                        color: '#f1f5f9',
                                        fontWeight: 700,
                                        mb: 3,
                                    }}
                                >
                                    Contact Information
                                </Typography>

                                {contactInfo.map((info, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                    >
                                        <Card
                                            sx={{
                                                mb: 3,
                                                background: `linear-gradient(135deg, ${info.color}15 0%, ${info.color}05 100%)`,
                                                backdropFilter: 'blur(10px)',
                                                border: `1px solid ${info.color}40`,
                                                transition: 'all 0.3s ease',
                                                '&:hover': {
                                                    transform: 'translateX(10px)',
                                                    boxShadow: `0 15px 30px ${info.color}30`,
                                                },
                                            }}
                                        >
                                            <CardContent
                                                sx={{
                                                    display: 'flex',
                                                    gap: 2,
                                                    alignItems: 'flex-start',
                                                }}
                                            >
                                                <motion.div
                                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                                    style={{
                                                        color: info.color,
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    {info.icon}
                                                </motion.div>
                                                <Box>
                                                    <Typography
                                                        variant="h6"
                                                        sx={{
                                                            color: '#f1f5f9',
                                                            fontWeight: 700,
                                                            mb: 0.5,
                                                        }}
                                                    >
                                                        {info.title}
                                                    </Typography>
                                                    <MuiLink
                                                        href={info.link}
                                                        sx={{
                                                            color: '#cbd5e1',
                                                            textDecoration: 'none',
                                                            wordBreak: 'break-word',
                                                            '&:hover': {
                                                                color: info.color,
                                                            },
                                                        }}
                                                    >
                                                        {info.value}
                                                    </MuiLink>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}

                                {/* Social Links */}
                                <Box sx={{ mt: 4 }}>
                                    <Typography
                                        variant="h6"
                                        sx={{
                                            color: '#f1f5f9',
                                            fontWeight: 700,
                                            mb: 2,
                                        }}
                                    >
                                        Follow Me
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 2 }}>
                                        {socialLinks.map((social, index) => (
                                            <motion.div
                                                key={index}
                                                whileHover={{ scale: 1.2, rotate: 10 }}
                                                whileTap={{ scale: 0.95 }}
                                            >
                                                <MuiLink
                                                    href={social.href}
                                                    sx={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        width: '50px',
                                                        height: '50px',
                                                        borderRadius: '50%',
                                                        background: `${social.color}20`,
                                                        color: social.color,
                                                        border: `2px solid ${social.color}40`,
                                                        transition: 'all 0.3s ease',
                                                        '&:hover': {
                                                            backgroundColor: social.color,
                                                            color: '#fff',
                                                        },
                                                    }}
                                                >
                                                    {social.icon}
                                                </MuiLink>
                                            </motion.div>
                                        ))}
                                    </Box>
                                </Box>
                            </Box>
                        </motion.div>
                    </Grid>

                    {/* Contact Form */}
                    <Card
                        sx={{
                            position: 'relative',
                            overflow: 'hidden',
                            borderRadius: '32px',
                            p: { xs: 3, md: 5 },

                            display: 'flex',
                            flexDirection: 'column',
                            gap: 3,

                            background:
                                'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',

                            backdropFilter: 'blur(30px)',

                            border: '1px solid rgba(255,255,255,0.08)',

                            boxShadow:
                                '0 20px 60px rgba(0,0,0,0.45)',

                            '&::before': {
                                content: '""',
                                position: 'absolute',
                                width: '220px',
                                height: '220px',
                                background:
                                    'radial-gradient(circle, rgba(16,185,129,0.35), transparent 70%)',
                                top: '-80px',
                                right: '-80px',
                            },

                            '&::after': {
                                content: '""',
                                position: 'absolute',
                                width: '220px',
                                height: '220px',
                                background:
                                    'radial-gradient(circle, rgba(245,158,11,0.25), transparent 70%)',
                                bottom: '-100px',
                                left: '-100px',
                            },
                        }}
                    >
                        <Box
                            sx={{
                                position: 'relative',
                                zIndex: 2,
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 3,
                            }}
                        >
                            {/* TITLE */}
                            <Box textAlign="center">
                                <Typography
                                    variant="h4"
                                    sx={{
                                        color: '#fff',
                                        fontWeight: 800,
                                        mb: 1,
                                        fontSize: {
                                            xs: '1.8rem',
                                            md: '2.3rem',
                                        },
                                    }}
                                >
                                    Let’s Connect
                                </Typography>

                                <Typography
                                    sx={{
                                        color: '#cbd5e1',
                                        fontSize: '0.95rem',
                                        lineHeight: 1.7,
                                    }}
                                >
                                    Have a project or idea?
                                    Send your message instantly
                                </Typography>
                            </Box>

                            {/* FORM */}
                            <form
                                onSubmit={handleSubmit}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '24px',
                                }}
                            >
                                {/* NAME */}
                                <TextField
                                    fullWidth
                                    label="Your Name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '18px',
                                            color: '#fff',
                                            background: 'rgba(255,255,255,0.05)',

                                            '& fieldset': {
                                                borderColor: 'rgba(255,255,255,0.08)',
                                            },

                                            '&:hover fieldset': {
                                                borderColor: '#10b981',
                                            },

                                            '&.Mui-focused fieldset': {
                                                borderColor: '#10b981',
                                                borderWidth: '2px',
                                            },

                                            '&.Mui-focused': {
                                                boxShadow:
                                                    '0 0 20px rgba(16,185,129,0.25)',
                                            },
                                        },

                                        '& .MuiInputLabel-root': {
                                            color: '#cbd5e1',

                                            '&.Mui-focused': {
                                                color: '#10b981',
                                            },
                                        },
                                    }}
                                />

                                {/* EMAIL */}
                                <TextField
                                    fullWidth
                                    type="email"
                                    label="Your Email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '18px',
                                            color: '#fff',
                                            background: 'rgba(255,255,255,0.05)',

                                            '& fieldset': {
                                                borderColor: 'rgba(255,255,255,0.08)',
                                            },

                                            '&:hover fieldset': {
                                                borderColor: '#10b981',
                                            },

                                            '&.Mui-focused fieldset': {
                                                borderColor: '#10b981',
                                                borderWidth: '2px',
                                            },

                                            '&.Mui-focused': {
                                                boxShadow:
                                                    '0 0 20px rgba(16,185,129,0.25)',
                                            },
                                        },

                                        '& .MuiInputLabel-root': {
                                            color: '#cbd5e1',

                                            '&.Mui-focused': {
                                                color: '#10b981',
                                            },
                                        },
                                    }}
                                />

                                {/* MESSAGE */}
                                <TextField
                                    fullWidth
                                    multiline
                                    rows={5}
                                    label="Your Message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                    sx={{
                                        '& .MuiOutlinedInput-root': {
                                            borderRadius: '18px',
                                            color: '#fff',
                                            background: 'rgba(255,255,255,0.05)',

                                            '& fieldset': {
                                                borderColor: 'rgba(255,255,255,0.08)',
                                            },

                                            '&:hover fieldset': {
                                                borderColor: '#10b981',
                                            },

                                            '&.Mui-focused fieldset': {
                                                borderColor: '#10b981',
                                                borderWidth: '2px',
                                            },

                                            '&.Mui-focused': {
                                                boxShadow:
                                                    '0 0 20px rgba(16,185,129,0.25)',
                                            },
                                        },

                                        '& .MuiInputLabel-root': {
                                            color: '#cbd5e1',

                                            '&.Mui-focused': {
                                                color: '#10b981',
                                            },
                                        },
                                    }}
                                />

                                {/* BUTTON */}
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.96 }}
                                >
                                    <Button
                                        type="submit"
                                        fullWidth
                                        variant="contained"
                                        size="large"
                                        sx={{
                                            py: 1.8,
                                            borderRadius: '18px',

                                            background:
                                                'linear-gradient(135deg,#10b981,#059669)',

                                            fontWeight: 800,
                                            fontSize: '1rem',
                                            textTransform: 'none',

                                            boxShadow:
                                                '0 15px 40px rgba(16,185,129,0.35)',

                                            '&:hover': {
                                                transform: 'translateY(-4px)',
                                                boxShadow:
                                                    '0 20px 50px rgba(16,185,129,0.45)',
                                            },
                                        }}
                                    >
                                        {submitted
                                            ? 'Message Sent Successfully ✓'
                                            : 'Send Message'}
                                    </Button>
                                </motion.div>
                            </form>
                        </Box>
                    </Card>
                </Grid>
            </Container>
        </Box>
    );
};

export default Contact;
