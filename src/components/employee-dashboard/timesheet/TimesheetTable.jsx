import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    Chip,
    IconButton,
    Button,
    Stack,
    Switch,
    FormControlLabel,
    TablePagination
} from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';

// third-party
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isWeekend, addDays } from 'date-fns';

// ==============================|| TIMESHEET TABLE ||============================== //

export default function TimesheetTable() {
    const theme = useTheme();
    const [days, setDays] = useState([]);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [filter, setFilter] = useState('all'); // 'all', 'regular', 'overtime'

    // Mock current date for demo purposes
    const currentDate = new Date();

    useEffect(() => {
        const start = startOfMonth(currentDate);
        const end = endOfMonth(currentDate);
        const daysInMonth = eachDayOfInterval({ start, end });

        // Enhance days with mock data properties for consistent filtering
        const processedDays = daysInMonth.map(day => {
            const isToday = isSameDay(day, currentDate);
            const isFuture = day > currentDate;
            const isWknd = isWeekend(day);

            let hasOvertime = false;
            // Randomly assign overtime to some random past weekdays (dates < 20th for example, to be safe)
            if (!isFuture && !isWknd && !isToday && day.getDate() % 5 === 0) {
                hasOvertime = true;
            }

            return {
                date: day,
                isToday,
                isFuture,
                isWknd,
                hasOvertime
            };
        });

        setDays(processedDays);
    }, []);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleFilterChange = (type) => {
        setFilter(type);
        setPage(0);
    };

    const getStatusChip = (dayData) => {
        const { date, isToday, isFuture, isWknd } = dayData;
        if (isToday) return <Chip label="Active" color="primary" variant="outlined" size="small" />;
        if (isFuture) return <Chip label="Pending" size="small" sx={{ bgcolor: theme.palette.grey[100], color: theme.palette.grey[500] }} />;
        if (isWknd) return <Chip label="Weekend" size="small" sx={{ bgcolor: theme.palette.grey[200] }} />;
        return <Chip label="Present" color="success" size="small" sx={{ bgcolor: theme.palette.success.light, color: theme.palette.success.dark }} />;
    };

    // Filter logic
    const filteredDays = days.filter(dayData => {
        if (filter === 'all') return true;
        if (filter === 'overtime') return dayData.hasOvertime;
        if (filter === 'regular') return !dayData.hasOvertime && !dayData.isWknd; // Show regular working days
        return true;
    });

    return (
        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                <Stack>
                    <Typography variant="h4">Detailed View</Typography>
                    {/* <Typography variant="body2" color="textSecondary">Review your daily entries before submission</Typography> */}
                </Stack>
                <Stack direction="row" spacing={1}>
                    {/* Toggle buttons mock */}
                    <Button
                        variant={filter === 'regular' ? "contained" : "outlined"}
                        size="medium"
                        color={filter === 'regular' ? "success" : "inherit"}
                        onClick={() => handleFilterChange(filter === 'regular' ? 'all' : 'regular')}
                        sx={{ borderRadius: 5, textTransform: 'none', borderColor: filter === 'regular' ? '' : '#ddd' }}
                    >
                        Regular
                    </Button>
                    <Button
                        variant={filter === 'overtime' ? "contained" : "outlined"}
                        size="medium"
                        color={filter === 'overtime' ? "primary" : "inherit"} // primary color for overtime active
                        onClick={() => handleFilterChange(filter === 'overtime' ? 'all' : 'overtime')}
                        sx={{ borderRadius: 5, textTransform: 'none', borderColor: filter === 'overtime' ? '' : '#ddd' }}
                    >
                        Overtime
                    </Button>
                </Stack>
            </Stack>

            <TableContainer>
                <Table sx={{ minWidth: 800 }}>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, }}>DATE</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600 }}>CLOCK IN</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600 }}>CLOCK OUT</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600 }}>BREAK</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600 }}>REGULAR HRS</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600 }}>OVERTIME</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600 }}>TOTAL</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600 }}>STATUS</TableCell>
                            <TableCell align="right" sx={{ color: 'text.secondary', fontWeight: 600 }}>Log Out</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {filteredDays
                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            .map((dayData) => {
                                const { date, isToday, isFuture, isWknd, hasOvertime } = dayData;

                                // Better Data Simulation
                                let clockIn = '-:-';
                                let clockOut = '-:-';
                                let regularHrs = '-';
                                let overtime = '-';
                                let total = '-';
                                let statusChip;

                                if (isWknd) {
                                    statusChip = getStatusChip(dayData); // Weekend
                                } else if (isFuture) {
                                    // Future Weekdays
                                    statusChip = getStatusChip(dayData); // Pending
                                } else if (isToday) {
                                    // Today
                                    clockIn = '09:00 AM';
                                    clockOut = '-:-';
                                    regularHrs = isWknd ? '-' : '5h 40m';
                                    total = 'Running';
                                    statusChip = getStatusChip(dayData); // Active
                                } else {
                                    // Past Weekdays (Completed)
                                    clockIn = '09:00 AM';

                                    if (hasOvertime) {
                                        clockOut = '08:30 PM';
                                        regularHrs = '8h 00m';
                                        overtime = '2h 30m';
                                        total = '10h 30m';
                                    } else {
                                        clockOut = '06:00 PM';
                                        regularHrs = '8h 00m';
                                        total = '9h 00m'; // 8h working + 1h break (assuming spread) or just work time. Keeping 9h as per previous snippet implication or standard
                                    }
                                    statusChip = getStatusChip(dayData); // Present
                                }

                                return (
                                    <TableRow key={date.toISOString()} hover sx={{ bgcolor: isToday ? theme.palette.primary.lighter : 'transparent' }}>
                                        <TableCell>
                                            <Typography variant="subtitle2" fontWeight={isToday ? 'bold' : 'normal'}>
                                                {format(date, 'EEE, MMM d')}
                                            </Typography>
                                            <Typography variant="caption" color={isToday ? 'primary' : 'textSecondary'}>
                                                {isToday ? 'Today' : isWknd ? 'Weekend' : 'Working Day'}
                                            </Typography>
                                        </TableCell>

                                        <TableCell>{clockIn}</TableCell>
                                        <TableCell>{clockOut}</TableCell>
                                        <TableCell>{!isFuture && !isWknd ? '1h 00m' : '-'}</TableCell>
                                        <TableCell>{regularHrs}</TableCell>
                                        <TableCell sx={{ color: hasOvertime ? theme.palette.warning.main : 'inherit', fontWeight: hasOvertime ? 'bold' : 'normal' }}>{overtime}</TableCell>
                                        <TableCell sx={{ fontWeight: 'bold' }}>{total}</TableCell>

                                        <TableCell>{statusChip}</TableCell>

                                        <TableCell align="right">
                                            {isToday ? (
                                                <Button variant="contained" color="primary" size="small">Clock Out</Button>
                                            ) : (
                                                !isFuture && !isWknd ? (
                                                    <Typography variant="body2" fontWeight="bold">{clockOut}</Typography>
                                                ) : (
                                                    <IconButton size="small" disabled>
                                                        <EditOutlinedIcon fontSize="small" />
                                                    </IconButton>
                                                )
                                            )}
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                    </TableBody>
                </Table>
            </TableContainer>

            <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={filteredDays.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />

            {/* <Stack direction="row" justifyContent="space-between" alignItems="center" mt={3}>
                <Typography variant="caption" color="textSecondary">
                    Note: Timesheets lock automatically on Sunday at 11:59 PM.
                </Typography>
                <Stack direction="row" spacing={2}>
                    <Button color="inherit">Save as Draft</Button>
                    <Button variant="contained" color="primary">Submit for Approval</Button>
                </Stack>
            </Stack> */}
        </Paper>
    );
}
