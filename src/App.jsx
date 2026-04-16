import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import './App.css';
import Header from './Components/Header';
import Profile from './Components/Profile';
import Skills from './Components/Skills';
import Counter from './Components/Counter';
import Footer from './Components/Footer';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1f7a5a',
      dark: '#15523d',
    },
    secondary: {
      main: '#c44633',
    },
    background: {
      default: '#f4f8f6',
      paper: '#ffffff',
    },
    text: {
      primary: '#1d2b24',
      secondary: '#52645b',
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: 'Arial, Helvetica, sans-serif',
    button: {
      fontWeight: 700,
      textTransform: 'none',
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #d9e5de',
          boxShadow: '0 18px 40px rgba(31, 122, 90, 0.12)',
        },
      },
    },
  },
});

function App() {
  const [showSkills, setShowSkills] = useState(true);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Box className="app-shell">
        <Header />

        <Container component="main" maxWidth="lg" sx={{ py: { xs: 3, md: 6 } }}>
          <Profile />

          <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
            <Button
              color={showSkills ? 'secondary' : 'primary'}
              size="large"
              startIcon={showSkills ? <VisibilityOffIcon /> : <VisibilityIcon />}
              variant={showSkills ? 'outlined' : 'contained'}
              onClick={() => setShowSkills((currentValue) => !currentValue)}
            >
              {showSkills ? 'Hide Skills' : 'Show Skills'}
            </Button>
          </Box>

          {showSkills && <Skills />}

          <Counter />
        </Container>

        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;
