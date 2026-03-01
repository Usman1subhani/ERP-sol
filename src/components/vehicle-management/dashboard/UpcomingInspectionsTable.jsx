import React from 'react';
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Typography,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Button
} from '@mui/material';
import MainCard from 'components/cards/MainCard';
import { UPCOMING_INSPECTIONS_DASHBOARD } from 'data/vehicles';

const UpcomingInspectionsTable = () => {
    const theme = useTheme();

    return (
        <MainCard sx={{ height: '100%', p: 0.5 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3, px: 2, pt: 1 }}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>Upcoming Inspections</Typography>
                <Button size="small" variant="text" sx={{ fontWeight: 700, textTransform: 'none' }}>View All</Button>
            </Stack>

            <TableContainer>
                <Table size="medium">
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid', borderColor: 'divider' }}>VEHICLE</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid', borderColor: 'divider' }}>TYPE</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid', borderColor: 'divider' }}>DUE DATE</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontWeight: 600, borderBottom: '1px solid', borderColor: 'divider' }}>STATUS</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {UPCOMING_INSPECTIONS_DASHBOARD.map((row, index) => (
                            <TableRow key={index} hover>
                                <TableCell sx={{ fontWeight: 700, py: 2 }}>{row.vehicle}</TableCell>
                                <TableCell sx={{ color: 'text.secondary' }}>{row.type}</TableCell>
                                <TableCell sx={{ color: 'text.secondary' }}>{row.dueDate}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={row.status}
                                        size="small"
                                        color={row.color}
                                        variant="soft"
                                        sx={{
                                            fontWeight: 700,
                                            borderRadius: 1.5,
                                            px: 1
                                        }}
                                    />
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </MainCard>
    );
};

export default UpcomingInspectionsTable;
