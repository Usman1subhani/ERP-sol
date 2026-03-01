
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
    Button,
    IconButton
} from '@mui/material';
import { Filter, Download, Plane, Briefcase, AlertCircle, MoreVertical } from 'lucide-react';

const MyLeaveTable = ({ requests }) => {

    const getStatusColor = (status) => {
        switch (status.toLowerCase()) {
            case 'approved': return { color: 'success', bgcolor: '#ecfdf5', text: '#059669' };
            case 'pending': return { color: 'warning', bgcolor: '#fffbeb', text: '#d97706' };
            case 'rejected': return { color: 'error', bgcolor: '#fef2f2', text: '#ef4444' };
            default: return { color: 'default', bgcolor: '#f3f4f6', text: '#374151' };
        }
    };

    const getTypeIcon = (type) => {
        switch (type.toLowerCase()) {
            case 'annual': return <Plane size={18} className="text-blue-500" />;
            case 'sick': return <AlertCircle size={18} className="text-orange-500" />;
            case 'personal':
            case 'casual': return <Briefcase size={18} className="text-purple-500" />;
            default: return <Briefcase size={18} />;
        }
    };

    const getTypeBg = (type) => {
        switch (type.toLowerCase()) {
            case 'annual': return '#eff6ff'; // blue-50
            case 'sick': return '#fff7ed'; // orange-50
            case 'personal':
            case 'casual': return '#f3e8ff'; // purple-50
            default: return '#f3f4f6';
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
                <Box sx={{ display: 'flex', gap: 1 }}>
                    {/* <Button
                        variant="outlined"
                        startIcon={<Filter size={16} />}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            color: 'text.secondary',
                            borderColor: 'divider',
                            '&:hover': { borderColor: 'text.primary', color: 'text.primary' }
                        }}
                    >
                        Filter
                    </Button> */}
                    {/* <Button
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
                    </Button> */}
                </Box>
            </Box>

            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem', textAlign: 'center' }}>TYPE</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem', textAlign: 'center' }}>DATES</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem' }}>DURATION</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, fontSize: '0.75rem', textAlign: 'center' }}>STATUS</TableCell>
                            {/* <TableCell align="right"></TableCell> */}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {requests.map((row) => {
                            const statusStyle = getStatusColor(row.status);
                            return (
                                <TableRow key={row.id} hover sx={{ '& td': { borderBottom: '1px solid #f9fafb', py: 2 } }}>
                                    <TableCell sx={{ pl: 0 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                            <Box sx={{
                                                width: 36,
                                                height: 36,
                                                borderRadius: '50%',
                                                bgcolor: getTypeBg(row.leaveType),
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center'
                                            }}>
                                                {getTypeIcon(row.leaveType)}
                                            </Box>
                                            <Typography variant="body2" fontWeight={600}>
                                                {row.leaveType}
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" fontWeight={500}>
                                            {row.startDate} - {row.endDate}
                                        </Typography>
                                        <Typography variant="caption" color="text.secondary">
                                            2024
                                        </Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" color="text.secondary">
                                            {row.duration}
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
                                                minWidth: 80
                                            }}
                                            icon={<Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'currentColor', ml: 1 }} />}
                                        />
                                    </TableCell>
                                    {/* <TableCell align="right">
                                        <IconButton size="small">
                                            <MoreVertical size={18} className="text-gray-400" />
                                        </IconButton>
                                    </TableCell> */}
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* <Box sx={{ mt: 2, textAlign: 'center' }}>
                <Button sx={{ textTransform: 'none', fontWeight: 600 }}>
                    View All History →
                </Button>
            </Box> */}
        </Paper>
    );
};

export default MyLeaveTable;
