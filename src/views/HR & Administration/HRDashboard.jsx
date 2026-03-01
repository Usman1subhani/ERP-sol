import { Grid, Typography, Box, Button } from '@mui/material';
import StatsCard from 'components/HR & Administration/HR_Dashboard/StatsCard';

// assets
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined';
import AssignmentTurnedInOutlinedIcon from '@mui/icons-material/AssignmentTurnedInOutlined';
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined';
import AddIcon from '@mui/icons-material/Add';

// Components
import AttendanceChart from 'components/HR & Administration/HR_Dashboard/AttendanceChart';
import DepartmentChart from 'components/HR & Administration/HR_Dashboard/DepartmentChart';
import HiringPipeline from 'components/HR & Administration/HR_Dashboard/HiringPipeline';
import QuickActions from 'components/HR & Administration/HR_Dashboard/QuickActions';
import AlertsReminders from 'components/HR & Administration/HR_Dashboard/AlertsReminders';
import MainCard from 'components/cards/MainCard';

const HRDashboard = () => {
    return (
        <Grid container spacing={3}>
            {/* Header */}
            {/* <Grid item xs={12}>
                <Grid container justifyContent="space-between" alignItems="center">
                    <Grid item>
                        <Typography variant="h2" component="h1">
                            Dashboard
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                            Overview for Wednesday, Oct 25
                        </Typography>
                    </Grid>
                    <Grid item>
                        <Button variant="contained" color="primary" startIcon={<AddIcon />}>
                            Quick Action
                        </Button>
                    </Grid>
                </Grid>
            </Grid> */}

            {/* Stats Cards */}
            <Grid size={{ xs: 12, sm: 6, lg: 12 }}>
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <StatsCard
                            title="Total Employees"
                            count="142"
                            subtitle="138 Active, 4 On Leave"
                            icon={GroupOutlinedIcon}
                            color="primary"
                            trendValue="+5%"
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <StatsCard
                            title="New Hires (Month)"
                            count="8"
                            subtitle="2 starting next week"
                            icon={PersonAddOutlinedIcon}
                            color="secondary"
                            trendValue="+2"
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <StatsCard
                            title="Pending Approvals"
                            count="3"
                            subtitle="Leave requests & expenses"
                            icon={AssignmentTurnedInOutlinedIcon}
                            color="warning"
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <StatsCard
                            title="Open Positions"
                            count="5"
                            subtitle="45 active candidates"
                            icon={WorkOutlineOutlinedIcon}
                            color="error"
                        />
                    </Grid>
                </Grid>
            </Grid>

            {/* Middle Section */}
            <Grid size={{ xs: 12, sm: 6, lg: 8 }}>
                <Grid container spacing={3}>
                    {/* Attendance Today */}
                    <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                        <MainCard title="Attendance Today" content={false}>
                            <Box sx={{ p: 2, minHeight: 330, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <AttendanceChart />
                            </Box>
                        </MainCard>
                    </Grid>

                    {/* By Department */}
                    <Grid size={{ xs: 12, sm: 6, lg: 6 }}>
                        <MainCard title="By Department" content={false}>
                            <Box sx={{ p: 3, minHeight: 330, display: 'flex', alignItems: 'center' }}>
                                <DepartmentChart />
                            </Box>
                        </MainCard>
                    </Grid>

                    {/* Hiring Pipeline */}
                    <Grid size={{ xs: 12, sm: 6, lg: 12 }}>
                        <MainCard title="Hiring Pipeline" secondary={<Button size="small">View Recruitment</Button>}>
                            <Box sx={{ p: 2, minHeight: 150 }}>
                                <HiringPipeline />
                            </Box>
                        </MainCard>
                    </Grid>
                </Grid>
            </Grid>

            {/* Right Side */}
            <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                <Grid container spacing={3}>
                    {/* Quick Actions */}
                    <Grid size={{ xs: 12, sm: 6, lg: 12 }}>
                        <MainCard title="Quick Actions">
                            <Box sx={{ minHeight: 200 }}>
                                <QuickActions />
                            </Box>
                        </MainCard>
                    </Grid>

                    {/* Alerts & Reminders */}
                    <Grid item size={{ xs: 12, sm: 6, lg: 12 }}>
                        <MainCard title={
                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                <Typography variant="h4">Alerts & Reminders</Typography>
                                <Box sx={{ bgcolor: 'error.light', color: 'error.dark', px: 1, borderRadius: 1 }}>3 New</Box>
                            </Box>
                        }>
                            <Box sx={{ minHeight: 200 }}>
                                <AlertsReminders />
                            </Box>
                        </MainCard>
                    </Grid>
                </Grid>
            </Grid>
        </Grid>
    );
};

export default HRDashboard;
