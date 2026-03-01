import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';

// icons
import GpsFixedTwoToneIcon from '@mui/icons-material/GpsFixedTwoTone';
import PersonAddTwoToneIcon from '@mui/icons-material/PersonAddTwoTone';
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';

const VehicleHeader = ({ vehicle }) => {
    const theme = useTheme();

    return (
        <Card sx={{ mb: 3, borderRadius: 3, boxShadow: theme.customShadows?.z1 || 1, border: '1px solid', borderColor: theme.palette.divider }}>
            <CardContent sx={{ p: 4 }}>
                <Grid container spacing={4} alignItems="center" justifyContent="space-between">
                    <Grid item xs={12} md={8}>
                        <Stack direction="row" spacing={4} alignItems="center">
                            {/* Vehicle Image */}
                            <Box sx={{ position: 'relative', width: 240, height: 160, flexShrink: 0 }}>
                                <img
                                    src={vehicle.img}
                                    alt={vehicle.name}
                                    style={{ width: '100%', height: '100%', borderRadius: '16px', objectFit: 'cover' }}
                                />
                                <Chip
                                    label={vehicle.status}
                                    size="small"
                                    color={vehicle.status === 'Active' ? 'success' : 'warning'}
                                    sx={{
                                        position: 'absolute',
                                        top: 12,
                                        left: 12,
                                        fontWeight: 800,
                                        height: 24,
                                        fontSize: '0.7rem',
                                        textTransform: 'uppercase',
                                        bgcolor: vehicle.status === 'Active' ? '#f0fdf4' : '#fffbeb',
                                        color: vehicle.status === 'Active' ? 'success.main' : 'warning.main',
                                        border: '1px solid',
                                        borderColor: vehicle.status === 'Active' ? 'success.light' : 'warning.light',
                                        '& .MuiChip-label': { px: 1 }
                                    }}
                                />
                            </Box>

                            {/* Vehicle Info */}
                            <Box>
                                <Typography variant="h2" sx={{ fontWeight: 800, fontSize: '1.875rem', color: theme.palette.text.primary, mb: 1 }}>
                                    {vehicle.basicInfo?.year} {vehicle.name}
                                </Typography>
                                <Typography variant="h4" sx={{ fontWeight: 500, color: theme.palette.text.secondary, mb: 2 }}>
                                    {vehicle.model} • {vehicle.engineFuel?.fuelType} • {vehicle.engineFuel?.driveType}
                                </Typography>
                                <Stack direction="row" spacing={3}>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                            VIN
                                        </Typography>
                                        <Typography variant="body1" sx={{ fontWeight: 600, color: theme.palette.text.primary, mt: 0.5 }}>
                                            {vehicle.basicInfo?.vin}
                                        </Typography>
                                    </Box>
                                    <Box>
                                        <Typography variant="caption" sx={{ color: theme.palette.text.secondary, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                            REG
                                        </Typography>
                                        <Typography variant="body1" sx={{ fontWeight: 600, color: theme.palette.text.primary, mt: 0.5 }}>
                                            {vehicle.registration}
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Box>
                        </Stack>
                    </Grid>

                    {/* Action Buttons */}
                    <Grid item xs={12} md={4}>
                        <Stack spacing={2} sx={{ maxWidth: 300, ml: 'auto' }}>
                            <Stack direction="row" spacing={2}>
                                <Button
                                    fullWidth
                                    variant="outlined"
                                    startIcon={<GpsFixedTwoToneIcon />}
                                    sx={{
                                        borderRadius: '12px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        py: 1,
                                        borderColor: theme.palette.divider,
                                        color: theme.palette.text.primary,
                                        '&:hover': { bgcolor: theme.palette.grey[50], borderColor: theme.palette.grey[300] }
                                    }}
                                >
                                    Track
                                </Button>
                                <Button
                                    fullWidth
                                    variant="outlined"
                                    startIcon={<PersonAddTwoToneIcon />}
                                    sx={{
                                        borderRadius: '12px',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        py: 1,
                                        borderColor: theme.palette.divider,
                                        color: theme.palette.text.primary,
                                        '&:hover': { bgcolor: theme.palette.grey[50], borderColor: theme.palette.grey[300] }
                                    }}
                                >
                                    Reassign
                                </Button>
                            </Stack>
                            <Button
                                fullWidth
                                variant="contained"
                                startIcon={<EditTwoToneIcon />}
                                sx={{
                                    borderRadius: '12px',
                                    textTransform: 'none',
                                    fontWeight: 700,
                                    py: 1.5,
                                    bgcolor: theme.palette.primary.main,
                                    boxShadow: `0 4px 12px ${theme.palette.primary.light}80`,
                                    '&:hover': { bgcolor: theme.palette.primary.dark }
                                }}
                            >
                                Edit Details
                            </Button>
                        </Stack>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    );
};

VehicleHeader.propTypes = {
    vehicle: PropTypes.object.isRequired
};

export default VehicleHeader;
