
import React from 'react';
import { Box, Typography, Grid, Paper, LinearProgress, Stack } from '@mui/material';
import {
    AccessTime as ClockIcon,
    BeachAccess as LeaveIcon,
    PersonAdd as OpenShiftIcon,
    History as PendingIcon
} from '@mui/icons-material';

const StatusCard = ({ title, icon: Icon, mainValue, subValue, footerText, footerColor, progressValue, iconColor }) => (
    <Paper
        elevation={0}
        sx={{
            p: 3,
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            height: '100%',
        }}
    >
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
            <Typography variant="subtitle2" color="text.secondary">
                {title}
            </Typography>
            <Icon sx={{ color: iconColor }} />
        </Stack>

        <Stack direction="row" alignItems="baseline" spacing={1} mb={1}>
            <Typography variant="h4" fontWeight="bold">
                {mainValue}
            </Typography>
            {subValue && (
                <Typography variant="h6" color="text.secondary" fontWeight="normal">
                    / {subValue}
                </Typography>
            )}
            <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                FILLED
            </Typography>
        </Stack>

        {progressValue && (
            <LinearProgress
                variant="determinate"
                value={progressValue}
                sx={{ mb: 2, height: 6, borderRadius: 3, bgcolor: 'grey.100', '& .MuiLinearProgress-bar': { bgcolor: iconColor } }}
            />
        )}

        {!progressValue && <Box sx={{ mb: 2 }} />}

        <Typography variant="body2" sx={{ color: footerColor }}>
            {footerText}
        </Typography>
    </Paper>
);

const StatusCardGrid = () => {
    return (
        <><Grid container spacing={3} mb={3}>
            <Grid item xs={12} sm={6} lg={4}>
                <StatusCard
                    title="Today's Active"
                    icon={ClockIcon}
                    iconColor="primary.main"
                    mainValue="18"
                    subValue="22"
                    progressValue={82}
                    footerText="Filled"
                    footerColor="text.secondary" />
            </Grid>
            <Grid item xs={12} sm={6} lg={4}>
                <Paper
                    elevation={0}
                    sx={{
                        p: 3,
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'divider',
                        height: '100%',
                    }}
                >
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Employees On Leave
                        </Typography>
                        <LeaveIcon sx={{ color: 'orange' }} />
                    </Stack>
                    <Typography variant="h4" fontWeight="bold" sx={{ mb: 2 }}>
                        4 <Typography component="span" variant="body1" color="text.secondary">Today</Typography>
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'warning.main' }}>
                        2 Returning tomorrow
                    </Typography>
                </Paper>
            </Grid>
            <Grid item xs={12} sm={6} lg={4}>
                <Paper
                    elevation={0}
                    sx={{
                        p: 3,
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'divider',
                        height: '100%',
                    }}
                >
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Open Shifts
                        </Typography>
                        <OpenShiftIcon sx={{ color: 'error.main' }} />
                    </Stack>
                    <Typography variant="h4" fontWeight="bold" sx={{ mb: 2 }}>
                        3 <Typography component="span" variant="body1" color="text.secondary">Unassigned</Typography>
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'error.main' }}>
                        Urgent attention needed
                    </Typography>
                </Paper>
            </Grid>
            <Grid item xs={12} sm={6} lg={4}>
                <Paper
                    elevation={0}
                    sx={{
                        p: 3,
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'divider',
                        height: '100%',
                    }}
                >
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Overtime Pending
                        </Typography>
                        <PendingIcon sx={{ color: 'text.secondary' }} />
                    </Stack>
                    <Typography variant="h4" fontWeight="bold" sx={{ mb: 2 }}>
                        4 <Typography component="span" variant="body1" color="text.secondary">Requests</Typography>
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Avg wait : 2h
                    </Typography>
                </Paper>
            </Grid>
        </Grid><Typography variant="h4" fontWeight="bold" sx={{ mb: 2 }}>
                4 <Typography component="span" variant="body1" color="text.secondary">Requests</Typography>
            </Typography><Typography variant="body2" color="text.secondary">
                Avg wait : 2h
            </Typography></>
    )  
};

export default StatusCardGrid;
