import React from 'react';
import { useTheme, alpha } from '@mui/material/styles';
import {
    Box,
    Typography,
    Stack,
    Grid,
    IconButton,
    Avatar
} from '@mui/material';
import MainCard from 'components/cards/MainCard';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const QuickActions = () => {
    const theme = useTheme();

    const actions = [
        { title: 'Log Trip', icon: <LocalShippingOutlinedIcon color="primary" />, color: theme.palette.primary.main },
        { title: 'Report Issue', icon: <ReportProblemOutlinedIcon color="error" />, color: theme.palette.error.main }
    ];

    return (
        <MainCard sx={{ height: 'fit-content', mb: 3 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>Quick Actions</Typography>
            <Grid container spacing={2}>
                {actions.map((action, index) => (
                    <Grid item xs={6} key={index}>
                        <Box sx={{
                            p: 3,
                            borderRadius: 3,
                            border: '1px solid',
                            borderColor: theme.palette.divider,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            textAlign: 'center',
                            cursor: 'pointer',
                            '&:hover': { bgcolor: alpha(action.color, 0.04) }
                        }}>
                            <Box sx={{
                                width: 48,
                                height: 48,
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                bgcolor: alpha(action.color, 0.1),
                                mb: 1.5
                            }}>
                                {action.icon}
                            </Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{action.title}</Typography>
                        </Box>
                    </Grid>
                ))}
            </Grid>
        </MainCard>
    );
};

const RecentActivity = () => {
    const theme = useTheme();

    const activities = [
        {
            title: 'Vehicle #402 back in service',
            time: '2 hours ago',
            description: 'Maintenance completed by John D.',
            type: 'success'
        },
        {
            title: 'Fuel Log Updated',
            time: '5 hours ago',
            description: 'Bulk upload for West Coast Fleet',
            type: 'info'
        },
        {
            title: 'New Driver Assigned',
            time: 'Yesterday',
            description: 'Mike R. assigned to Vehicle #112',
            type: 'primary'
        }
    ];

    return (
        <MainCard>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>Recent Activity</Typography>
            <Stack spacing={3}>
                {activities.map((activity, index) => (
                    <Stack key={index} direction="row" spacing={2}>
                        <Box sx={{ pt: 0.5 }}>
                            <FiberManualRecordIcon sx={{
                                fontSize: '0.75rem',
                                color: theme.palette[activity.type]?.main || theme.palette.primary.main
                            }} />
                        </Box>
                        <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{activity.title}</Typography>
                            <Typography variant="caption" color="textSecondary">{activity.description} • {activity.time}</Typography>
                        </Box>
                    </Stack>
                ))}
            </Stack>
        </MainCard>
    );
};

export { QuickActions, RecentActivity };
