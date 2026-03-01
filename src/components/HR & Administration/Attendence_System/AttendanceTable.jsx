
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
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';

// icons
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';

// project imports
// import { getAttendanceRecords } from './data';

const HeaderCell = ({ children, align = 'left' }) => (
    <TableCell align={align} sx={{
        fontWeight: 600,
        color: 'text.secondary',
        fontSize: '0.75rem',
        letterSpacing: '0.5px',
        textTransform: 'uppercase',
        py: 2
    }}>
        {children}
    </TableCell>
);

const AttendanceTable = ({ rows = [] }) => {
    const theme = useTheme();
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    // Load data from props
    // const rows = getAttendanceRecords();

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'On Time': return 'success';
            case 'Late Arrival': return 'warning';
            case 'Early Departure': return 'info'; // Or warning
            case 'Absent': return 'error';
            default: return 'default';
        }
    };

    return (
        <Box sx={{ width: '100%' }}>
            <TableContainer>
                <Table>
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <HeaderCell>Employee</HeaderCell>
                            <HeaderCell>Date</HeaderCell>
                            <HeaderCell>Clock In</HeaderCell>
                            <HeaderCell>Clock Out</HeaderCell>
                            <HeaderCell>Total Hours</HeaderCell>
                            <HeaderCell>Status</HeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows
                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            .map((row) => (
                                <TableRow key={row.id} hover>
                                    <TableCell>
                                        <Stack direction="row" spacing={2} alignItems="center">
                                            <Avatar src={row.employee.img} alt={row.employee.name} />
                                            <Box>
                                                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                                                    {row.employee.name}
                                                </Typography>
                                                <Typography variant="caption" color="textSecondary">
                                                    {row.employee.role}
                                                </Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2">{row.date}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                            {row.clockIn}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                            {row.clockOut}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        {/* Progress bar visual could be added here later */}
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                            {row.totalHours}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={row.status}
                                            size="small"
                                            color={getStatusColor(row.status)}
                                            variant="light" // Assuming theme supports 'light' or use sx
                                            sx={{
                                                bgcolor: `${getStatusColor(row.status) === 'default' ? 'grey.200' : `${getStatusColor(row.status)}.light`}`,
                                                color: `${getStatusColor(row.status) === 'default' ? 'text.primary' : `${getStatusColor(row.status)}.dark`}`,
                                                fontWeight: 500
                                            }}
                                        />
                                    </TableCell>
                                </TableRow>
                            ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={rows.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
            />
        </Box>
    );
};

AttendanceTable.propTypes = {
    rows: PropTypes.array
};

export default AttendanceTable;
