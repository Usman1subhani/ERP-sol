
import React, { useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TablePagination,
    Box,
    Typography,
    Avatar,
    Chip,
    IconButton,
    Stack
} from '@mui/material';
import { Calendar, CheckCircle, XCircle } from 'lucide-react';

const OvertimeTable = ({ data, onApprove, onDeny }) => {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const paginatedData = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    const HeaderCell = ({ children, align = 'left' }) => (
        <TableCell align={align} sx={{
            fontWeight: 600,
            color: 'text.secondary',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
        }}>
            {children}
        </TableCell>
    );

    const getStatusStyle = (status) => {
        switch (status) {
            case 'approved': return { bgcolor: '#ecfdf5', color: '#059669', label: 'Approved' };
            case 'pending': return { bgcolor: '#fffbeb', color: '#d97706', label: 'Pending' };
            case 'denied': return { bgcolor: '#fef2f2', color: '#ef4444', label: 'Denied' }; // "Rejected" in design usually
            default: return { bgcolor: '#f3f4f6', color: '#374151', label: status };
        }
    };

    return (
        <>
            <TableContainer>
                <Table sx={{ minWidth: 900 }}>
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <HeaderCell>DATE</HeaderCell>
                            <HeaderCell>DURATION</HeaderCell>
                            <HeaderCell>REASON</HeaderCell>
                            <HeaderCell>SUPERVISOR</HeaderCell>
                            <HeaderCell>STATUS</HeaderCell>
                            <HeaderCell align="right">ACTIONS</HeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => {
                            const statusStyle = getStatusStyle(row.status);
                            const dateObj = new Date(row.date);
                            const day = dateObj.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
                            const weekday = dateObj.toLocaleDateString('en-US', { weekday: 'long' });

                            return (
                                <TableRow key={row.id} hover sx={{ '& td': { borderBottom: '1px solid #f9fafb', py: 2 } }}>
                                    {/* Date */}
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Box sx={{
                                                width: 40,
                                                height: 40,
                                                borderRadius: 2,
                                                bgcolor: 'primary.50',
                                                color: 'primary.main',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}>
                                                <Calendar size={20} />
                                            </Box>
                                            <Box>
                                                <Typography variant="body2" fontWeight={600} color="text.primary">
                                                    {day}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {weekday}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </TableCell>

                                    {/* Duration */}
                                    <TableCell>
                                        <Typography variant="body2" fontWeight={600}>
                                            {row.duration}h 00m
                                        </Typography>
                                    </TableCell>

                                    {/* Reason */}
                                    <TableCell>
                                        <Typography variant="body2" color="text.primary">
                                            {row.reason}
                                        </Typography>
                                    </TableCell>

                                    {/* Supervisor */}
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                            <Avatar
                                                src={row.supervisor?.img}
                                                alt={row.supervisor?.name}
                                                sx={{ width: 32, height: 32 }}
                                            />
                                            <Typography variant="body2" fontWeight={500} >
                                                {row.supervisor?.name || 'Unknown'}
                                                <br />
                                                {row.supervisor?.role || 'Unknown'}
                                            </Typography>
                                        </Box>
                                    </TableCell>

                                    {/* Status */}
                                    <TableCell>
                                        <Chip
                                            label={statusStyle.label}
                                            icon={<Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'currentColor', ml: 1 }} />}
                                            size="small"
                                            sx={{
                                                bgcolor: statusStyle.bgcolor,
                                                color: statusStyle.color,
                                                fontWeight: 600,
                                                borderRadius: 4,
                                                border: 'none',
                                                '& .MuiChip-label': { px: 1.5 },
                                                minWidth: 90,
                                                justifyContent: 'flex-start'
                                            }}
                                        />
                                    </TableCell>

                                    {/* Actions */}
                                    {/* Actions */}
                                    <TableCell align="right">
                                        <Stack direction="row" spacing={1} justifyContent="flex-end">
                                            <IconButton
                                                onClick={() => onApprove(row.id)}
                                                sx={{
                                                    color: row.status === 'approved' ? 'text.disabled' : 'success.main',
                                                    bgcolor: row.status === 'approved' ? 'transparent' : 'success.50',
                                                    '&:hover': { bgcolor: row.status === 'approved' ? 'action.hover' : 'success.100' }
                                                }}
                                                size="small"
                                                title={row.status === 'approved' ? "Already Approved" : "Approve"}
                                                disabled={row.status === 'approved'} // Disable if already approved? Or allow toggle? User said "change that button i want that older button again" -> LeaveTable allows toggle. LeaveTable: isApproved ? 'Cancel' : 'Approve'.
                                            >
                                                {/* Logic from LeaveTable: isApproved ? 'decline' : 'approve'. 
                                                    Here onApprove sets status 'approved'. onDeny sets 'denied'.
                                                    If approved, user likely wants to 'Cancel Approval' (Deny).
                                                    If denied, user might want to 'Approve'.
                                                    If pending, both options.
                                                 */}
                                                <CheckCircle size={18} />
                                            </IconButton>

                                            <IconButton
                                                onClick={() => onDeny(row.id)} // Sets to denied
                                                sx={{
                                                    color: row.status === 'denied' ? 'text.disabled' : 'error.main',
                                                    bgcolor: row.status === 'denied' ? 'transparent' : 'error.50',
                                                    '&:hover': { bgcolor: row.status === 'denied' ? 'action.hover' : 'error.100' }
                                                }}
                                                size="small"
                                                title={row.status === 'denied' ? "Already Denied" : "Deny"}
                                                disabled={row.status === 'denied'}
                                            >
                                                <XCircle size={18} />
                                            </IconButton>
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Pagination */}
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 2,
                borderTop: '1px solid',
                borderColor: 'divider'
            }}>
                <Typography variant="body2" color="text.secondary">
                    Showing {data.length > 0 ? page * rowsPerPage + 1 : 0}-{Math.min((page + 1) * rowsPerPage, data.length)} of {data.length} requests
                </Typography>
                <TablePagination
                    component="div"
                    count={data.length}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    rowsPerPageOptions={[5, 10, 25]}
                    sx={{
                        '& .MuiTablePagination-selectLabel': { display: 'none' }, // Clean look
                        '& .MuiTablePagination-input': { mr: 2, ml: 0 },
                        borderBottom: 'none'
                    }}
                />
            </Box>
        </>
    );
};

export default OvertimeTable;
