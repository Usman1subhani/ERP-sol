import PropTypes from 'prop-types';
import { useState } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Card,
    CardContent,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TablePagination,
    TableRow,
    Typography,
    Stack,
    Avatar,
    Chip,
    Menu,
    MenuItem
} from '@mui/material';

// icons
import MoreVertIcon from '@mui/icons-material/MoreVert';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const MaintenanceTable = ({ data, hideVehicle = false }) => {
    const theme = useTheme();
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [anchorEl, setAnchorEl] = useState(null);

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Scheduled':
                return { color: '#2563eb', bgcolor: '#eff6ff', label: 'Scheduled' };
            case 'Approval Needed':
                return { color: '#d97706', bgcolor: '#fffbeb', label: 'Approval Needed' };
            case 'In Shop':
                return { color: '#7c3aed', bgcolor: '#f5f3ff', label: 'In Shop' };
            case 'Overdue':
                return { color: '#dc2626', bgcolor: '#fef2f2', label: 'Overdue' };
            case 'Completed':
                return { color: '#16a34a', bgcolor: '#f0fdf4', label: 'Completed' };
            default:
                return { color: theme.palette.grey[500], bgcolor: theme.palette.grey[100], label: status };
        }
    };

    return (
        <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: theme.palette.divider, boxShadow: 'none' }}>
            <TableContainer>
                <Table sx={{ minWidth: 800 }}>
                    <TableHead sx={{ bgcolor: theme.palette.grey[50] }}>
                        <TableRow>
                            {!hideVehicle && <TableCell sx={{ fontWeight: 700, color: theme.palette.text.secondary }}>VEHICLE</TableCell>}
                            <TableCell sx={{ fontWeight: 700, color: theme.palette.text.secondary }}>SERVICE TYPE</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: theme.palette.text.secondary }}>DUE DATE</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: theme.palette.text.secondary }}>VENDOR</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: theme.palette.text.secondary }}>EST. COST</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: theme.palette.text.secondary }}>STATUS</TableCell>
                            {/* <TableCell align="right"></TableCell> */}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.length > 0 ? (
                            data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => {
                                const statusStyle = getStatusStyle(row.status);
                                return (
                                    <TableRow key={row.id} hover>
                                        {!hideVehicle && (
                                            <TableCell>
                                                <Stack direction="row" spacing={2} alignItems="center">
                                                    <Avatar src={row.vehicle?.img} sx={{ width: 40, height: 40, borderRadius: 2 }} />
                                                    <Box>
                                                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{row.vehicle?.name}</Typography>
                                                        <Typography variant="caption" color="textSecondary">{row.vehicle?.id}</Typography>
                                                    </Box>
                                                </Stack>
                                            </TableCell>
                                        )}
                                        <TableCell>
                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.serviceType.main}</Typography>
                                            <Typography variant="caption" color="textSecondary">{row.serviceType.sub}</Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.dueDate}</Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Stack direction="row" spacing={1.5} alignItems="center">
                                                <Avatar sx={{ width: 32, height: 32, bgcolor: theme.palette.grey[100], color: theme.palette.grey[700], fontSize: '0.75rem', fontWeight: 700 }}>
                                                    {row.vendor.initials}
                                                </Avatar>
                                                <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.vendor.name}</Typography>
                                            </Stack>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{row.cost}</Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={statusStyle.label}
                                                size="small"
                                                sx={{
                                                    bgcolor: statusStyle.bgcolor,
                                                    color: statusStyle.color,
                                                    fontWeight: 800,
                                                    fontSize: '0.7rem',
                                                    borderRadius: 2,
                                                    '& .MuiChip-label': { px: 1.5 }
                                                }}
                                                icon={<FiberManualRecordIcon sx={{ fontSize: '8px !important', color: `${statusStyle.color} !important` }} />}
                                            />
                                        </TableCell>
                                        {/* <TableCell align="right">
                                            <IconButton size="small" onClick={handleMenuOpen}>
                                                <MoreVertIcon fontSize="small" />
                                            </IconButton>
                                        </TableCell> */}
                                    </TableRow>
                                );
                            })
                        ) : (
                            <TableRow>
                                <TableCell colSpan={hideVehicle ? 6 : 7} align="center" sx={{ py: 10 }}>
                                    <Typography variant="h5" color="textSecondary" sx={{ fontWeight: 500 }}>
                                        No maintenance records found
                                    </Typography>
                                    <Typography variant="body2" color="textSecondary">
                                        Try adjusting your search or filters to see results.
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
            <TablePagination
                rowsPerPageOptions={[5, 10, 25]}
                component="div"
                count={data.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                sx={{ borderTop: '1px solid', borderColor: theme.palette.divider }}
            />

            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}>
                <MenuItem onClick={handleMenuClose} sx={{ gap: 1.5 }}>
                    <VisibilityIcon fontSize="small" color="primary" />
                    <Typography variant="body2">View Details</Typography>
                </MenuItem>
                <MenuItem onClick={handleMenuClose} sx={{ gap: 1.5 }}>
                    <EditIcon fontSize="small" color="secondary" />
                    <Typography variant="body2">Edit Request</Typography>
                </MenuItem>
                <MenuItem onClick={handleMenuClose} sx={{ gap: 1.5 }}>
                    <DeleteIcon fontSize="small" color="error" />
                    <Typography variant="body2">Cancel Request</Typography>
                </MenuItem>
            </Menu>
        </Card>
    );
};

MaintenanceTable.propTypes = {
    data: PropTypes.array.isRequired,
    hideVehicle: PropTypes.bool
};

export default MaintenanceTable;
