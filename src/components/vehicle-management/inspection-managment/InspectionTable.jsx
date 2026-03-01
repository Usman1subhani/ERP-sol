import PropTypes from 'prop-types';
import { useState } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Card,
    Stack,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Avatar,
    Chip,
    IconButton,
    Button,
    TablePagination
} from '@mui/material';

// icons
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';

const InspectionTable = ({ data, onSelect, selectedId, hideVehicle = false, showActions = true }) => {
    const theme = useTheme();
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Overdue': return { color: '#dc2626', bgcolor: '#fef2f2', label: 'Overdue' };
            case 'Active': return { color: '#2563eb', bgcolor: '#eff6ff', label: 'Active' };
            case 'Passed': return { color: '#16a34a', bgcolor: '#f0fdf4', label: 'Passed' };
            case 'Failed': return { color: '#d97706', bgcolor: '#fffbeb', label: 'Failed' };
            default: return { color: theme.palette.grey[500], bgcolor: theme.palette.grey[100], label: status };
        }
    };

    return (
        <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: theme.palette.divider, boxShadow: 'none' }}>
            <TableContainer>
                <Table sx={{ minWidth: 800 }}>
                    <TableHead sx={{ bgcolor: theme.palette.grey[50] }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>STATUS</TableCell>
                            {!hideVehicle && <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>VEHICLE</TableCell>}
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>INSPECTION TYPE</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>DUE DATE</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>INSPECTOR</TableCell>
                            {showActions && <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>ACTIONS</TableCell>}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.length > 0 ? (
                            data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => {
                                const statusStyle = getStatusStyle(row.status);
                                const isSelected = selectedId === row.id;

                                return (
                                    <TableRow
                                        key={row.id}
                                        hover
                                        onClick={() => onSelect && onSelect(row)}
                                        selected={isSelected}
                                        sx={{
                                            cursor: onSelect ? 'pointer' : 'default',
                                            '&.Mui-selected': { bgcolor: theme.palette.primary.light + '15 !important' }
                                        }}
                                    >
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
                                                icon={<FiberManualRecordIcon sx={{ fontSize: '10px !important', color: `${statusStyle.color} !important` }} />}
                                            />
                                        </TableCell>
                                        {!hideVehicle && (
                                            <TableCell>
                                                <Stack direction="row" spacing={1.5} alignItems="center">
                                                    <Avatar src={row.vehicle?.img} variant="rounded" sx={{ width: 36, height: 28 }} />
                                                    <Box>
                                                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{row.vehicle?.name}</Typography>
                                                        <Typography variant="caption" color="textSecondary">{row.vehicle?.id}</Typography>
                                                    </Box>
                                                </Stack>
                                            </TableCell>
                                        )}
                                        <TableCell>
                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.type}</Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <CalendarTodayOutlinedIcon sx={{ fontSize: 14, color: row.status === 'Overdue' ? 'error.main' : 'text.secondary' }} />
                                                <Typography variant="body2" sx={{ fontWeight: 600, color: row.status === 'Overdue' ? 'error.main' : 'text.primary' }}>
                                                    {row.date}
                                                </Typography>
                                            </Stack>
                                        </TableCell>
                                        <TableCell>
                                            <Stack direction="row" spacing={1} alignItems="center">
                                                <Avatar sx={{ width: 24, height: 24, fontSize: '0.65rem', bgcolor: theme.palette.primary.light + '40', color: theme.palette.primary.main, fontWeight: 700 }}>
                                                    {row.inspector.initials}
                                                </Avatar>
                                                <Typography variant="body2" sx={{ fontWeight: 600 }}>{row.inspector.name}</Typography>
                                            </Stack>
                                        </TableCell>
                                        {showActions && (
                                            <TableCell onClick={(e) => e.stopPropagation()}>
                                                <Stack direction="row" spacing={1} alignItems="center">
                                                    {row.status === 'Overdue' && (
                                                        <Button size="small" variant="text" sx={{ fontWeight: 700, color: theme.palette.primary.main }}>Conduct</Button>
                                                    )}
                                                    {row.status === 'Active' && (
                                                        <Button size="small" variant="text" sx={{ fontWeight: 700, color: theme.palette.primary.main }}>Resume</Button>
                                                    )}
                                                    {row.status === 'Failed' && (
                                                        <Button size="small" variant="text" sx={{ fontWeight: 700, color: theme.palette.error.main }}>Create Ticket</Button>
                                                    )}
                                                    <IconButton size="small"><VisibilityOutlinedIcon sx={{ fontSize: 18 }} /></IconButton>
                                                    <IconButton size="small"><AssignmentOutlinedIcon sx={{ fontSize: 18 }} /></IconButton>
                                                </Stack>
                                            </TableCell>
                                        )}
                                    </TableRow>
                                );
                            })
                        ) : (
                            <TableRow>
                                <TableCell colSpan={hideVehicle ? 5 : 6} align="center" sx={{ py: 10 }}>
                                    <Typography variant="h5" color="textSecondary" sx={{ fontWeight: 500 }}>
                                        No inspection records found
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
        </Card>
    );
};

InspectionTable.propTypes = {
    data: PropTypes.array.isRequired,
    onSelect: PropTypes.func,
    selectedId: PropTypes.string,
    hideVehicle: PropTypes.bool,
    showActions: PropTypes.bool
};

export default InspectionTable;
