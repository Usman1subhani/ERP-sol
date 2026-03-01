import PropTypes from 'prop-types';
import { useState } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { Stack } from '@mui/material';

const RouteLogTable = ({ data, onSelectLog, selectedLogId }) => {
    const theme = useTheme();

    // Pagination state
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    // Derived data for pagination
    const paginatedData = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    // Helper components/functions
    const HeaderCell = ({ children, align = 'left', sx = {} }) => (
        <TableCell align={align} sx={{
            fontWeight: 600,
            color: 'text.secondary',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            ...sx
        }}>
            {children}
        </TableCell>
    );

    const getStatusStyle = (status) => {
        switch (status) {
            case 'On Time': return { bgcolor: '#ecfdf5', color: '#059669', label: 'On Time' };
            case 'Delayed': return { bgcolor: '#fff7ed', color: '#ea580c', label: 'Delayed' };
            case 'Completed': return { bgcolor: '#eff6ff', color: '#2563eb', label: 'Completed' };
            default: return { bgcolor: '#f3f4f6', color: '#374151', label: status };
        }
    };

    return (
        <Box sx={{ bgcolor: 'white', borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
            <TableContainer>
                <Table size="small">
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <HeaderCell sx={{ pl: 3 }}>ROUTE ID</HeaderCell>
                            <HeaderCell>DRIVER</HeaderCell>
                            <HeaderCell>VEHICLE</HeaderCell>
                            <HeaderCell>SCHED START</HeaderCell>
                            <HeaderCell>SCHED END</HeaderCell>
                            <HeaderCell>ACT START</HeaderCell>
                            <HeaderCell>ACT END</HeaderCell>
                            <HeaderCell>DELAY REASON</HeaderCell>
                            <HeaderCell align="right" sx={{ pr: 3 }}>STATUS</HeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => {
                            const statusStyle = getStatusStyle(row.status);
                            const isSelected = selectedLogId === row.id;

                            return (
                                <TableRow
                                    key={row.id}
                                    hover
                                    onClick={() => onSelectLog(row)}
                                    selected={isSelected}
                                    sx={{
                                        cursor: 'pointer',
                                        '& td': { borderBottom: '1px solid #f9fafb', py: 1.5 },
                                        '&.Mui-selected': {
                                            backgroundColor: theme.palette.primary.light + '20 !important',
                                        }
                                    }}
                                >
                                    <TableCell sx={{ pl: 3, fontWeight: 700, fontSize: '0.75rem' }}>{row.id}</TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <Avatar src={row.driverImg} sx={{ width: 24, height: 24 }} />
                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.driver}</Typography>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <Avatar src={row.vehicleImg} variant="rounded" sx={{ width: 24, height: 24 }} />
                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.vehicle}</Typography>
                                        </Stack>
                                    </TableCell>
                                    <TableCell sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>{row.schedStart}</TableCell>
                                    <TableCell sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>{row.schedEnd}</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: '0.75rem' }}>{row.actStart}</TableCell>
                                    <TableCell sx={{ fontWeight: 700, fontSize: '0.75rem' }}>{row.actEnd}</TableCell>
                                    <TableCell sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>{row.delayReason}</TableCell>
                                    <TableCell align="right" sx={{ pr: 3 }}>
                                        <Chip
                                            label={statusStyle.label}
                                            size="small"
                                            sx={{
                                                bgcolor: statusStyle.bgcolor,
                                                color: statusStyle.color,
                                                fontWeight: 600,
                                                borderRadius: 4,
                                                border: 'none',
                                                fontSize: '0.65rem',
                                                '& .MuiChip-label': { px: 1.5 },
                                                height: 20
                                            }}
                                        />
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 2,
                borderTop: '1px solid',
                borderColor: 'divider'
            }}>
                <Typography variant="body2" color="text.secondary">
                    Showing {data.length > 0 ? page * rowsPerPage + 1 : 0}-{Math.min((page + 1) * rowsPerPage, data.length)} of {data.length} results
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
                        '& .MuiTablePagination-input': { mr: 2, ml: 0 },
                        borderBottom: 'none'
                    }}
                />
            </Box>
        </Box>
    );
};

RouteLogTable.propTypes = {
    data: PropTypes.array,
    onSelectLog: PropTypes.func,
    selectedLogId: PropTypes.string
};

export default RouteLogTable;
