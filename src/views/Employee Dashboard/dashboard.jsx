import { useEffect, useState } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

// project imports
import ReportCard from 'components/cards/ReportCard';
import MyTasksTable from 'components/employee-dashboard/dashboard/MyTasksTable';
import QuickActions from 'components/employee-dashboard/dashboard/QuickActions';
import LeaveBalance from 'components/employee-dashboard/dashboard/LeaveBalance';
import RecentRequests from 'components/employee-dashboard/dashboard/RecentRequests';
import Notifications from 'components/employee-dashboard/dashboard/Notifications';
import { LeaveDistribution } from 'components/rota-management/reports-analytics/LeaveSection';
import { leaveDistributionSeries } from 'views/RotaManagement/ReportAnalysis/data/leave-section-data';
import { GRID_SPACING } from 'config';

// data
import {
    reportCardData,
    myTasksData,
    leaveBalanceData,
    recentRequestsData,
    notificationsData
} from 'components/employee-dashboard/data';

// ==============================|| EMPLOYEE DASHBOARD ||============================== //

export default function EmployeeDashboard() {
    const theme = useTheme();
    const [isLoading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(false);
    }, []);

    return (
        <Grid container spacing={GRID_SPACING}>
            {/* Header Section
            <Grid item xs={12}>
                <Stack spacing={1}>
                    <Typography variant="h2" sx={{ fontWeight: 700 }}>
                        Good Morning, Alex 👋
                    </Typography>
                    <Typography variant="body1" color="textSecondary">
                        Here's your daily overview for Tuesday, Oct 24, 2023
                    </Typography>
                </Stack>
            </Grid> */}

            {/* Summary Cards */}
            {reportCardData.map((data, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 4 }}>
                    <ReportCard {...data} />
                </Grid>
            ))}

            {/* Main Content Area */}
            {/* Row 2: My Tasks and Side Widgets */}
            <Grid size={{ xs: 12, sm: 6, lg: 8 }}>
                <MyTasksTable data={myTasksData} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                <Stack spacing={GRID_SPACING}>
                    <QuickActions />
                    <LeaveBalance data={leaveBalanceData} />
                </Stack>
            </Grid>

            {/* Row 3: Recent Requests and Notifications */}
            <Grid size={{ xs: 12, md: 4 }}>
                <RecentRequests data={recentRequestsData} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <LeaveDistribution series={leaveDistributionSeries} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
                <Notifications data={notificationsData} />
            </Grid>
        </Grid>
    );
}
