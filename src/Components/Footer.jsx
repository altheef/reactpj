import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#1d2b24',
        color: '#f4f8f6',
        mt: 'auto',
        py: 3,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1}
          sx={{ alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Typography>&copy; 2026 My React App</Typography>

          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <FavoriteBorderIcon fontSize="small" />
            <Typography>Built with React and MUI</Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

export default Footer;
