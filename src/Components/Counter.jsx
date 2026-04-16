import { useState } from 'react';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import FavoriteIcon from '@mui/icons-material/Favorite';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';

const LIKES_STORAGE_KEY = 'profileLikes';

function getStoredLikes() {
  const savedLikes = localStorage.getItem(LIKES_STORAGE_KEY);
  const parsedLikes = Number(savedLikes);

  return Number.isFinite(parsedLikes) && parsedLikes >= 0 ? parsedLikes : 0;
}

function Counter() {
  const [likes, setLikes] = useState(getStoredLikes);

  const updateLikes = (nextLikes) => {
    setLikes(nextLikes);
    localStorage.setItem(LIKES_STORAGE_KEY, String(nextLikes));
  };

  const handleLike = () => {
    updateLikes(likes + 1);
  };

  const handleReset = () => {
    updateLikes(0);
  };

  return (
    <Card className="likes-card" component="section">
      <CardContent sx={{ p: { xs: 3, md: 4 }, textAlign: 'center' }}>
        <Typography component="h2" variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
          Profile Likes
        </Typography>

        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Your likes stay saved in this browser after refresh.
        </Typography>

        <Stack spacing={3} sx={{ alignItems: 'center' }}>
          <Badge badgeContent={likes} color="secondary" max={999}>
            <Box className="like-display">
              <FavoriteIcon fontSize="large" />
              <Typography variant="h2" sx={{ fontWeight: 900, lineHeight: 1 }}>
                {likes}
              </Typography>
            </Box>
          </Badge>

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            sx={{ justifyContent: 'center', width: '100%' }}
          >
            <Button
              color="primary"
              size="large"
              startIcon={<ThumbUpIcon />}
              variant="contained"
              onClick={handleLike}
            >
              Like
            </Button>

            <Button
              color="secondary"
              disabled={likes === 0}
              size="large"
              startIcon={<RestartAltIcon />}
              variant="outlined"
              onClick={handleReset}
            >
              Reset Likes
            </Button>
          </Stack>

          <Typography color="text.secondary">Number of likes: {likes}</Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default Counter;
