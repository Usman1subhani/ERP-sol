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

const VehicleTable = ({ vehicles, onSelectVehicle, selectedVehicleId }) => {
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
    const paginatedData = vehicles.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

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
            case 'In Service': return { bgcolor: '#eff6ff', color: '#2563eb', label: 'In Service' };
            case 'Idle': return { bgcolor: '#fffbeb', color: '#d97706', label: 'Idle' };
            case 'Retired': return { bgcolor: '#f3f4f6', color: '#374151', label: 'Retired' };
            default: return { bgcolor: '#f3f4f6', color: '#374151', label: status };
        }
    };

    return (
        <Box>
            <TableContainer>
                <Table>
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <HeaderCell sx={{ pl: 3 }}>VEHICLE</HeaderCell>
                            <HeaderCell>REGISTRATION</HeaderCell>
                            <HeaderCell>TYPE</HeaderCell>
                            <HeaderCell>ASSIGNED DRIVER</HeaderCell>
                            <HeaderCell>STATUS</HeaderCell>
                            <HeaderCell>LAST SERVICE</HeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => {
                            const statusStyle = getStatusStyle(row.status);
                            const isSelected = selectedVehicleId === row.id;

                            return (
                                <TableRow
                                    key={row.id}
                                    hover
                                    onClick={() => onSelectVehicle(row)}
                                    selected={isSelected}
                                    sx={{
                                        cursor: 'pointer',
                                        '& td': { borderBottom: '1px solid #f9fafb', py: 2 },
                                        '&.Mui-selected': {
                                            backgroundColor: theme.palette.primary.light + '20 !important',
                                        }
                                    }}
                                >
                                    <TableCell sx={{ pl: 3 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Avatar
                                                src={row.img}
                                                variant="rounded"
                                                sx={{ mr: 2, width: 60, height: 40, bgcolor: 'grey.200' }}
                                            />
                                            <Box>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{row.name}</Typography>
                                                <Typography variant="caption" color="textSecondary">{row.model}</Typography>
                                            </Box>
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2">{row.registration}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" color="textSecondary">{row.type}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                            <Avatar src={row.assignedDriver?.img} sx={{ mr: 1, width: 24, height: 24 }} />
                                            <Typography variant="body2" sx={{ fontStyle: row.assignedDriver?.name === 'Unassigned' ? 'italic' : 'normal', color: row.assignedDriver?.name === 'Unassigned' ? 'text.secondary' : 'text.primary' }}>
                                                {row.assignedDriver?.name || 'Unassigned'}
                                            </Typography>
                                        </Box>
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
                                                '& .MuiChip-label': { px: 1.5 },
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2" color="textSecondary">{row.lastService}</Typography>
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
                    Showing {vehicles.length > 0 ? page * rowsPerPage + 1 : 0}-{Math.min((page + 1) * rowsPerPage, vehicles.length)} of {vehicles.length} results
                </Typography>
                <TablePagination
                    component="div"
                    count={vehicles.length}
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

VehicleTable.propTypes = {
    vehicles: PropTypes.array,
    onSelectVehicle: PropTypes.func,
    selectedVehicleId: PropTypes.string
};

export default VehicleTable;
