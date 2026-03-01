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
import { Stack, IconButton } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

const AssistantTable = ({ data, onSelectAssistant, selectedAssistantId }) => {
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
            case 'On Leave': return { bgcolor: '#fffbeb', color: '#d97706', label: 'On Leave' };
            case 'Off-duty': return { bgcolor: '#f3f4f6', color: '#374151', label: 'Off-duty' };
            case 'Suspended': return { bgcolor: '#fef2f2', color: '#dc2626', label: 'Suspended' };
            default: return { bgcolor: '#f3f4f6', color: '#374151', label: status };
        }
    };

    const getComplianceIcon = (status) => {
        switch (status) {
            case 'Compliant': return <CheckCircleOutlineIcon sx={{ fontSize: 16, color: '#10b981' }} />;
            case 'Expiring Soon': return <WarningAmberIcon sx={{ fontSize: 16, color: '#f59e0b' }} />;
            case 'Non Compliant': return <ErrorOutlineIcon sx={{ fontSize: 16, color: '#ef4444' }} />;
            default: return null;
        }
    };

    const getComplianceColor = (status) => {
        switch (status) {
            case 'Compliant': return '#10b981';
            case 'Expiring Soon': return '#f59e0b';
            case 'Non Compliant': return '#ef4444';
            default: return 'text.secondary';
        }
    };

    return (
        <Box sx={{ bgcolor: 'white', borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
            <TableContainer>
                <Table size="small">
                    <TableHead sx={{ bgcolor: 'grey.50' }}>
                        <TableRow>
                            <HeaderCell sx={{ pl: 3 }}>ASSISTANT</HeaderCell>
                            <HeaderCell>STATUS</HeaderCell>
                            <HeaderCell>ASSIGNED ROUTE</HeaderCell>
                            <HeaderCell>DOCUMENTS</HeaderCell>
                            <HeaderCell align="right" sx={{ pr: 3 }}>ACTIONS</HeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => {
                            const statusStyle = getStatusStyle(row.status);
                            const isSelected = selectedAssistantId === row.id;

                            return (
                                <TableRow
                                    key={row.id}
                                    hover
                                    onClick={() => onSelectAssistant(row)}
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
                                        <Stack direction="row" spacing={2} alignItems="center">
                                            <Avatar src={row.img} sx={{ width: 40, height: 40, borderRadius: 1.5 }} />
                                            <Box>
                                                <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{row.name}</Typography>
                                                <Typography variant="caption" color="textSecondary">{row.id} • {row.email}</Typography>
                                            </Box>
                                        </Stack>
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
                                                '& .MuiChip-label': { px: 1.5 },
                                                height: 20
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Typography variant="subtitle2" color="primary" sx={{ fontWeight: 700, fontSize: '0.75rem' }}>{row.assignedRoute}</Typography>
                                        {row.vehicle && <Typography variant="caption" color="textSecondary" sx={{ fontSize: '0.65rem' }}>{row.vehicle}</Typography>}
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            {getComplianceIcon(row.complianceStatus)}
                                            <Box>
                                                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: getComplianceColor(row.complianceStatus), fontSize: '0.75rem' }}>
                                                    {row.complianceStatus}
                                                </Typography>
                                                <Typography variant="caption" color="textSecondary" sx={{ fontSize: '0.65rem' }}>{row.complianceDetail}</Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>
                                    <TableCell align="right" sx={{ pr: 3 }}>
                                        <IconButton size="small" onClick={(e) => e.stopPropagation()}>
                                            <MoreVertIcon fontSize="small" />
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

AssistantTable.propTypes = {
    data: PropTypes.array,
    onSelectAssistant: PropTypes.func,
    selectedAssistantId: PropTypes.string
};

export default AssistantTable;
