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
    Chip,
    Button
} from '@mui/material';
import AcUnitIcon from '@mui/icons-material/AcUnit';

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

const getStatusStyle = (status) => {
    switch (status) {
        case 'On Time': return { color: '#059669', bgcolor: '#ecfdf5', label: 'On Time' };
        case 'Delayed': return { color: '#f59e0b', bgcolor: '#fffbeb', label: 'Delayed' };
        case 'Unloading': return { color: '#3b82f6', bgcolor: '#eff6ff', label: 'Unloading' };
        default: return { color: '#4b5563', bgcolor: '#f3f4f6', label: status };
    }
};

const ActiveRoutesOverview = ({ routes }) => {
    return (
        <Paper sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', overflow: 'hidden', bgcolor: 'white' }}>
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>Active Routes Overview</Typography>
                </Box>
                <Button
                    variant="contained"
                    size="small"
                    sx={{
                        bgcolor: 'primary.main',
                        textTransform: 'none',
                        fontWeight: 700,
                        fontSize: '0.75rem',
                        borderRadius: 2,
                        px: 2
                    }}
                >
                    + Assign Driver
                </Button>
            </Box>

            <TableContainer>
                <Table>
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <HeaderCell sx={{ pl: 3 }}>ROUTE ID</HeaderCell>
                            <HeaderCell>DRIVER</HeaderCell>
                            <HeaderCell>LOCATION</HeaderCell>
                            <HeaderCell>TEMP (°F)</HeaderCell>
                            <HeaderCell>ETA</HeaderCell>
                            <HeaderCell>STATUS</HeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {routes.map((row) => {
                            const statusStyle = getStatusStyle(row.status);
                            return (
                                <TableRow key={row.id} hover sx={{ '& td': { borderBottom: '1px solid #f9fafb', py: 2 } }}>
                                    <TableCell sx={{ pl: 3 }}>
                                        <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main' }}>{row.id}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={1.5} alignItems="center">
                                            <Avatar src={row.driverImg} sx={{ width: 32, height: 32 }} />
                                            <Typography variant="caption" sx={{ fontWeight: 700 }}>{row.driver}</Typography>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="caption" sx={{ fontWeight: 600 }}>{row.location}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={0.5} alignItems="center">
                                            <AcUnitIcon sx={{ fontSize: '0.9rem', color: 'primary.main' }} />
                                            <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main' }}>
                                                {row.temp}
                                            </Typography>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="caption" sx={{ fontWeight: 600 }}>{row.eta}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={statusStyle.label}
                                            size="small"
                                            sx={{
                                                bgcolor: statusStyle.bgcolor,
                                                color: statusStyle.color,
                                                fontWeight: 800,
                                                fontSize: '0.65rem',
                                                borderRadius: 4,
                                                '& .MuiChip-label': { px: 1.5 },
                                                minWidth: 80
                                            }}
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

export default ActiveRoutesOverview;
