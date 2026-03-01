import React from 'react';
import { Box, Paper, Typography, Stack, LinearProgress, Chip, Divider } from '@mui/material';

const FinancialSnapshot = ({ data }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'Paid': return { bgcolor: '#ecfdf5', color: '#059669' };
            case 'Pending': return { bgcolor: '#fffbeb', color: '#f59e0b' };
            case 'Draft': return { bgcolor: '#f3f4f6', color: '#64748b' };
            default: return { bgcolor: '#f3f4f6', color: '#64748b' };
        }
    };

    return (
        <Paper sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', bgcolor: 'white', p: 2.5 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 2 }}>Financial Snapshot</Typography>

            <Box sx={{ mb: 3 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="baseline" sx={{ mb: 1 }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>Revenue (MTD)</Typography>
                    <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: '0.7rem' }}>Goal: {data.goal}</Typography>
                </Stack>
                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>{data.revenue}</Typography>
                <LinearProgress
                    variant="determinate"
                    value={data.progress}
                    sx={{
                        height: 6,
                        borderRadius: 3,
                        bgcolor: '#f1f5f9',
                        '& .MuiLinearProgress-bar': { bgcolor: '#3b82f6', borderRadius: 3 }
                    }}
                />
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, display: 'block', mb: 1.5, textTransform: 'uppercase', fontSize: '0.65rem' }}>
                    RECENT INVOICES
                </Typography>
                <Stack spacing={1.5}>
                    {data.recentInvoices.map((invoice, index) => {
                        const statusStyle = getStatusColor(invoice.status);
                        return (
                            <Stack key={index} direction="row" justifyContent="space-between" alignItems="center">
                                <Box>
                                    <Typography variant="caption" sx={{ fontWeight: 700, display: 'block' }}>{invoice.id}</Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>{invoice.client}</Typography>
                                </Box>
                                <Chip
                                    label={invoice.status}
                                    size="small"
                                    sx={{
                                        bgcolor: statusStyle.bgcolor,
                                        color: statusStyle.color,
                                        fontWeight: 700,
                                        fontSize: '0.65rem',
                                        height: 22,
                                        '& .MuiChip-label': { px: 1.5 }
                                    }}
                                />
                            </Stack>
                        );
                    })}
                </Stack>
            </Box>

            {/* <Box sx={{ mt: 2, textAlign: 'center' }}>
                <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 800, cursor: 'pointer' }}>
                    View All Invoices
                </Typography>
            </Box> */}
        </Paper>
    );
};

export default FinancialSnapshot;
