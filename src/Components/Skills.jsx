import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import HtmlIcon from '@mui/icons-material/Html';
import CssIcon from '@mui/icons-material/Css';
import JavascriptIcon from '@mui/icons-material/Javascript';
import DataObjectIcon from '@mui/icons-material/DataObject';

const skills = [
  { name: 'HTML', level: 90, icon: <HtmlIcon /> },
  { name: 'CSS', level: 86, icon: <CssIcon /> },
  { name: 'JavaScript', level: 78, icon: <JavascriptIcon /> },
  { name: 'React', level: 74, icon: <DataObjectIcon /> },
];

function Skills() {
  return (
    <Card component="section" sx={{ mb: 4 }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            mb: 3,
          }}
        >
          <Box>
            <Typography component="h2" variant="h4" sx={{ fontWeight: 800 }}>
              Skills
            </Typography>
            <Typography color="text.secondary">
              Practical tools I use to build responsive web pages.
            </Typography>
          </Box>

          <Chip color="primary" label="Frontend Basics" variant="outlined" />
        </Stack>

        <Box className="mui-skills-grid">
          {skills.map((skill) => (
            <Box className="skill-panel" key={skill.name}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 2 }}>
                <Box className="skill-icon">{skill.icon}</Box>
                <Typography variant="h6" sx={{ fontWeight: 800 }}>
                  {skill.name}
                </Typography>
              </Stack>

              <LinearProgress
                color={skill.name === 'JavaScript' ? 'secondary' : 'primary'}
                value={skill.level}
                variant="determinate"
                sx={{ height: 10, borderRadius: 1 }}
              />

              <Typography color="text.secondary" sx={{ mt: 1 }}>
                {skill.level}% confidence
              </Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}

export default Skills;
