import React, { useState } from 'react';
import { useTheme, alpha } from '@mui/material/styles';
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Avatar,
    Typography,
    Box,
    Chip,
    Stack,
    TablePagination,
    IconButton
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const ApplicantTable = ({ data, onRowClick }) => {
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
            case 'New': return { bgcolor: '#eff6ff', color: '#1d4ed8' };
            case 'Under Review': return { bgcolor: '#fefce8', color: '#854d0e' };
            case 'Interview': return { bgcolor: '#f5f3ff', color: '#6d28d9' };
            case 'Hired': return { bgcolor: '#ecfdf5', color: '#059669' };
            case 'Rejected': return { bgcolor: '#fef2f2', color: '#dc2626' };
            default: return { bgcolor: '#f8fafc', color: '#64748b' };
        }
    };

    const HeaderCell = ({ children, sx = {} }) => (
        <TableCell sx={{
            fontWeight: 700,
            color: 'text.secondary',
            fontSize: '0.75rem',
            py: 2,
            borderBottom: '1px solid',
            borderColor: 'divider',
            textTransform: 'uppercase',
            ...sx
        }}>
            {children}
        </TableCell>
    );

    return (
        <Box sx={{ bgcolor: theme.palette.common.white, borderRadius: 3, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
            <TableContainer>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <HeaderCell>Candidate Name</HeaderCell>
                            <HeaderCell>Applied Job</HeaderCell>
                            <HeaderCell>Experience</HeaderCell>
                            <HeaderCell>Applied Date</HeaderCell>
                            <HeaderCell>Status</HeaderCell>
                            {/* <HeaderCell align="right" sx={{ pr: 3 }}>Actions</HeaderCell> */}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                            <TableRow
                                key={row.id}
                                hover
                                onClick={() => onRowClick(row)}
                                sx={{ '& td': { py: 2.5 }, cursor: 'pointer' }}
                            >
                                <TableCell>
                                    <Stack direction="row" spacing={1.5} alignItems="center">
                                        <Avatar src={row.img} sx={{ width: 40, height: 40 }} />
                                        <Box>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{row.name}</Typography>
                                            <Typography variant="caption" color="textSecondary">ID: {row.id}</Typography>
                                        </Box>
                                    </Stack>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{row.jobTitle}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{row.experience}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{row.appliedDate}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label={row.status}
                                        size="small"
                                        sx={{
                                            ...getStatusStyle(row.status),
                                            fontWeight: 700,
                                            borderRadius: 1.5
                                        }}
                                    />
                                </TableCell>
                                {/* <TableCell align="right" sx={{ pr: 3 }} onClick={(e) => e.stopPropagation()}>
                                    <IconButton size="small">
                                        <MoreVertIcon fontSize="small" />
                                    </IconButton>
                                </TableCell> */}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid', borderColor: 'divider' }}>
                <Typography variant="caption" color="textSecondary">
                    Showing {page * rowsPerPage + 1}-{Math.min((page + 1) * rowsPerPage, data.length)} of {data.length} candidates
                </Typography>
                <TablePagination
                    component="div"
                    count={data.length}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    rowsPerPageOptions={[5, 10, 25]}
                    sx={{ border: 'none' }}
                />
            </Box>
        </Box>
    );
};

export default ApplicantTable;
