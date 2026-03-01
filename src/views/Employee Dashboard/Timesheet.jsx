import { useEffect, useState } from 'react';

// material-ui
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';

// project imports
import ReportCard from 'components/cards/ReportCard';
import TimesheetHeader from 'components/employee-dashboard/timesheet/TimesheetHeader';
import TimesheetTable from 'components/employee-dashboard/timesheet/TimesheetTable';
import { GRID_SPACING } from 'config';

// data
import { timesheetSummaryData } from 'components/employee-dashboard/timesheet/data';

// ==============================|| EMPLOYEE TIMESHEET ||============================== //

export default function EmployeeTimesheet() {
    const [isLoading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(false);
    }, []);

    return (
        <Grid container spacing={GRID_SPACING}>
            {/* Header Section */}
            <Grid size={{ xs: 12, sm: 6, lg: 12 }}>
                <TimesheetHeader />
            </Grid>

            {/* Summary Cards */}
            {timesheetSummaryData.map((data, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 4 }}>
                    <ReportCard {...data} />
                </Grid>
            ))}

            {/* Detailed Table */}
            <Grid size={{ xs: 12, sm: 6, lg: 12 }}>
                <TimesheetTable />
            </Grid>
        </Grid>
    );
}
