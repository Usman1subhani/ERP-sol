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
    Button
} from '@mui/material';

const ProjectSummary = () => {
    const data = [
        { project: 'Alpha Redesign', hrs: '3,200', cost: '$124,500' },
        { project: 'Beta Launch', hrs: '2,150', cost: '$85,200' },
        { project: 'Internal Ops', hrs: '1,100', cost: '$42,300' },
        { project: 'Website Maint.', hrs: '450', cost: '$18,100' }
    ];

    return (
        <Paper sx={{ p: 3, borderRadius: 3, height: '100%', border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 800 }}>Project Summary</Typography>
                {/* <Button variant="text" size="small" sx={{ fontWeight: 700, textTransform: 'none' }}>VIEW ALL</Button> */}
            </Stack>

            <TableContainer>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', border: 'none' }}>PROJECT</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', border: 'none' }}>HRS</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', border: 'none' }} align="right">COST</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.map((row, index) => (
                            <TableRow key={index}>
                                <TableCell sx={{ py: 2, border: 'none' }}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{row.project}</Typography>
                                </TableCell>
                                <TableCell sx={{ border: 'none' }}>
                                    <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 500 }}>{row.hrs}</Typography>
                                </TableCell>
                                <TableCell align="right" sx={{ border: 'none' }}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{row.cost}</Typography>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default ProjectSummary;
