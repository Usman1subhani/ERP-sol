import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Chip,
    Avatar,
    Stack,
    TablePagination,
    IconButton
} from '@mui/material';
import DirectionsBusOutlinedIcon from '@mui/icons-material/DirectionsBusOutlined';
import SyncIcon from '@mui/icons-material/Sync';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import ListAltIcon from '@mui/icons-material/ListAlt';

const RouteTable = ({ data, onSelectRoute, selectedRouteId }) => {
    const theme = useTheme();
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const paginatedData = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    const HeaderCell = ({ children, align = 'left', sx = {} }) => (
        <TableCell align={align} sx={{
            fontWeight: 700,
            color: 'text.secondary',
            fontSize: '0.65rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            ...sx
        }}>
            {children}
        </TableCell>
    );

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Active': return { bgcolor: '#f0fdf4', color: '#15803d', label: 'Active' };
            case 'Pending': return { bgcolor: '#fffbeb', color: '#b45309', label: 'Pending' };
            case 'Inactive': return { bgcolor: '#f1f5f9', color: '#475569', label: 'Inactive' };
            case 'Delayed': return { bgcolor: '#fef2f2', color: '#b91c1c', label: 'Delayed' };
            default: return { bgcolor: '#f1f5f9', color: '#475569', label: status };
        }
    };

    return (
        <Box sx={{ bgcolor: 'white', borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
            {/* <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid', borderColor: 'divider' }}> */}
            {/* <Stack direction="row" spacing={1} alignItems="center">
                    <ListAltIcon color="primary" sx={{ fontSize: '1.25rem' }} />
                    <Typography variant="subtitle1" sx={{ fontWeight: 800 }}>All Routes</Typography>
                    <Chip label={data.length} size="small" sx={{ height: 20, bgcolor: '#f1f5f9', fontWeight: 800, color: 'text.secondary' }} />
                </Stack> */}
            {/* <Stack direction="row" spacing={1}>
                    <IconButton size="small"><SyncIcon sx={{ fontSize: '1rem' }} /></IconButton>
                    <IconButton size="small"><FileDownloadOutlinedIcon sx={{ fontSize: '1rem' }} /></IconButton>
                </Stack> */}
            {/* </Box> */}
            <TableContainer>
                <Table size="small">
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <HeaderCell sx={{ pl: 3 }}>ROUTE ID & NAME</HeaderCell>
                            <HeaderCell>STATUS</HeaderCell>
                            <HeaderCell>DRIVER / PA</HeaderCell>
                            <HeaderCell>VEHICLE</HeaderCell>
                            <HeaderCell>SCHEDULE</HeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => {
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
                                            borderLeft: '4px solid',
                                            borderLeftColor: 'primary.main'
                                        }
                                    }}
                                >
                                    <TableCell sx={{ pl: 3 }}>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{row.id}</Typography>
                                        <Typography variant="caption" color="textSecondary">{row.name}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={statusStyle.label}
                                            size="small"
                                            sx={{
                                                bgcolor: statusStyle.bgcolor,
                                                color: statusStyle.color,
                                                fontWeight: 800,
                                                borderRadius: 1.5,
                                                fontSize: '0.65rem',
                                                height: 20
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={1.5} alignItems="center">
                                            {row.driverImg ? (
                                                <Avatar src={row.driverImg} sx={{ width: 32, height: 32 }} />
                                            ) : (
                                                <Avatar sx={{ width: 32, height: 32, bgcolor: '#f1f5f9' }}>
                                                    <Typography sx={{ color: 'text.disabled', fontSize: '1rem' }}>+</Typography>
                                                </Avatar>
                                            )}
                                            <Box>
                                                <Typography variant="body2" sx={{ fontWeight: 700, color: row.driver === 'Unassigned' ? 'text.disabled' : 'text.primary', fontStyle: row.driver === 'Unassigned' ? 'italic' : 'normal' }}>
                                                    {row.driver}
                                                </Typography>
                                                <Typography variant="caption" color="textSecondary" sx={{ fontSize: '0.65rem' }}>Driver</Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <DirectionsBusOutlinedIcon sx={{ fontSize: '1rem', color: 'text.disabled' }} />
                                            <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.secondary' }}>{row.vehicle}</Typography>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.75rem' }}>{row.schedule}</Typography>
                                        <Typography variant="caption" color="textSecondary" sx={{ fontSize: '0.65rem' }}>Est. {row.estTime}</Typography>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid', borderColor: 'divider' }}>
                <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>
                    Showing {data.length > 0 ? page * rowsPerPage + 1 : 0}-{Math.min((page + 1) * rowsPerPage, data.length)} of {data.length} routes
                </Typography>
                <TablePagination
                    component="div"
                    count={data.length}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    rowsPerPageOptions={[5, 10, 25]}
                    sx={{
                        '& .MuiTablePagination-selectLabel': { display: 'none' },
                        '& .MuiTablePagination-input': { borderBottom: 'none' },
                        borderBottom: 'none'
                    }}
                />
            </Box>
        </Box>
    );
};

RouteTable.propTypes = {
    data: PropTypes.array,
    onSelectRoute: PropTypes.func,
    selectedRouteId: PropTypes.string
};

export default RouteTable;
