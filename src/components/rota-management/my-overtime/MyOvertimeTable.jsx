import React from 'react';
import {
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Box,
    Button
} from '@mui/material';
import { Clock, Download } from 'lucide-react';
import { format } from 'date-fns';

const MyOvertimeTable = ({ requests }) => {

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'approved': return { color: 'success', bgcolor: '#ecfdf5', text: '#059669' };
            case 'pending': return { color: 'warning', bgcolor: '#fffbeb', text: '#d97706' };
            case 'rejected': return { color: 'error', bgcolor: '#fef2f2', text: '#ef4444' }; // design "rejected"
            case 'denied': return { color: 'error', bgcolor: '#fef2f2', text: '#ef4444' };
            default: return { color: 'default', bgcolor: '#f3f4f6', text: '#374151' };
        }
    };

    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 4,
                height: '100%',
                boxShadow: '0px 4px 20px rgba(0,0,0,0.05)'
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight={700}>
                    Recent History
                </Typography>
                <Button
                    variant="outlined"
                    startIcon={<Download size={16} />}
                    sx={{
                        borderRadius: 2,
                        textTransform: 'none',
                        color: 'text.secondary',
                        borderColor: 'divider',
                        '&:hover': { borderColor: 'text.primary', color: 'text.primary' }
                    }}
                >
                    Export
                </Button>
            </Box>

            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem', textAlign: 'center' }}>TYPE</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem', textAlign: 'center' }}>DATE</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>DURATION</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>STATUS</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {requests.map((row) => {
                            const statusStyle = getStatusColor(row.status);
                            const displayDate = row.date ? format(new Date(row.date), 'MMM dd, yyyy') : 'N/A';

                            return (
                                <TableRow key={row.id} hover sx={{ '& td': { borderBottom: '1px solid #f9fafb', py: 2 } }}>
                                    <TableCell sx={{ pl: 0 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Box sx={{
                                                width: 36,
                                                height: 36,
                                                borderRadius: '50%',
                                                bgcolor: 'primary.50',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: 'primary.main'
                                            }}>
                                                <Clock size={18} />
                                            </Box>
                                            <Typography variant="body2" fontWeight={600}>
                                                Overtime
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" fontWeight={500}>
                                            {displayDate}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" color="text.secondary">
                                            {row.duration} hours
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={row.status}
                                            size="small"
                                            sx={{
                                                bgcolor: statusStyle.bgcolor,
                                                color: statusStyle.text,
                                                fontWeight: 600,
                                                border: 'none',
                                                borderRadius: 2,
                                                '& .MuiChip-label': { px: 1.5 },
                                                minWidth: 80,
                                                textTransform: 'capitalize'
                                            }}
                                            icon={<Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'currentColor', ml: 1 }} />}
                                        />
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default MyOvertimeTable;
