import PropTypes from 'prop-types';
import { useState } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

// icons
import MoreVertIcon from '@mui/icons-material/MoreVert';
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import VisibilityTwoToneIcon from '@mui/icons-material/VisibilityTwoTone';

const EmployeeTable = ({ employees, onSelectEmployee, selectedEmployeeId }) => {
    const theme = useTheme();

    // Pagination state
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    // Menu state
    const [anchorEl, setAnchorEl] = useState(null);
    const [menuEmployeeId, setMenuEmployeeId] = useState(null);

    const handleMenuClick = (event, id) => {
        event.stopPropagation();
        setAnchorEl(event.currentTarget);
        setMenuEmployeeId(id);
    };

    const handleMenuClose = (event) => {
        event?.stopPropagation();
        setAnchorEl(null);
        setMenuEmployeeId(null);
    };

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    // Derived data for pagination
    const paginatedData = employees.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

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
            case 'On Leave': return { bgcolor: '#fffbeb', color: '#d97706', label: 'On Leave' };
            case 'Terminated': return { bgcolor: '#fef2f2', color: '#ef4444', label: 'Terminated' };
            default: return { bgcolor: '#f3f4f6', color: '#374151', label: status };
        }
    };

    return (
        <>
            <TableContainer>
                <Table>
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <HeaderCell sx={{ pl: 3 }}>EMPLOYEE</HeaderCell>
                            <HeaderCell>ID</HeaderCell>
                            <HeaderCell>DEPARTMENT</HeaderCell>
                            <HeaderCell>STATUS</HeaderCell>
                            {/* <HeaderCell align="right" sx={{ pr: 3 }}>ACTIONS</HeaderCell> */}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => {
                            const statusStyle = getStatusStyle(row.status);
                            const isSelected = selectedEmployeeId === row.id;

                            return (
                                <TableRow
                                    key={row.id}
                                    hover
                                    onClick={() => onSelectEmployee(row)}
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
                                            <Avatar src={row.img} alt={row.name} sx={{ mr: 2, width: 40, height: 40 }} />
                                            <Box>
                                                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{row.name}</Typography>
                                                <Typography variant="caption" color="textSecondary">{row.role}</Typography>
                                            </Box>
                                        </Box>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2">{row.id}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="body2">{row.department}</Typography>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            label={statusStyle.label}
                                            icon={<Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'currentColor', ml: 1 }} />}
                                            size="small"
                                            sx={{
                                                bgcolor: statusStyle.bgcolor,
                                                color: statusStyle.color,
                                                fontWeight: 600,
                                                borderRadius: 4,
                                                border: 'none',
                                                '& .MuiChip-label': { px: 1.5 },
                                                minWidth: 90,
                                                justifyContent: 'flex-start'
                                            }}
                                        />
                                    </TableCell>
                                    {/* <TableCell align="right" sx={{ pr: 3 }}>
                                        <IconButton
                                            size="small"
                                            onClick={(e) => handleMenuClick(e, row.id)}
                                        >
                                            <MoreVertIcon fontSize="small" />
                                        </IconButton>
                                        <Menu
                                            anchorEl={anchorEl}
                                            keepMounted
                                            open={Boolean(anchorEl) && menuEmployeeId === row.id}
                                            onClose={handleMenuClose}
                                            elevation={1}
                                        >
                                            <MenuItem onClick={handleMenuClose}>
                                                <VisibilityTwoToneIcon fontSize="small" sx={{ mr: 1.5 }} /> View
                                            </MenuItem>
                                            <MenuItem onClick={handleMenuClose}>
                                                <EditTwoToneIcon fontSize="small" sx={{ mr: 1.5 }} /> Edit
                                            </MenuItem>
                                            <MenuItem onClick={handleMenuClose} sx={{ color: theme.palette.error.main }}>
                                                <DeleteTwoToneIcon fontSize="small" sx={{ mr: 1.5 }} /> Delete
                                            </MenuItem>
                                        </Menu>
                                    </TableCell> */}
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* Pagination Layer - Matches OvertimeTable */}
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 2,
                borderTop: '1px solid',
                borderColor: 'divider'
            }}>
                <Typography variant="body2" color="text.secondary">
                    Showing {employees.length > 0 ? page * rowsPerPage + 1 : 0}-{Math.min((page + 1) * rowsPerPage, employees.length)} of {employees.length} employees
                </Typography>
                <TablePagination
                    component="div"
                    count={employees.length}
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
        </>
    );
};

EmployeeTable.propTypes = {
    employees: PropTypes.array,
    onSelectEmployee: PropTypes.func,
    selectedEmployeeId: PropTypes.string
};

export default EmployeeTable;
