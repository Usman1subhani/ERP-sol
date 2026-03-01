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
    TablePagination,
    Menu,
    MenuItem
} from '@mui/material';

// icons
import MoreVertIcon from '@mui/icons-material/MoreVert';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const DocumentTable = ({ data, hideVehicle = false, showActions = true }) => {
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
            case 'Active': return { color: '#16a34a', bgcolor: '#f0fdf4', label: 'Active' };
            case 'Expiring Soon': return { color: '#d97706', bgcolor: '#fffbeb', label: 'Expiring Soon' };
            case 'Expired': return { color: '#dc2626', bgcolor: '#fef2f2', label: 'Expired' };
            default: return { color: theme.palette.grey[500], bgcolor: theme.palette.grey[100], label: status };
        }
    };

    return (
        <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: theme.palette.divider, boxShadow: 'none' }}>
            <TableContainer>
                <Table sx={{ minWidth: 800 }}>
                    <TableHead sx={{ bgcolor: theme.palette.grey[50] }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>DOCUMENT NAME</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>TYPE</TableCell>
                            {!hideVehicle && <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>VEHICLE</TableCell>}
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>ISSUE DATE</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>EXPIRY DATE</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>STATUS</TableCell>
                            {showActions && <TableCell align="right" sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>ACTIONS</TableCell>}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.length > 0 ? (
                            data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => {
                                const statusStyle = getStatusStyle(row.status);

                                return (
                                    <TableRow key={row.id} hover>
                                        <TableCell>
                                            <Stack direction="row" spacing={2} alignItems="center">
                                                <Avatar sx={{ bgcolor: '#fee2e2', color: '#dc2626', borderRadius: 2 }}>
                                                    <PictureAsPdfIcon />
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{row.title}</Typography>
                                                    <Typography variant="caption" color="textSecondary">
                                                        {row.size} • Uploaded by {row.uploader}
                                                    </Typography>
                                                </Box>
                                            </Stack>
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={row.type}
                                                size="small"
                                                sx={{
                                                    borderRadius: 1.5,
                                                    fontWeight: 600,
                                                    fontSize: '0.7rem',
                                                    color: theme.palette.primary.main,
                                                    bgcolor: theme.palette.primary.light + '20'
                                                }}
                                            />
                                        </TableCell>
                                        {!hideVehicle && (
                                            <TableCell>
                                                <Stack direction="row" spacing={1.5} alignItems="center">
                                                    <Avatar src={row.vehicle?.img} variant="rounded" sx={{ width: 36, height: 28 }} />
                                                    <Box>
                                                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{row.vehicle?.name}</Typography>
                                                        <Typography variant="caption" color="textSecondary">({row.vehicle?.id})</Typography>
                                                    </Box>
                                                </Stack>
                                            </TableCell>
                                        )}
                                        <TableCell>
                                            <Typography variant="body2">{row.issueDate}</Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Box>
                                                <Typography variant="body2" sx={{
                                                    fontWeight: statusStyle.label === 'Active' ? 400 : 700,
                                                    color: statusStyle.label === 'Active' ? 'text.primary' : statusStyle.color
                                                }}>
                                                    {row.expiryDate}
                                                </Typography>
                                                {statusStyle.label === 'Expiring Soon' && (
                                                    <Typography variant="caption" color="error" sx={{ display: 'block' }}>
                                                        Expires in 15 days
                                                    </Typography>
                                                )}
                                                {statusStyle.label === 'Expired' && (
                                                    <Typography variant="caption" color="error" sx={{ display: 'block' }}>
                                                        Expired 2 months ago
                                                    </Typography>
                                                )}
                                            </Box>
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
                                                icon={<FiberManualRecordIcon sx={{ fontSize: '10px !important', color: `${statusStyle.color} !important` }} />}
                                            />
                                        </TableCell>
                                        {showActions && (
                                            <TableCell align="right">
                                                <IconButton size="small" onClick={handleMenuOpen}>
                                                    <MoreVertIcon fontSize="small" />
                                                </IconButton>
                                            </TableCell>
                                        )}
                                    </TableRow>
                                );
                            })
                        ) : (
                            <TableRow>
                                <TableCell colSpan={hideVehicle ? 5 : 6} align="center" sx={{ py: 10 }}>
                                    <Typography variant="h5" color="textSecondary" sx={{ fontWeight: 500 }}>
                                        No documents found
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
                    <VisibilityOutlinedIcon fontSize="small" color="primary" />
                    <Typography variant="body2">View Document</Typography>
                </MenuItem>
                <MenuItem onClick={handleMenuClose} sx={{ gap: 1.5 }}>
                    <FileDownloadOutlinedIcon fontSize="small" color="secondary" />
                    <Typography variant="body2">Download</Typography>
                </MenuItem>
                <MenuItem onClick={handleMenuClose} sx={{ gap: 1.5 }}>
                    <DeleteOutlineIcon fontSize="small" color="error" />
                    <Typography variant="body2">Delete</Typography>
                </MenuItem>
            </Menu>
        </Card>
    );
};

DocumentTable.propTypes = {
    data: PropTypes.array.isRequired,
    hideVehicle: PropTypes.bool,
    showActions: PropTypes.bool
};

export default DocumentTable;
