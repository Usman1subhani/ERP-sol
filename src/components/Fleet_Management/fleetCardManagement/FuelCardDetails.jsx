import PropTypes from 'prop-types';
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Button,
    Grid,
    IconButton,
    Paper,
    Stack,
    TextField,
    Typography,
    Divider,
    MenuItem,
    Alert,
    AlertTitle
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SecurityIcon from '@mui/icons-material/Security';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import DirectionsCarIcon from '@mui/icons-material/DirectionsCar';

// ... (inside component)
// IconX -> CloseIcon
// IconCreditCard -> CreditCardIcon
// IconMapPin -> LocationOnIcon
import MainCard from 'components/cards/MainCard';

const FuelCardDetails = ({ card, onClose }) => {
    const theme = useTheme();

    if (!card) return null;

    return (
        <MainCard
            title={
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ width: '100%' }}>
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <Typography variant="h4">Card Details</Typography>
                        <Typography variant="caption" sx={{ bgcolor: 'success.light', color: 'success.dark', px: 1, py: 0.5, borderRadius: 1 }}>
                            {card.status.toUpperCase()}
                        </Typography>
                    </Stack>
                    <IconButton onClick={onClose} size="small">
                        <CloseIcon sx={{ fontSize: '1.2rem' }} />
                    </IconButton>
                </Stack>
            }
            content={false}
        >
            <Box sx={{ p: 3 }}>
                <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                    ID: {card.id}
                </Typography>

                {/* Virtual Card Visual */}
                <Paper
                    sx={{
                        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                        color: 'white',
                        p: 3,
                        borderRadius: 3,
                        mb: 4,
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                    elevation={4}
                >
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 4 }}>
                        <Typography variant="h5" sx={{ color: 'white', fontWeight: 600 }}>FleetCard</Typography>
                        <CreditCardIcon sx={{ fontSize: '1.5rem', color: 'white' }} />
                    </Stack>

                    <Box sx={{ width: 40, height: 30, bgcolor: 'rgba(255,255,255,0.2)', borderRadius: 1, mb: 2 }} />

                    <Typography variant="h4" sx={{ color: 'white', fontFamily: 'monospace', letterSpacing: 2, mb: 2 }}>
                        •••• •••• •••• {card.cardNumber}
                    </Typography>

                    <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
                        <Typography variant="caption" sx={{ color: 'grey.400' }}>{card.driver.toUpperCase()}</Typography>
                        <Typography variant="caption" sx={{ color: 'grey.400' }}>{card.expiry}</Typography>
                    </Stack>
                </Paper>

                {/* Usage Stats */}
                <Typography variant="subtitle2" sx={{ mb: 2, textTransform: 'uppercase', color: 'text.secondary' }}>
                    Usage This Month
                </Typography>
                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid size={{ xs: 6 }}>
                        <Paper variant="outlined" sx={{ p: 2, bgcolor: theme.palette.grey[50] }}>
                            <Typography variant="caption" color="textSecondary">Total Spend</Typography>
                            <Typography variant="h3" sx={{ mt: 0.5 }}>${card.monthlySpend.toFixed(2)}</Typography>
                        </Paper>
                    </Grid>
                    <Grid size={{ xs: 6 }}>
                        <Paper variant="outlined" sx={{ p: 2, bgcolor: theme.palette.grey[50] }}>
                            <Typography variant="caption" color="textSecondary">Fuel Volume</Typography>
                            <Typography variant="h3" sx={{ mt: 0.5 }}>{card.fuelVolume} Gal</Typography>
                        </Paper>
                    </Grid>
                </Grid>

                {/* Last Refill */}
                <Paper variant="outlined" sx={{ p: 2, mb: 4 }}>
                    <Grid container alignItems="center" justifyContent="space-between">
                        <Grid item>
                            <Typography variant="caption" color="textSecondary">Last Refill</Typography>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{card.lastRefill}</Typography>
                        </Grid>
                        <Grid item>
                            <Stack alignItems="flex-end">
                                <Typography variant="caption" color="textSecondary">Location</Typography>
                                <Stack direction="row" alignItems="center" spacing={0.5}>
                                    <LocationOnIcon sx={{ fontSize: '0.8rem', color: theme.palette.error.main }} />
                                    <Typography variant="subtitle2">{card.location}</Typography>
                                </Stack>
                            </Stack>
                        </Grid>
                    </Grid>
                </Paper>

                {/* Assignments & Limits Form */}
                <Typography variant="subtitle2" sx={{ mb: 2, textTransform: 'uppercase', color: 'text.secondary' }}>
                    Assignments & Limits
                </Typography>

                <Grid container spacing={2} sx={{ mb: 4 }}>
                    <Grid size={{ lg: 12 }}>
                        <Typography variant="caption" color="textSecondary" sx={{ mb: 1, display: 'block' }}>Assigned Driver</Typography>
                        <TextField
                            fullWidth
                            select
                            defaultValue={card.driver}
                            size="small"
                        >
                            <MenuItem value={card.driver}>{card.driver}</MenuItem>
                            {/* Mock other drivers */}
                            <MenuItem value="John Doe">John Doe</MenuItem>
                        </TextField>
                    </Grid>
                    <Grid size={{ lg: 12 }}>
                        <Typography variant="caption" color="textSecondary" sx={{ mb: 1, display: 'block' }}>Assigned Vehicle</Typography>
                        <TextField
                            fullWidth
                            select
                            defaultValue={card.vehicle || "Ford Transit • F-8921"}
                            size="small"
                            InputProps={{
                                startAdornment: <DirectionsCarIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                            }}
                        >
                            <MenuItem value={card.vehicle || "Ford Transit • F-8921"}>{card.vehicle || "Ford Transit • F-8921"}</MenuItem>
                            <MenuItem value="Toyota Hilux • T-4402">Toyota Hilux • T-4402</MenuItem>
                        </TextField>
                    </Grid>
                    <Grid size={{ lg: 6 }}>
                        <Typography variant="caption" color="textSecondary" sx={{ mb: 1, display: 'block' }}>Limit ($/Mo)</Typography>
                        <TextField
                            fullWidth
                            defaultValue={card.monthlyLimit}
                            size="small"
                        />
                    </Grid>
                    <Grid size={{ lg: 6 }}>
                        <Typography variant="caption" color="textSecondary" sx={{ mb: 1, display: 'block' }}>Fuel Type</Typography>
                        <TextField
                            fullWidth
                            select
                            defaultValue={card.fuelType || "Diesel"}
                            size="small"
                        >
                            <MenuItem value="Diesel">Diesel</MenuItem>
                            <MenuItem value="Petrol">Petrol</MenuItem>
                        </TextField>
                    </Grid>
                </Grid>

                {/* Security Control */}
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <SecurityIcon color="error" fontSize="small" />
                    <Typography variant="subtitle2" color="error" sx={{ textTransform: 'uppercase', fontWeight: 700 }}>
                        Security Control
                    </Typography>
                </Stack>

                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={6}>
                        <Button variant="outlined" color="inherit" fullWidth sx={{ borderColor: 'grey.300', color: 'text.primary' }}>
                            Disable Temporarily
                        </Button>
                    </Grid>
                    <Grid item xs={6}>
                        <Button variant="contained" color="error" fullWidth sx={{ bgcolor: '#ffebee', color: '#d32f2f', '&:hover': { bgcolor: '#ffcdd2' }, boxShadow: 'none' }}>
                            Block Card
                        </Button>
                    </Grid>
                </Grid>

                {/* <Alert
                    severity="warning"
                    icon={<WarningAmberIcon fontSize="inherit" />}
                    sx={{
                        bgcolor: '#fff8e1',
                        color: 'warning.dark',
                        '& .MuiAlert-icon': { color: 'warning.main' },
                        mb: 4
                    }}
                >
                    <AlertTitle sx={{ fontWeight: 700 }}>Suspicious Activity Flagged</AlertTitle>
                    Unusual refill at 3:00 AM outside assigned region detected yesterday.
                </Alert> */}

                <Box sx={{ display: 'flex', justifyContent: 'space-between', }}>
                    <Button onClick={onClose} variant="text" color="inherit">Cancel</Button>
                    <Button variant="contained" color="primary">Save Changes</Button>
                </Box>

            </Box>
        </MainCard>
    );
};

FuelCardDetails.propTypes = {
    card: PropTypes.object,
    onClose: PropTypes.func
};

export default FuelCardDetails;
