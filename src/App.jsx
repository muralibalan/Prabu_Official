import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import Navigation from './components/Navigation/Navigation';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Objective from './components/Objective/Objective';
import Education from './components/Education/Education';
import Employment from './components/Employment/Employment';
import JCIExperience from './components/JCIExperience/JCIExperience';
import Skills from './components/Skills/Skills';
import Achievements from './components/Achievements/Achievements';
import PersonalDetails from './components/PersonalDetails/PersonalDetails';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import theme from './styles/theme';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          width: '100%',
          overflow: 'hidden',
          scrollBehavior: 'smooth',
        }}
      >
        <Navigation />
        <Hero />
        <About />
        <Objective />
        <Education />
        <Employment />
        <JCIExperience />
        <Skills />
        <Achievements />
        <PersonalDetails />
        <Contact />
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
