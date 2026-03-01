
import PropTypes from 'prop-types';
import { useState } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';

// icons
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CheckIcon from '@mui/icons-material/Check';
import CancelIcon from '@mui/icons-material/Cancel'; // Absent
import AccessTimeIcon from '@mui/icons-material/AccessTime'; // Late
import EventBusyIcon from '@mui/icons-material/EventBusy'; // Leave
import HomeWorkIcon from '@mui/icons-material/HomeWork'; // WFH or Half day representation
import BedtimeIcon from '@mui/icons-material/Bedtime'; // Half day

// project imports
// import { getMonthlyAttendanceRecords } from './data'; // REMOVED

const HeaderCell = ({ children, align = 'center', sx = {} }) => (
    <TableCell align={align} sx={{
        fontWeight: 600,
        color: 'text.secondary',
        fontSize: '0.75rem',
        borderRight: '1px solid',
        borderColor: 'divider',
        px: 1,
        py: 1,
        minWidth: 40,
        ...sx
    }}>
        {children}
    </TableCell>
);

const StatusIcon = ({ status }) => {
    switch (status) {
        case 'present':
            return (
                <Tooltip title="Present">
                    <CheckIcon sx={{
                        fontSize: 16,
                        color: 'success.light',
                    }} />
                </Tooltip>
            );
        case 'absent':
            return (
                <Tooltip title="Absent">
                    <CancelIcon sx={{
                        color: 'error.light',
                        fontSize: 22,
                    }} />
                </Tooltip>
            );
        case 'late':
            return (
                <Tooltip title="Late Arrival" followCursor>
                    <AccessTimeIcon sx={{
                        fontSize: 22,
                        color: 'warning.light',
                    }} />
                </Tooltip>
            );
        case 'leave':
            return (
                <Tooltip title="On Leave">
                    <EventBusyIcon sx={{
                        color: 'secondary.light',
                        fontSize: 16
                    }} />
                </Tooltip>
            );
        case 'half-day':
            return (
                <Tooltip title="Half Day">
                    <BedtimeIcon sx={{
                        fontSize: 16,
                        color: 'info.light'
                    }} />
                </Tooltip>
            );
        case 'weekend':
            return <Box sx={{ width: 28, height: 28, bgcolor: 'grey.100', borderRadius: 1 }} />; // Empty for weekend
        default:
            return null;
    }
};

const MonthlyAttendanceTable = ({ rows = [], daysInMonth = 30 }) => {
    // Generate headers based on daysInMonth (just mock day names for now as we don't have year/month passed here easily,
    // or rely on rows[0].attendance if valid. Let's use rows[0] if available, else generic.
    // Actually AttendanceSystem passes rows generated for specific month, so rows[0].attendance works best.

    // Fallback if no rows (just show 1-30)
    let headerDays = [];
    if (rows.length > 0 && rows[0].attendance) {
        headerDays = rows[0].attendance;
    } else {
        for (let i = 1; i <= daysInMonth; i++) headerDays.push({ date: i, dayName: '-' });
    }

    return (
        <Box sx={{ width: '100%', overflowX: 'auto', border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <TableContainer sx={{ maxHeight: 600 }}>
                <Table stickyHeader>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ minWidth: 200, position: 'sticky', left: 0, bgcolor: 'white', zIndex: 3, borderRight: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>EMPLOYEE</Typography>
                            </TableCell>
                            {headerDays.map((day) => (
                                <HeaderCell key={day.date}>
                                    <Stack alignItems="center">
                                        <Typography variant="caption" sx={{ fontSize: '0.9rem', fontWeight: 600 }}>{day.date.toString().padStart(2, '0')}</Typography>
                                        <Typography variant="caption" color="textSecondary">{day.dayName}</Typography>
                                    </Stack>
                                </HeaderCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.map((row) => (
                            <TableRow key={row.id} hover>
                                <TableCell sx={{ position: 'sticky', left: 0, bgcolor: 'white', zIndex: 2, borderRight: '1px solid', borderColor: 'divider' }}>
                                    <Stack direction="row" spacing={2} alignItems="center">
                                        <Avatar src={row.employee.img} alt={row.employee.name} />
                                        <Box>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{row.employee.name}</Typography>
                                            <Typography variant="caption" color="textSecondary">{row.employee.role}</Typography>
                                        </Box>
                                    </Stack>
                                </TableCell>
                                {row.attendance.map((day, idx) => (
                                    <TableCell key={idx} align="center" sx={{ borderRight: '1px solid', borderColor: 'divider', px: 1, py: 1, bgcolor: day.status === 'weekend' ? 'grey.50' : 'inherit' }}>
                                        <StatusIcon status={day.status} />
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

MonthlyAttendanceTable.propTypes = {
    rows: PropTypes.array,
    daysInMonth: PropTypes.number
};

export default MonthlyAttendanceTable;
