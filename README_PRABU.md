# Prabu's Premium Portfolio Website

A modern, premium personal portfolio website for **Jc.T.Prabu**, Zone Director G&D and Managing Director of Green Apple Computer Education.

## Features

✨ **Modern Design**
- Sleek dark theme with emerald green and gold accents
- Glassmorphism effects with blur backgrounds
- Smooth animations using Framer Motion
- Gradient backgrounds and soft shadows
- Responsive mobile-first design

🎨 **Beautiful Sections**
1. **Hero Section** - Full-screen banner with animated typing text and CTA buttons
2. **About Section** - Professional summary with animated stat cards
3. **Objective Section** - Inspiring mission statement with elegant typography
4. **Education Timeline** - Academic credentials with modern cards
5. **Employment History** - Professional experience showcase
6. **JCI Experience Timeline** - Animated vertical timeline of achievements
7. **Training & Skills** - Specialized skills with interactive cards
8. **Achievements** - Recognition and awards with animated elements
9. **Personal Profile** - Personal traits and characteristics
10. **Contact Section** - Fully functional contact form with social links
11. **Footer** - Complete footer with quick links and scroll-to-top button

⚡ **Technical Features**
- React.js with functional components
- Material UI v5 for professional components
- Framer Motion for smooth animations
- Smooth scroll navigation
- Animated particles and floating elements
- Form handling and validation
- Responsive design (mobile, tablet, desktop)
- SEO-friendly structure
- Custom scrollbar styling

🌈 **Color Theme**
- Primary: Emerald Green (#10b981)
- Secondary: Gold/Amber (#f59e0b)
- Accent: Cyan (#06b6d4), Purple (#8b5cf6), Pink (#ec4899)
- Background: Deep Navy (#0f172a, #1a2332)

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Navigate to the project directory**
   ```bash
   cd prabu-portfolio
   ```

2. **Install dependencies** (if not already done)
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   - The app automatically opens at `http://localhost:3000`
   - Hot reload is enabled - changes save automatically

## Project Structure

```
prabu-portfolio/
├── src/
│   ├── components/
│   │   ├── About/
│   │   ├── Achievements/
│   │   ├── Contact/
│   │   ├── Education/
│   │   ├── Employment/
│   │   ├── Footer/
│   │   ├── Hero/
│   │   ├── JCIExperience/
│   │   ├── Navigation/
│   │   ├── ObjectivePersonalDetails/
│   │   └── Skills/
│   ├── styles/
│   │   └── theme.js          # Material UI theme configuration
│   ├── App.js                 # Main app component
│   ├── App.css                # Global styles
│   └── index.css              # Base styles
├── public/
├── package.json
└── README.md
```

## Available Scripts

### `npm start`
Runs the app in development mode with hot reload.

### `npm run build`
Builds the app for production optimization.

### `npm test`
Launches the test runner.

### `npm run eject`
Ejects from Create React App (irreversible).

## Technologies Used

- **React.js** - UI library
- **Material UI (MUI)** - Component library
- **Framer Motion** - Animation library
- **React Scroll** - Smooth scrolling navigation
- **CSS-in-JS** - Emotion (with MUI)

## Dependencies

```json
{
  "@mui/material": "^5.x",
  "@emotion/react": "^11.x",
  "@emotion/styled": "^11.x",
  "@mui/icons-material": "^5.x",
  "framer-motion": "^10.x",
  "react": "^18.x",
  "react-dom": "^18.x",
  "react-scroll": "^1.x"
}
```

## Customization

### Update Personal Information
Edit component files to update:
- **Hero.js** - Main heading and introduction
- **Contact.js** - Contact details and email
- **About.js** - Professional summary
- **JCIExperience.js** - Timeline events
- **Achievements.js** - Awards and recognition

### Customize Colors
Edit `src/styles/theme.js`:
```javascript
palette: {
  primary: {
    main: '#10b981', // Change emerald green
  },
  secondary: {
    main: '#f59e0b', // Change gold
  },
}
```

### Add Your Images
1. Place images in `public/images/`
2. Import and use in components

### Update Social Links
Edit `Contact.js` to add your social media profiles.

## Performance Optimizations

- Code splitting with React lazy loading
- Optimized animations with Framer Motion
- CSS-in-JS for minimal CSS files
- Responsive images and modern formats
- Lazy loading for components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)

## Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Push code to GitHub
2. Connect GitHub repo to Netlify
3. Deploy automatically on push

### Deploy to GitHub Pages
```bash
npm run build
npm install --save-dev gh-pages
```

## License

This project is licensed under the MIT License.

## Contact

For inquiries and customizations, contact:
- **Email**: itsmeurprabu@gmail.com
- **Phone**: +91 99422 77822
- **Location**: Mayiladuthurai, India

## Author

**Jc.T.Prabu**
- Zone Director G&D
- Managing Director – Green Apple Computer Education
- 17+ Years of Professional Excellence

---

⭐ If you like this portfolio, please consider giving it a star on GitHub!
