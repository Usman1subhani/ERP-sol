
import { useState, useMemo } from 'react';

// material-ui
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper'; // Added Paper for background fix

// project imports
import ReportCard from 'components/cards/ReportCard';
import AttendanceTable from 'components/HR & Administration/Attendence_System/AttendanceTable';
import MonthlyAttendanceTable from 'components/HR & Administration/Attendence_System/MonthlyAttendanceTable';
import AttendanceFilterBar from 'components/HR & Administration/Attendence_System/AttendanceFilterBar';
import { GRID_SPACING } from 'config';

// data
import { attendanceStats, getAttendanceRecords, getMonthlyAttendanceRecords } from 'components/HR & Administration/Attendence_System/data';

// utilities
const formatDate = (date, view) => {
    const options = view === 'daily'
        ? { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }
        : { month: 'long', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
};

// ==============================|| ATTENDANCE SYSTEM ||============================== //

const AttendanceSystem = () => {
    const [view, setView] = useState('daily'); // 'daily' | 'monthly'
    const [currentDate, setCurrentDate] = useState(new Date()); // Real Date object
    const [searchQuery, setSearchQuery] = useState('');

    const handleDateChange = (direction) => {
        const newDate = new Date(currentDate);
        if (view === 'daily') {
            newDate.setDate(currentDate.getDate() + (direction === 'next' ? 1 : -1));
        } else {
            newDate.setMonth(currentDate.getMonth() + (direction === 'next' ? 1 : -1));
        }
        setCurrentDate(newDate);
    };

    // Filter Logic
    // We get all records for the date/month first, then filter by search query
    // Note: getAttendanceRecords serves Daily, getMonthlyAttendanceRecords serves Monthly

    const tableData = useMemo(() => {
        if (view === 'daily') {
            // Get records for the specific date
            // The mock generator currently is random, we pass the date to "seed" or label it
            const rawData = getAttendanceRecords(currentDate);
            if (!searchQuery) return rawData;
            return rawData.filter(row =>
                row.employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                row.employee.role.toLowerCase().includes(searchQuery.toLowerCase())
            );
        } else {
            // Monthly
            const rawData = getMonthlyAttendanceRecords(currentDate.getFullYear(), currentDate.getMonth());
            if (!searchQuery) return rawData;
            return rawData.filter(row =>
                row.employee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                row.employee.role.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }
    }, [view, currentDate, searchQuery]);

    return (
        <Grid container spacing={GRID_SPACING}>
            {/* Stats Cards */}
            {attendanceStats.map((data, index) => (
                <Grid key={index} size={{ xs: 12, sm: 6, lg: 3 }}>
                    <ReportCard {...data} />
                </Grid>
            ))}

            {/* Filter Bar */}
            <Grid size={12}>
                <AttendanceFilterBar
                    view={view}
                    onViewChange={setView}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    currentDate={formatDate(currentDate, view)}
                    onDateChange={handleDateChange}
                />
            </Grid>

            {/* Attendance Table Section */}
            <Grid size={12}>
                <Paper sx={{ width: '100%', mb: 2 }}>
                    {view === 'daily' ? (
                        <AttendanceTable rows={tableData} />
                    ) : (
                        <MonthlyAttendanceTable rows={tableData} daysInMonth={new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()} />
                    )}
                </Paper>
            </Grid>
        </Grid>
    );
};

export default AttendanceSystem;
