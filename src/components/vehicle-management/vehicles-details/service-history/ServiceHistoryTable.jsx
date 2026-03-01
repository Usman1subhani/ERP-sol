import PropTypes from 'prop-types';
import { useState } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Card,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Stack,
    Chip,
    TablePagination,
    Collapse,
    Grid,
    Divider,
    Button
} from '@mui/material';

// icons
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const Row = ({ row }) => {
    const theme = useTheme();
    const [open, setOpen] = useState(false);

    const getStatusStyle = (type) => {
        switch (type) {
            case 'Routine':
                return { color: '#2563eb', bgcolor: '#eff6ff' };
            case 'Repair':
                return { color: '#d97706', bgcolor: '#fffbeb' };
            case 'Inspection':
                return { color: '#7c3aed', bgcolor: '#f5f3ff' };
            case 'Other':
                return { color: theme.palette.grey[600], bgcolor: theme.palette.grey[100] };
            default:
                return { color: theme.palette.primary.main, bgcolor: theme.palette.primary.light + '20' };
        }
    };

    const statusStyle = getStatusStyle(row.serviceType?.main || row.type);

    return (
        <>
            <TableRow
                hover
                onClick={() => setOpen(!open)}
                sx={{
                    cursor: 'pointer',
                    '& > *': { borderBottom: 'unset' },
                    bgcolor: open ? theme.palette.primary.light + '05' : 'inherit',
                    transition: 'background-color 0.2s ease'
                }}
            >
                <TableCell sx={{ fontWeight: 600, py: 2 }}>{row.serviceDate || row.date}</TableCell>
                <TableCell>
                    <Chip
                        label={row.serviceType?.main || row.type}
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
                <TableCell sx={{ maxWidth: 250 }}>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: theme.palette.text.primary }}>
                        {row.serviceType?.sub || row.description?.split('.')[0] || 'Service Performed'}
                    </Typography>
                    <Typography variant="caption" color="textSecondary" noWrap sx={{ display: 'block' }}>
                        {row.description || 'No detailed description available.'}
                    </Typography>
                </TableCell>
                <TableCell sx={{ fontWeight: 600, color: theme.palette.text.secondary }}>
                    {row.vendor?.name || row.inspector?.name || 'N/A'}
                </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>{row.odometer || 'N/A'}</TableCell>
                <TableCell sx={{ fontWeight: 800 }}>{row.cost || '0.00'}</TableCell>
                <TableCell align="center">
                    <IconButton size="small" disabled={!row.attachments?.length}>
                        <InsertDriveFileOutlinedIcon fontSize="small" color={row.attachments?.length ? "primary" : "disabled"} />
                    </IconButton>
                </TableCell>
                <TableCell align="right">
                    <IconButton size="small">
                        {open ? <KeyboardArrowUpIcon /> : <ChevronRightIcon />}
                    </IconButton>
                </TableCell>
            </TableRow>
            <TableRow>
                <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={8}>
                    <Collapse in={open} timeout="auto" unmountOnExit>
                        <Box sx={{ py: 3, px: 2, bgcolor: theme.palette.grey[50], borderRadius: '0 0 12px 12px' }}>
                            <Grid container spacing={4}>
                                <Grid item xs={12} md={4}>
                                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: theme.palette.text.secondary }}>
                                        Service Details
                                    </Typography>
                                    <Stack spacing={1.5}>
                                        {(row.details || []).map((detail, idx) => (
                                            <Stack key={idx} direction="row" justifyContent="space-between" alignItems="center">
                                                <Typography variant="body2">{detail.name}</Typography>
                                                <Typography variant="caption" sx={{ fontWeight: 700, color: detail.status === 'Passed' ? 'success.main' : 'error.main' }}>
                                                    {detail.status}
                                                </Typography>
                                            </Stack>
                                        ))}
                                        {!(row.details?.length) && row.findings?.exterior?.map((detail, idx) => (
                                            <Stack key={idx} direction="row" justifyContent="space-between" alignItems="center">
                                                <Typography variant="body2">{detail.name}</Typography>
                                                <Typography variant="caption" sx={{ fontWeight: 700, color: detail.status === 'Passed' ? 'success.main' : 'error.main' }}>
                                                    {detail.status}
                                                </Typography>
                                            </Stack>
                                        ))}
                                        {(!row.details?.length && !row.findings?.exterior) && (
                                            <Typography variant="body2" color="textSecondary" sx={{ fontStyle: 'italic' }}>
                                                No specific details recorded.
                                            </Typography>
                                        )}
                                    </Stack>
                                </Grid>
                                <Grid item xs={12} md={5}>
                                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: theme.palette.text.secondary }}>
                                        Mechanic Notes
                                    </Typography>
                                    <Box sx={{ p: 2, bgcolor: 'common.white', borderRadius: 2, border: '1px solid', borderColor: theme.palette.divider }}>
                                        <Typography variant="body2" sx={{ lineHeight: 1.6, color: theme.palette.text.primary, fontStyle: 'italic' }}>
                                            "{row.description || 'General service maintenance performed according to schedule.'}"
                                        </Typography>
                                    </Box>
                                </Grid>
                                <Grid item xs={12} md={3}>
                                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: theme.palette.text.secondary }}>
                                        Attachments
                                    </Typography>
                                    <Stack spacing={1}>
                                        {(row.attachments || []).map((file, idx) => (
                                            <Box
                                                key={idx}
                                                sx={{
                                                    p: 1.5,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    gap: 1.5,
                                                    bgcolor: 'common.white',
                                                    borderRadius: 2,
                                                    border: '1px solid',
                                                    borderColor: theme.palette.divider,
                                                    cursor: 'pointer',
                                                    '&:hover': { borderColor: theme.palette.primary.main }
                                                }}
                                            >
                                                <Box sx={{ p: 1, bgcolor: '#fef2f2', borderRadius: 1.5, display: 'flex' }}>
                                                    <InsertDriveFileOutlinedIcon sx={{ fontSize: 20, color: '#dc2626' }} />
                                                </Box>
                                                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                                                    <Typography variant="caption" sx={{ fontWeight: 700, display: 'block' }} noWrap>{file.name}</Typography>
                                                    <Typography variant="caption" color="textSecondary">{file.size}</Typography>
                                                </Box>
                                            </Box>
                                        ))}
                                        {!(row.attachments?.length) && (
                                            <Typography variant="body2" color="textSecondary" sx={{ fontStyle: 'italic' }}>
                                                No attachments provided.
                                            </Typography>
                                        )}
                                    </Stack>
                                </Grid>
                            </Grid>
                        </Box>
                    </Collapse>
                </TableCell>
            </TableRow>
        </>
    );
};

const ServiceHistoryTable = ({ data }) => {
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

    return (
        <Card sx={{ borderRadius: 4, border: '1px solid', borderColor: theme.palette.divider, boxShadow: 'none', overflow: 'hidden' }}>
            <TableContainer>
                <Table>
                    <TableHead sx={{ bgcolor: theme.palette.grey[50] }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>DATE</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>TYPE</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>DESCRIPTION</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>VENDOR</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>ODOMETER</TableCell>
                            <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>COST</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem' }}>INVOICE</TableCell>
                            <TableCell align="right"></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.length > 0 ? (
                            data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row, idx) => (
                                <Row key={row.id || idx} row={row} />
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={8} align="center" sx={{ py: 10 }}>
                                    <Typography variant="h5" color="textSecondary" sx={{ fontWeight: 500 }}>
                                        No service history found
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

ServiceHistoryTable.propTypes = {
    data: PropTypes.array.isRequired
};

export default ServiceHistoryTable;
