
import React from 'react';
import { TableRow, TableCell, Box, Avatar, Typography, Chip, Button } from '@mui/material';
import { format } from 'date-fns';

const OvertimeTableRow = ({ row, onApprove, onDeny }) => {
    // Helper for status colors
    const getStatusColor = (status) => {
        switch (status) {
            case 'approved': return 'success';
            case 'pending': return 'warning';
            case 'denied': return 'error';
            default: return 'default';
        }
    };

    // Helper for capitalized status
    const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

    return (
        <TableRow hover>
            {/* Date */}
            <TableCell>
                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {format(new Date(row.date), 'MMM dd, yyyy')}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        {format(new Date(row.date), 'EEEE')}
                    </Typography>
                </Box>
            </TableCell>

            {/* Duration */}
            <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {row.duration}h 00m
                </Typography>
            </TableCell>

            {/* Reason */}
            <TableCell>
                <Typography variant="body2">
                    {row.reason}
                </Typography>
            </TableCell>

            {/* Supervisor (Actually Employee Data as per request) */}
            <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar
                        src={row.supervisor?.img}
                        alt={row.supervisor?.name}
                        sx={{ width: 40, height: 40 }}
                    />
                    <Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {row.supervisor?.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {row.supervisor?.role}
                        </Typography>
                    </Box>
                </Box>
            </TableCell>

            {/* Status */}
            <TableCell>
                <Chip
                    label={capitalize(row.status)}
                    color={getStatusColor(row.status)}
                    size="small"
                    variant="outlined" // Using outlined or filled based on preference, filled usually pops more for status
                    sx={{
                        fontWeight: 500,
                        bgcolor: `${getStatusColor(row.status)}.50`,
                        color: `${getStatusColor(row.status)}.main`,
                        border: 'none',
                        '& .MuiChip-label': { px: 2 }
                    }}
                />
            </TableCell>

            {/* Actions */}
            <TableCell>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                        variant="contained"
                        color="success"
                        size="small"
                        onClick={() => onApprove(row.id)}
                        sx={{
                            textTransform: 'none',
                            borderRadius: 4,
                            boxShadow: 'none',
                            fontSize: '0.75rem',
                            minWidth: 'auto',
                            px: 2
                        }}
                    >
                        Approve
                    </Button>
                    <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        onClick={() => onDeny(row.id)}
                        sx={{
                            textTransform: 'none',
                            borderRadius: 4,
                            fontSize: '0.75rem',
                            minWidth: 'auto',
                            px: 2
                        }}
                    >
                        Cancel
                    </Button>
                </Box>
            </TableCell>
        </TableRow>
    );
};

export default OvertimeTableRow;
