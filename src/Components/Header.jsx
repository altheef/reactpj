import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

function Header() {
  return (
    <AppBar position="static" color="primary" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2, py: 1.5 }}>
          <Box
            sx={{
              alignItems: 'center',
              bgcolor: 'rgba(255, 255, 255, 0.16)',
              borderRadius: 2,
              display: 'flex',
              height: 44,
              justifyContent: 'center',
              width: 44,
            }}
          >
            <AccountCircleIcon />
          </Box>

          <Box sx={{ flexGrow: 1 }}>
            <Typography component="h1" variant="h5" sx={{ fontWeight: 800 }}>
              NEW PORTFOLIO
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.78)' }}>
              React components with Material UI
            </Typography>
          </Box>

          <Chip
        
          />
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;
