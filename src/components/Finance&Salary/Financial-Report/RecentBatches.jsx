import React from 'react';
import {
    Box,
    Typography,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Stack,
    Chip
} from '@mui/material';

const RecentBatches = () => {
    const batches = [
        { id: '#PAY-2023-08', status: 'PAID', total: '$125,400', color: '#10b981', bg: '#ecfdf5' },
        { id: '#PAY-2023-07', status: 'PROCESS', total: '$128,150', color: '#106ceb', bg: '#eff6ff' },
        { id: '#PAY-2023-06', status: 'PAID', total: '$122,900', color: '#10b981', bg: '#ecfdf5' }
    ];

    return (
        <Paper sx={{ p: 3, borderRadius: 3, height: '100%', border: '1px solid', borderColor: 'divider' }}>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 3 }}>Recent Batches</Typography>

            <TableContainer>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.7rem', borderBottom: '1px solid #f1f5f9' }}>BATCH ID</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.7rem', borderBottom: '1px solid #f1f5f9' }}>STATUS</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.7rem', borderBottom: '1px solid #f1f5f9' }} align="right">TOTAL</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {batches.map((batch, index) => (
                            <TableRow key={index}>
                                <TableCell sx={{ py: 2, borderBottom: '1px solid #f8fafc' }}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.75rem' }}>{batch.id}</Typography>
                                </TableCell>
                                <TableCell sx={{ borderBottom: '1px solid #f8fafc' }}>
                                    <Chip
                                        label={batch.status}
                                        size="small"
                                        sx={{
                                            height: 20,
                                            fontSize: '0.65rem',
                                            fontWeight: 900,
                                            bgcolor: batch.bg,
                                            color: batch.color,
                                            borderRadius: 1
                                        }}
                                    />
                                </TableCell>
                                <TableCell align="right" sx={{ borderBottom: '1px solid #f8fafc' }}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 800, fontSize: '0.75rem' }}>{batch.total}</Typography>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default RecentBatches;
