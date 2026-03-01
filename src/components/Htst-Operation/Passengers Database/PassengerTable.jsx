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
import { Stack, IconButton, Checkbox } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const PassengerTable = ({ data, onSelectPassenger, selectedPassengerId }) => {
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
            case 'Active': return { bgcolor: '#ecfdf5', color: '#059669', label: 'Active' };
            case 'Pending': return { bgcolor: '#fffbeb', color: '#d97706', label: 'Pending' };
            case 'Inactive': return { bgcolor: '#fef2f2', color: '#dc2626', label: 'Inactive' };
            default: return { bgcolor: '#f3f4f6', color: '#374151', label: status };
        }
    };

    return (
        <Box sx={{ bgcolor: 'white', borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
            <TableContainer>
                <Table size="small">
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            {/* <TableCell padding="checkbox" sx={{ pl: 3 }}>
                                <Checkbox size="small" />
                            </TableCell> */}
                            <HeaderCell>PASSENGER NAME</HeaderCell>
                            <HeaderCell>ID / INSTITUTE</HeaderCell>
                            <HeaderCell>ROUTE ASSIGNMENT</HeaderCell>
                            <HeaderCell>STATUS / NEEDS</HeaderCell>
                            {/* <HeaderCell align="right" sx={{ pr: 3 }}>ACTIONS</HeaderCell> */}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => {
                            const statusStyle = getStatusStyle(row.status);
                            const isSelected = selectedPassengerId === row.id;

                            return (
                                <TableRow
                                    key={row.id}
                                    hover
                                    onClick={() => onSelectPassenger(row)}
                                    selected={isSelected}
                                    sx={{
                                        cursor: 'pointer',
                                        '& td': { borderBottom: '1px solid #f9fafb', py: 1.5 },
                                        '&.Mui-selected': {
                                            backgroundColor: theme.palette.primary.light + '20 !important',
                                        }
                                    }}
                                >
                                    {/* <TableCell padding="checkbox" sx={{ pl: 3 }}>
                                        <Checkbox size="small" checked={isSelected} />
                                    </TableCell> */}
                                    <TableCell>
                                        <Stack direction="row" spacing={1.5} alignItems="center">
                                            <Avatar src={row.img} sx={{ width: 40, height: 40, borderRadius: 1.5 }} />
                                            <Box>
                                                <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{row.name}</Typography>
                                                <Typography variant="caption" color="textSecondary">{row.phone}</Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{row.id}</Typography>
                                        <Typography variant="caption" color="textSecondary">{row.institute}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        {row.route !== 'Unassigned' ? (
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <Chip label={row.route} size="small" sx={{ bgcolor: '#eff6ff', color: '#2563eb', fontWeight: 700, borderRadius: 1 }} />
                                                <Typography variant="caption" color="textSecondary">{row.shift}</Typography>
                                            </Stack>
                                        ) : (
                                            <Typography variant="caption" color="text.disabled" sx={{ fontWeight: 500 }}>Unassigned</Typography>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={1} alignItems="center">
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
                                            {row.needs.map((need, idx) => (
                                                <Chip
                                                    key={idx}
                                                    label={need}
                                                    size="small"
                                                    sx={{ bgcolor: '#f5f3ff', color: '#7c3aed', height: 20, fontSize: '0.65rem', fontWeight: 800, borderRadius: 1 }}
                                                />
                                            ))}
                                        </Stack>
                                    </TableCell>
                                    {/* <TableCell align="right" sx={{ pr: 3 }}>
                                        <IconButton size="small" onClick={(e) => e.stopPropagation()}>
                                            <MoreVertIcon fontSize="small" />
                                        </IconButton>
                                    </TableCell> */}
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

PassengerTable.propTypes = {
    data: PropTypes.array,
    onSelectPassenger: PropTypes.func,
    selectedPassengerId: PropTypes.string
};

export default PassengerTable;
