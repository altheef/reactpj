import profileImage from '../assets/hero.png';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CodeIcon from '@mui/icons-material/Code';
import EmailIcon from '@mui/icons-material/Email';
import SchoolIcon from '@mui/icons-material/School';

function Profile() {
  return (
    <Card component="section">
      <CardContent sx={{ p: { xs: 3, md: 5 } }}>
        <Box
          sx={{
            alignItems: 'center',
            display: 'grid',
            gap: { xs: 3, md: 5 },
            gridTemplateColumns: { xs: '1fr', md: '220px 1fr' },
            textAlign: { xs: 'center', md: 'left' },
          }}
        >
        <Avatar
  alt="althafmk"
  src={profileImage}
  sx={{
    bgcolor: '#eef6f1',
    border: '6px solid #d2eadf',
    height: { xs: 180, md: 220 },
    width: { xs: 180, md: 220 },
    justifySelf: 'center',
    borderRadius: '50%', // ensure perfect circle
    overflow: 'hidden',  // prevent image overflow
    '& img': {
      objectFit: 'cover',
      width: '100%',
      height: '100%',
    },
  }}
/>
          <Box>
            <Chip
              color="secondary"
              icon={<SchoolIcon />}
              label="Student Developer"
              sx={{ color: '#ffffff', fontWeight: 700, mb: 2 }}
            />

            <Typography component="h2" variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
              Althaf mk
            </Typography>

            <Typography color="text.secondary" sx={{ fontSize: '1.08rem', lineHeight: 1.8 }}>
              I am learning modern web development and building simple, useful
              projects with HTML, CSS, JavaScript, React, and Material UI.
            </Typography>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              sx={{ justifyContent: { xs: 'center', md: 'flex-start' }, mt: 3 }}
            >
              <Button startIcon={<CodeIcon />} variant="contained">
                View Projects
              </Button>
              <Button startIcon={<EmailIcon />} variant="outlined">
                Contact Me
              </Button>
            </Stack>
          </Box>
        </Box>

        <Divider sx={{ my: 4 }} />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ justifyContent: 'space-between', textAlign: 'center' }}
        >
          <Box className="profile-stat">
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              12
            </Typography>
            <Typography color="text.secondary">Projects</Typography>
          </Box>
          <Box className="profile-stat">
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              4
            </Typography>
            <Typography color="text.secondary">Core Skills</Typography>
          </Box>
          <Box className="profile-stat">
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              2026
            </Typography>
            <Typography color="text.secondary">Learning Year</Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default Profile;
