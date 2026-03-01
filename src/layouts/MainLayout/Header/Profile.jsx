import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// material-ui
import { useTheme } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Divider from '@mui/material/Divider';
import Fade from '@mui/material/Fade';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Popper from '@mui/material/Popper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// project imports
import MainCard from 'components/cards/MainCard';

// assets
import avatar4 from 'assets/images/users/avatar-4.jpg';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import ManageAccountsOutlinedIcon from '@mui/icons-material/ManageAccountsOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import ColorLensOutlinedIcon from '@mui/icons-material/ColorLensOutlined';

import ThemeSelectionModal from './ThemeSelectionModal';

// ==============================|| PROFILE ||============================== //

export default function Profile() {
  const theme = useTheme();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [themeModalOpen, setThemeModalOpen] = useState(false);

  const userName = localStorage.getItem('userName') || 'User';

  const handleToggle = (event) => {
    setAnchorEl(event.currentTarget);
    setOpen((prev) => !prev);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/pages/auth/login');
  };

  const handleThemeOpen = () => {
    setThemeModalOpen(true);
    handleClose();
  };

  const handleThemeClose = () => {
    setThemeModalOpen(false);
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 0.75 }}>
      <ButtonBase
        sx={{
          p: 0.5,
          borderRadius: 2,
          '&:hover': { bgcolor: 'primary.lighter' }
        }}
        onClick={handleToggle}
      >
        <Stack direction="row" spacing={1.25} alignItems="center" sx={{ p: 0.5 }}>
          <Avatar alt="profile user" src={avatar4} sx={{ width: 40, height: 40, border: `2px solid ${theme.palette.primary.light}` }} />
          <Stack direction="row" spacing={0.5} alignItems="center">
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'background.paper' }}>
              {userName}
            </Typography>
            <KeyboardArrowDownIcon sx={{ fontSize: '1.2rem', color: 'background.paper' }} />
          </Stack>
        </Stack>
      </ButtonBase>

      <Popper
        placement="bottom-end"
        open={open}
        anchorEl={anchorEl}
        role={undefined}
        transition
        disablePortal
        popperOptions={{
          modifiers: [
            {
              name: 'offset',
              options: {
                offset: [0, 9]
              }
            }
          ]
        }}
      >
        {({ TransitionProps }) => (
          <Fade {...TransitionProps} timeout={350}>
            <Box sx={{ width: 280 }}>
              <ClickAwayListener onClickAway={handleClose}>
                <MainCard border={false} elevation={16} content={false} boxShadow shadow={theme.shadows[16]}>
                  <Box sx={{ p: 2, pb: 2 }}>
                    <Stack>
                      <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        {userName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {userName.toLowerCase()}@theXsol.com
                      </Typography>
                    </Stack>
                  </Box>
                  <Divider />
                  <List component="nav" sx={{ p: 1 }}>
                    {/* <ListItemButton onClick={handleClose}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <ManageAccountsOutlinedIcon fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Edit profile" />
                    </ListItemButton> */}
                    {/* <ListItemButton onClick={handleClose}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <SettingsOutlinedIcon fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Account settings" />
                    </ListItemButton> */}
                    {/* <ListItemButton onClick={handleClose}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <InfoOutlinedIcon fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Support" />
                    </ListItemButton> */}
                    <ListItemButton onClick={handleThemeOpen}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <ColorLensOutlinedIcon fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Theme" />
                    </ListItemButton>
                    <Divider sx={{ my: 1 }} />
                    <ListItemButton onClick={handleLogout}>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <LogoutOutlinedIcon fontSize="small" />
                      </ListItemIcon>
                      <ListItemText primary="Sign out" />
                    </ListItemButton>
                  </List>
                </MainCard>
              </ClickAwayListener>
            </Box>
          </Fade>
        )}
      </Popper>
      <ThemeSelectionModal open={themeModalOpen} handleClose={handleThemeClose} />
    </Box>
  );
}
