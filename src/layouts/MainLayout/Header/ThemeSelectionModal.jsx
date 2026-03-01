import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';

// project imports
import { useGetTheme, handlerThemeChange } from 'states/theme';

// assets
import CloseIcon from '@mui/icons-material/Close';

const themeOptions = [
    {
        id: 'default',
        title: 'Default',
        description: 'Warm earth tones',
        colors: ['#f5e8d9', '#d2b48c', '#8b4513', '#5d646e']
    },
    {
        id: 'blue',
        title: 'Blue',
        description: 'Cool and calm tones',
        colors: ['#cbe2ff', '#b4d4ff', '#3366ff', '#5d646e']
    },
    {
        id: 'green',
        title: 'Green',
        description: 'Nature inspired theme',
        colors: ['#d4f2e4', '#bdf0d8', '#00ac69', '#5d646e']
    },
    {
        id: 'peach',
        title: 'Peach',
        description: 'Soft and warm tones',
        colors: ['#ffedeb', '#ffdad6', '#ff6b6b', '#5d646e']
    }
];

export default function ThemeSelectionModal({ open, handleClose }) {
    const theme = useTheme();
    const { theme: currentTheme } = useGetTheme();

    const handleThemeSelect = (themeId) => {
        handlerThemeChange(themeId);
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            maxWidth="sm"
            fullWidth
            sx={{ '& .MuiDialog-paper': { borderRadius: 3, p: 1 } }}
        >
            <DialogTitle sx={{ m: 0, p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h4" sx={{ fontWeight: 600 }}>Theme Settings</Typography>
                <IconButton onClick={handleClose} size="small" sx={{ color: 'text.secondary' }}>
                    <CloseIcon fontSize="small" />
                </IconButton>
            </DialogTitle>
            <DialogContent sx={{ p: 2 }}>
                <Typography variant="h6" sx={{ mb: 2, color: 'text.secondary', fontWeight: 500 }}>
                    Color Theme
                </Typography>
                <Stack spacing={2}>
                    {themeOptions.map((option) => (
                        <Box
                            key={option.id}
                            onClick={() => handleThemeSelect(option.id)}
                            sx={{
                                p: 2,
                                cursor: 'pointer',
                                borderRadius: 2,
                                border: '1px solid',
                                borderColor: currentTheme === option.id ? 'primary.main' : 'divider',
                                bgcolor: currentTheme === option.id ? 'primary.lighter' : 'background.paper',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    borderColor: 'primary.main',
                                    bgcolor: 'rgba(0, 0, 0, 0.02)'
                                }
                            }}
                        >
                            <Grid container alignItems="center">
                                <Grid item xs>
                                    <Typography variant="h5" sx={{ fontWeight: 600, color: currentTheme === option.id ? 'primary.main' : 'text.primary' }}>
                                        {option.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {option.description}
                                    </Typography>
                                </Grid>
                                <Grid item>
                                    <Stack direction="row" spacing={1}>
                                        {option.colors.map((color, index) => (
                                            <Box
                                                key={index}
                                                sx={{
                                                    width: 24,
                                                    height: 24,
                                                    borderRadius: '50%',
                                                    bgcolor: color,
                                                    border: '1px solid',
                                                    borderColor: 'divider'
                                                }}
                                            />
                                        ))}
                                    </Stack>
                                </Grid>
                            </Grid>
                        </Box>
                    ))}
                </Stack>
                <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                    <Button onClick={handleClose} sx={{ color: 'primary.main', fontWeight: 600 }}>
                        Close
                    </Button>
                </Box>
            </DialogContent>
        </Dialog>
    );
}

ThemeSelectionModal.propTypes = {
    open: PropTypes.bool.isRequired,
    handleClose: PropTypes.func.isRequired
};
