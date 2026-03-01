import React from 'react';
import { Box, Typography, Paper, Avatar, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Stack, Grid } from '@mui/material';
import { Circle as CircleIcon } from '@mui/icons-material';

// Mock data to match screenshot
// Removed mock data from here

export const TopContributorsTable = ({ data }) => {
    return (
        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' }}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold" sx={{ mb: 2, display: 'block', textTransform: 'uppercase' }}>
                Top Overtime Contributors
            </Typography>
            <TableContainer>
                <Table size="small" sx={{ '& .MuiTableCell-root': { px: 0 } }}>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ color: 'text.secondary', borderBottom: '1px solid #eee', py: 1 }}>Employee</TableCell>
                            <TableCell align="right" sx={{ color: 'text.secondary', borderBottom: '1px solid #eee', py: 1 }}>Hours</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data?.map((row) => (
                            <TableRow key={row.id}>
                                <TableCell sx={{ borderBottom: '1px solid #eee', py: 1.5 }}>
                                    <Stack direction="row" alignItems="center" spacing={2}>
                                        <Avatar alt={row.name} src={row.img} sx={{ width: 32, height: 32 }} />
                                        <Typography variant="body2" fontWeight="medium">{row.name}</Typography>
                                    </Stack>
                                </TableCell>
                                <TableCell align="right" sx={{ borderBottom: '1px solid #eee', py: 1.5, fontWeight: 'bold' }}>
                                    {row.hours}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export const PendingVsApprovedTable = ({ data }) => {
    return (
        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' }}>
            <Typography variant="caption" color="text.secondary" fontWeight="bold" sx={{ mb: 2, display: 'block', textTransform: 'uppercase' }}>
                Pending vs Approved OT
            </Typography>
            <TableContainer>
                <Table size="small" sx={{ '& .MuiTableCell-root': { px: 0 } }}>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ color: 'text.secondary', borderBottom: '1px solid #eee', py: 1 }}>Status</TableCell>
                            <TableCell align="right" sx={{ color: 'text.secondary', borderBottom: '1px solid #eee', py: 1 }}>Count</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data?.map((row) => (
                            <TableRow key={row.status}>
                                <TableCell sx={{ borderBottom: '1px solid #eee', py: 1.5 }}>
                                    <Stack direction="row" alignItems="center" spacing={1.5}>
                                        <CircleIcon sx={{ fontSize: 10, color: row.color }} />
                                        <Typography variant="body2">{row.status}</Typography>
                                    </Stack>
                                </TableCell>
                                <TableCell align="right" sx={{ borderBottom: '1px solid #eee', py: 1.5, fontWeight: 'bold' }}>
                                    {row.count}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

// Default export if needed, but we typically use named exports in the dashboard
const TablesSection = () => {
    return (
        <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
                <TopContributorsTable />
            </Grid>
            <Grid item xs={12} md={6}>
                <PendingVsApprovedTable />
            </Grid>
        </Grid>
    );
};

export default TablesSection;
