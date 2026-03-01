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
import { Stack, IconButton, Paper } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const AssignmentTable = ({ data, onSelectAssignment, selectedAssignmentId }) => {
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
            case 'Completed': return { bgcolor: '#ecfdf5', color: '#059669', label: 'Completed' };
            case 'Cancelled': return { bgcolor: '#fef2f2', color: '#dc2626', label: 'Cancelled' };
            default: return { bgcolor: '#f3f4f6', color: '#374151', label: status };
        }
    };

    return (
        <Box sx={{ bgcolor: 'white', borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
            <TableContainer>
                <Table size="small">
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <HeaderCell sx={{ pl: 3 }}>DATE</HeaderCell>
                            <HeaderCell>ROUTE</HeaderCell>
                            <HeaderCell>DRIVER</HeaderCell>
                            <HeaderCell>VEHICLE</HeaderCell>
                            <HeaderCell>PA</HeaderCell>
                            <HeaderCell>INSTITUTE</HeaderCell>
                            <HeaderCell>STATUS</HeaderCell>
                            <HeaderCell align="right" sx={{ pr: 3 }}>ACTIONS</HeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => {
                            const statusStyle = getStatusStyle(row.status);
                            const isSelected = selectedAssignmentId === row.id;

                            return (
                                <TableRow
                                    key={row.id}
                                    hover
                                    onClick={() => onSelectAssignment(row)}
                                    selected={isSelected}
                                    sx={{
                                        cursor: 'pointer',
                                        '& td': { borderBottom: '1px solid #f9fafb', py: 1.5 },
                                        '&.Mui-selected': {
                                            backgroundColor: theme.palette.primary.light + '20 !important',
                                        }
                                    }}
                                >
                                    <TableCell sx={{ pl: 3 }}>
                                        <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '0.75rem' }}>{row.date}</Typography>
                                        <Typography variant="caption" color="textSecondary" sx={{ fontSize: '0.65rem' }}>{row.time}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: row.routeColor }} />
                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.route}</Typography>
                                        </Stack>
                                    </TableCell>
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
                                    <TableCell>
                                        <Typography variant="body2" color="textSecondary">{row.pa}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" color="textSecondary">{row.institute}</Typography>
                                    </TableCell>
                                    <TableCell>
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
                                                '& .MuiChip-label': { px: 1.5, py: 0 },
                                                height: 20
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell align="right" sx={{ pr: 3 }}>
                                        <IconButton size="small">
                                            <MoreVertIcon sx={{ fontSize: '1rem' }} />
                                        </IconButton>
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

AssignmentTable.propTypes = {
    data: PropTypes.array,
    onSelectAssignment: PropTypes.func,
    selectedAssignmentId: PropTypes.string
};

export default AssignmentTable;
