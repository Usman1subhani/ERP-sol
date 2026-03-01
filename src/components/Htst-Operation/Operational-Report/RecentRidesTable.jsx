import React from 'react';
import {
    Box,
    Paper,
    Typography,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Avatar,
    Chip
} from '@mui/material';

const HeaderCell = ({ children, align = 'left', sx = {} }) => (
    <TableCell align={align} sx={{
        fontWeight: 600,
        color: 'text.secondary',
        fontSize: '0.7rem',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        py: 1.5,
        ...sx
    }}>
        {children}
    </TableCell>
);

const RecentRidesTable = ({ data }) => {
    return (
        <Paper sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', overflow: 'hidden', bgcolor: 'white' }}>
            <Box sx={{ p: 2.5, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h5" sx={{ fontWeight: 800 }}>Detailed Operational Logs</Typography>
                <Typography variant="caption" color="textSecondary">Most recent rides completed</Typography>
            </Box>

            <TableContainer>
                <Table>
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <HeaderCell sx={{ pl: 3 }}>RIDE ID</HeaderCell>
                            <HeaderCell>DRIVER</HeaderCell>
                            <HeaderCell>VEHICLE</HeaderCell>
                            <HeaderCell>STOP TIME</HeaderCell>
                            <HeaderCell>UNLOADED</HeaderCell>
                            {/* <HeaderCell align="right" sx={{ pr: 3 }}>ACTIONS</HeaderCell> */}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.slice(0, 5).map((row) => (
                            <TableRow key={row.id} hover sx={{ '& td': { borderBottom: '1px solid #f9fafb', py: 2 } }}>
                                <TableCell sx={{ pl: 3 }}>
                                    <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main' }}>{row.id}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Stack direction="row" spacing={1.5} alignItems="center">
                                        <Avatar src={row.driverImg} sx={{ width: 32, height: 32 }} />
                                        <Box>
                                            <Typography variant="caption" sx={{ fontWeight: 700, display: 'block' }}>{row.driver}</Typography>
                                            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>ID: {row.driverId}</Typography>
                                        </Box>
                                    </Stack>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="caption" sx={{ fontWeight: 600 }}>{row.vehicle}</Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem', display: 'block' }}>{row.vehicleModel}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="caption" sx={{ fontWeight: 600 }}>{row.actStart}</Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem', display: 'block' }}>{row.actEnd}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label={row.status}
                                        size="small"
                                        sx={{
                                            bgcolor: '#ecfdf5',
                                            color: '#059669',
                                            fontWeight: 800,
                                            fontSize: '0.65rem',
                                            borderRadius: 4,
                                            '& .MuiChip-label': { px: 1.5 }
                                        }}
                                    />
                                </TableCell>
                                {/* <TableCell align="right" sx={{ pr: 3 }}>
                                    <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer' }}>
                                        View
                                    </Typography>
                                </TableCell> */}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* <Box sx={{ p: 2, bgcolor: '#f8fafc', textAlign: 'center' }}>
                <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 800, cursor: 'pointer' }}>
                    Showing 1 to 5 of 97 records
                </Typography>
            </Box> */}
        </Paper>
    );
};

export default RecentRidesTable;
