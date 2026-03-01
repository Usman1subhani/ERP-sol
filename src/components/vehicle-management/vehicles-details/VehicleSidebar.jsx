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
import Avatar from '@mui/material/Avatar';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';

// icons
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import AssessmentIcon from '@mui/icons-material/Assessment';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';

const VehicleSidebar = ({ vehicle }) => {
    const theme = useTheme();

    return (
        <Stack spacing={3}>
            {/* Operational Status */}
            <Card sx={{ borderRadius: 3, border: '1px solid', borderColor: theme.palette.divider, boxShadow: 'none' }}>
                <CardContent sx={{ p: 3 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                            <MonitorHeartIcon color="primary" fontSize="small" />
                            <Typography variant="h5" sx={{ fontWeight: 700 }}>Operational Status</Typography>
                        </Stack>
                        <Typography variant="subtitle2" color="primary" sx={{ cursor: 'pointer', fontWeight: 700 }}>Change</Typography>
                    </Stack>
                    <Box sx={{ bgcolor: '#f0fdf4', p: 2.5, borderRadius: 3, textAlign: 'center', mb: 3, border: '1px solid', borderColor: '#dcfce7' }}>
                        <Stack direction="row" spacing={1} justifyContent="center" alignItems="center" sx={{ mb: 0.5 }}>
                            <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: '#22c55e' }} />
                            <Typography variant="h3" sx={{ color: '#166534', fontWeight: 800 }}>{vehicle.status}</Typography>
                        </Stack>
                        <Typography variant="caption" sx={{ color: '#166534', fontWeight: 500 }}>Vehicle operational and assigned</Typography>
                    </Box>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 6 }}>
                            <Box sx={{ p: 2, bgcolor: theme.palette.grey[50], borderRadius: 2, textAlign: 'center' }}>
                                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>Odometer</Typography>
                                <Typography variant="h4" sx={{ mt: 0.5, fontWeight: 700 }}>{vehicle.operational?.odometer}</Typography>
                            </Box>
                        </Grid>
                        <Grid size={{ xs: 6 }}>
                            <Box sx={{ p: 2, bgcolor: theme.palette.grey[50], borderRadius: 2, textAlign: 'center' }}>
                                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>Fuel Level</Typography>
                                <Typography variant="h4" sx={{ mt: 0.5, fontWeight: 700 }}>{vehicle.operational?.fuelLevel}</Typography>
                            </Box>
                        </Grid>
                    </Grid>
                    <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mt: 3, textAlign: 'center', fontStyle: 'italic' }}>
                        Last updated: {vehicle.operational?.lastUpdated}
                    </Typography>
                </CardContent>
            </Card>

            {/* Assigned Driver */}
            <Card sx={{ borderRadius: 3, border: '1px solid', borderColor: theme.palette.divider, boxShadow: 'none' }}>
                <CardContent sx={{ p: 3 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                            <Typography variant="h5" sx={{ fontWeight: 700 }}>Assigned Driver</Typography>
                        </Stack>
                        <Typography variant="subtitle2" color="primary" sx={{ cursor: 'pointer', fontWeight: 700 }}>View History</Typography>
                    </Stack>
                    <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={vehicle.assignedDriver?.img} sx={{ width: 56, height: 56, border: '2px solid', borderColor: theme.palette.primary.light }} />
                        <Box>
                            <Typography variant="h4" sx={{ fontWeight: 800 }}>{vehicle.assignedDriver?.name}</Typography>
                            <Typography variant="subtitle2" color="textSecondary" sx={{ fontWeight: 500 }}>{vehicle.assignedDriver?.role}</Typography>
                        </Box>
                    </Stack>
                    <Divider sx={{ my: 3 }} />
                    <Stack spacing={2}>
                        <Box>
                            <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700, textTransform: 'uppercase', mb: 0.5, display: 'block' }}>Assigned Since</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{vehicle.assignedDriver?.joined}</Typography>
                        </Box>
                        <Box>
                            <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 700, textTransform: 'uppercase', mb: 0.5, display: 'block' }}>Current Project</Typography>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{vehicle.assignedDriver?.project}</Typography>
                        </Box>
                    </Stack>
                </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card sx={{ borderRadius: 3, border: '1px solid', borderColor: theme.palette.divider, boxShadow: 'none' }}>
                <CardContent sx={{ p: 3 }}>
                    <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>Quick Actions</Typography>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 6 }}>
                            <Button
                                fullWidth
                                variant="outlined"
                                sx={{ flexDirection: 'column', py: 2.5, borderRadius: 2, height: '100%', borderColor: theme.palette.grey[200], bgcolor: theme.palette.grey[50], color: theme.palette.text.primary, '&:hover': { bgcolor: theme.palette.grey[100] } }}
                            >
                                <PendingActionsIcon sx={{ mb: 1, color: theme.palette.primary.main }} />
                                <Typography variant="caption" sx={{ fontWeight: 700 }}>Log Service</Typography>
                            </Button>
                        </Grid>
                        <Grid size={{ xs: 6 }}>
                            <Button
                                fullWidth
                                variant="outlined"
                                sx={{ flexDirection: 'column', py: 2.5, borderRadius: 2, height: '100%', borderColor: theme.palette.grey[200], bgcolor: theme.palette.grey[50], color: theme.palette.text.primary, '&:hover': { bgcolor: theme.palette.grey[100] } }}
                            >
                                <AssessmentIcon sx={{ mb: 1, color: theme.palette.primary.main }} />
                                <Typography variant="caption" sx={{ fontWeight: 700 }}>New Inspection</Typography>
                            </Button>
                        </Grid>
                        <Grid size={{ xs: 6 }}>
                            <Button
                                fullWidth
                                variant="outlined"
                                sx={{ flexDirection: 'column', py: 2.5, borderRadius: 2, height: '100%', borderColor: theme.palette.grey[200], bgcolor: theme.palette.grey[50], color: theme.palette.text.primary, '&:hover': { bgcolor: theme.palette.grey[100] } }}
                            >
                                <ReportProblemIcon sx={{ mb: 1, color: theme.palette.error.main }} />
                                <Typography variant="caption" sx={{ fontWeight: 700 }}>Report Issue</Typography>
                            </Button>
                        </Grid>
                        <Grid size={{ xs: 6 }}>
                            <Button
                                fullWidth
                                variant="outlined"
                                sx={{ flexDirection: 'column', py: 2.5, borderRadius: 2, height: '100%', borderColor: theme.palette.grey[200], bgcolor: theme.palette.grey[50], color: theme.palette.text.primary, '&:hover': { bgcolor: theme.palette.grey[100] } }}
                            >
                                <UploadFileIcon sx={{ mb: 1, color: theme.palette.info.main }} />
                                <Typography variant="caption" sx={{ fontWeight: 700 }}>Upload Doc</Typography>
                            </Button>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </Stack>
    );
};

VehicleSidebar.propTypes = {
    vehicle: PropTypes.object.isRequired
};

export default VehicleSidebar;
