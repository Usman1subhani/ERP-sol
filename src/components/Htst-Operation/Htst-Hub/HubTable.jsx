import React, { useState } from 'react';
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
    Chip,
    Avatar,
    Button,
    IconButton,
    TablePagination,
    useTheme
} from '@mui/material';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import NightlightRoundIcon from '@mui/icons-material/NightlightRound';
import RefreshIcon from '@mui/icons-material/Refresh';
import FilterListIcon from '@mui/icons-material/FilterList';
import AccessTimeIcon from '@mui/icons-material/AccessTime';

const getStatusStyle = (status) => {
    switch (status) {
        case 'In Transit': return { color: '#059669', bgcolor: '#ecfdf5', label: 'In Transit' };
        case 'Delayed': return { color: '#dc2626', bgcolor: '#fef2f2', label: 'Delayed' };
        case 'Completed': return { color: '#4b5563', bgcolor: '#f3f4f6', label: 'Completed' };
        case 'Unassigned': return { color: '#d97706', bgcolor: '#fffbeb', label: 'Unassigned' };
        default: return { color: '#4b5563', bgcolor: '#f3f4f6', label: status };
    }
};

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

const HubTable = ({ data, onSelectRoute, selectedRouteId }) => {
    const theme = useTheme();
    const [timeTab, setTimeTab] = useState('am');

    // Pagination state
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const activeData = data[timeTab] || [];

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const handleTabChange = (tab) => {
        setTimeTab(tab);
        setPage(0);
    };

    const paginatedData = activeData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <Paper sx={{ borderRadius: 4, border: '1px solid', borderColor: 'divider', overflow: 'hidden', bgcolor: 'white' }}>
            {/* Table Header / Toolbar */}
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={1} sx={{ bgcolor: '#f8fafc', p: 0.5, borderRadius: 2.5 }}>
                        <Button
                            startIcon={<WbSunnyIcon sx={{ fontSize: '1rem !important' }} />}
                            size="small"
                            onClick={() => handleTabChange('am')}
                            sx={{
                                textTransform: 'none',
                                fontWeight: 700,
                                borderRadius: 2,
                                px: 2,
                                bgcolor: timeTab === 'am' ? 'white' : 'transparent',
                                color: timeTab === 'am' ? 'primary.main' : 'text.secondary',
                                boxShadow: timeTab === 'am' ? 1 : 0,
                                '&:hover': { bgcolor: timeTab === 'am' ? 'white' : 'action.hover' }
                            }}
                        >
                            AM Runs (Morning)
                        </Button>
                        <Button
                            startIcon={<NightlightRoundIcon sx={{ fontSize: '1rem !important' }} />}
                            size="small"
                            onClick={() => handleTabChange('pm')}
                            sx={{
                                textTransform: 'none',
                                fontWeight: 700,
                                borderRadius: 2,
                                px: 2,
                                bgcolor: timeTab === 'pm' ? 'white' : 'transparent',
                                color: timeTab === 'pm' ? 'primary.main' : 'text.secondary',
                                boxShadow: timeTab === 'pm' ? 1 : 0,
                                '&:hover': { bgcolor: timeTab === 'pm' ? 'white' : 'action.hover' }
                            }}
                        >
                            PM Runs (Afternoon)
                        </Button>
                    </Stack>

                    <Stack direction="row" spacing={1}>
                        <IconButton size="small" sx={{ bgcolor: '#f8fafc', borderRadius: 1.5 }}>
                            <FilterListIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" sx={{ bgcolor: '#f8fafc', borderRadius: 1.5 }}>
                            <RefreshIcon fontSize="small" />
                        </IconButton>
                    </Stack>
                </Stack>
            </Box>

            <TableContainer>
                <Table sx={{ minWidth: 650 }}>
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <HeaderCell sx={{ pl: 3 }}>ROUTE ID</HeaderCell>
                            <HeaderCell>STATUS</HeaderCell>
                            <HeaderCell>DRIVER & VEHICLE</HeaderCell>
                            <HeaderCell>SCHOOL DESTINATION</HeaderCell>
                            <HeaderCell>ETA</HeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row, index) => {
                            const statusStyle = getStatusStyle(row.status);
                            const isSelected = selectedRouteId === row.id;

                            return (
                                <TableRow
                                    key={row.id}
                                    hover
                                    onClick={() => onSelectRoute(row)}
                                    selected={isSelected}
                                    sx={{
                                        cursor: 'pointer',
                                        '& td': { borderBottom: '1px solid #f9fafb', py: 2 },
                                        '&.Mui-selected': {
                                            backgroundColor: theme.palette.primary.light + '20 !important',
                                        },
                                        '&:hover': { bgcolor: '#f8fafc' }
                                    }}
                                >
                                    <TableCell sx={{ pl: 3 }}>
                                        <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main' }}>{row.id}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={statusStyle.label}
                                            icon={<Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'currentColor', ml: 1 }} />}
                                            size="small"
                                            sx={{
                                                bgcolor: statusStyle.bgcolor,
                                                color: statusStyle.color,
                                                fontWeight: 800,
                                                fontSize: '0.65rem',
                                                borderRadius: 4,
                                                height: 24,
                                                '& .MuiChip-label': { px: 1.5 },
                                                justifyContent: 'flex-start',
                                                minWidth: 100
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            {row.driver === 'Unassigned' ? (
                                                <Button
                                                    variant="contained"
                                                    size="small"
                                                    sx={{
                                                        textTransform: 'none',
                                                        fontWeight: 700,
                                                        fontSize: '0.6rem',
                                                        bgcolor: '#ef4444',
                                                        px: 1,
                                                        minWidth: 'auto',
                                                        height: 28,
                                                        borderRadius: 1.5,
                                                        boxShadow: 'none',
                                                        '&:hover': { bgcolor: '#dc2626', boxShadow: 'none' }
                                                    }}
                                                >
                                                    ASSIGN DRIVER
                                                </Button>
                                            ) : (
                                                <>
                                                    <Avatar src={row.driverImg} sx={{ width: 28, height: 28 }} />
                                                    <Box>
                                                        <Typography variant="caption" sx={{ fontWeight: 700, display: 'block' }}>{row.driver}</Typography>
                                                        <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.6rem' }}>{row.vehicle}</Typography>
                                                    </Box>
                                                </>
                                            )}
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="caption" sx={{ fontWeight: 600 }}>{row.destination}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={0.5} alignItems="center">
                                            <AccessTimeIcon sx={{ fontSize: '0.9rem', color: row.status === 'Delayed' ? '#dc2626' : 'text.disabled' }} />
                                            <Typography variant="caption" sx={{ fontWeight: 700, color: row.status === 'Delayed' ? '#dc2626' : 'text.primary' }}>
                                                {row.eta}
                                            </Typography>
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Pagination Layer - Matches EmployeeTable */}
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 2,
                borderTop: '1px solid',
                borderColor: 'divider'
            }}>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
                    Showing {activeData.length > 0 ? page * rowsPerPage + 1 : 0}-{Math.min((page + 1) * rowsPerPage, activeData.length)} of {activeData.length} records
                </Typography>
                <TablePagination
                    component="div"
                    count={activeData.length}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    rowsPerPageOptions={[5, 10, 25]}
                    sx={{
                        '& .MuiTablePagination-selectLabel': { display: 'none' },
                        '& .MuiTablePagination-input': { mr: 2, ml: 0 },
                        borderBottom: 'none'
                    }}
                />
            </Box>
        </Paper>
    );
};

export default HubTable;
