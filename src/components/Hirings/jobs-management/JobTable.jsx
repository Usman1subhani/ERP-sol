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
    AvatarGroup,
    IconButton
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const JobTable = ({ data, onRowClick }) => {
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
            case 'Published': return { bgcolor: '#ecfdf5', color: '#059669' };
            case 'Draft': return { bgcolor: '#f1f5f9', color: '#475569' };
            case 'Expiring': return { bgcolor: '#fff7ed', color: '#c2410c' };
            case 'Closed': return { bgcolor: '#fef2f2', color: '#dc2626' };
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
                            <HeaderCell>Job Title</HeaderCell>
                            <HeaderCell>Department</HeaderCell>
                            <HeaderCell>Hiring Manager</HeaderCell>
                            <HeaderCell>Applicants</HeaderCell>
                            <HeaderCell>Deadline</HeaderCell> 
                            <HeaderCell align="right" sx={{ pr: 3 }}>Actions</HeaderCell>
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
                                    <Box>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{row.title}</Typography>
                                        <Typography variant="caption" color="textSecondary">
                                            ID: {row.id}
                                        </Typography>
                                    </Box>
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label={row.department}
                                        size="small"
                                        sx={{
                                            borderRadius: 1.5,
                                            fontWeight: 700,
                                            bgcolor: alpha(theme.palette.primary.main, 0.08),
                                            color: theme.palette.primary.main
                                        }}
                                    />
                                </TableCell>
                                <TableCell>
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        <Avatar src={row.hiringManager.img} sx={{ width: 32, height: 32 }} />
                                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{row.hiringManager.name}</Typography>
                                    </Stack>
                                </TableCell>
                                <TableCell>
                                    {row.applicantCount > 0 ? (
                                        <Stack direction="row" spacing={1} alignItems="center">
                                            <AvatarGroup max={3}>
                                                {row.applicants.map((src, i) => (
                                                    <Avatar key={i} src={src} sx={{ width: 24, height: 24 }} />
                                                ))}
                                            </AvatarGroup>
                                            {row.applicantCount > 3 && (
                                                <Typography variant="caption" color="textSecondary">
                                                    +{row.applicantCount - 3}
                                                </Typography>
                                            )}
                                        </Stack>
                                    ) : (
                                        <Typography variant="caption" color="textSecondary">No applicants yet</Typography>
                                    )}
                                </TableCell>
                                <TableCell>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{row.deadline}</Typography>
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
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid', borderColor: 'divider' }}>
                <Typography variant="caption" color="textSecondary">
                    Showing {page * rowsPerPage + 1}-{Math.min((page + 1) * rowsPerPage, data.length)} of {data.length} results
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

export default JobTable;
