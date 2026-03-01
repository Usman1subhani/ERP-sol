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
    TablePagination
} from '@mui/material';

const SalaryTable = ({ data }) => {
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
            case 'Active': return { bgcolor: '#ecfdf5', color: '#059669' };
            case 'On Leave': return { bgcolor: '#fefce8', color: '#a16207' };
            case 'Probation': return { bgcolor: '#fff7ed', color: '#c2410c' };
            case 'On Hold': return { bgcolor: '#f1f5f9', color: '#475569' };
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
                            <HeaderCell>EMPLOYEE</HeaderCell>
                            <HeaderCell>TYPE</HeaderCell>
                            <HeaderCell>BASIC SALARY</HeaderCell>
                            <HeaderCell>OT HOURS</HeaderCell>
                            <HeaderCell>OT PAY</HeaderCell>
                            <HeaderCell>ALLOWANCES & BONUSES</HeaderCell>
                            <HeaderCell>DEDUCTIONS</HeaderCell>
                            <HeaderCell>NET PAY</HeaderCell>
                            <HeaderCell sx={{ pr: 3 }}>STATUS</HeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
                            <TableRow key={row.id} hover sx={{ '& td': { py: 2.5 } }}>
                                <TableCell>
                                    <Stack direction="row" spacing={1.5} alignItems="center">
                                        <Avatar src={row.img} sx={{ width: 40, height: 40 }} />
                                        <Box>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{row.name}</Typography>
                                            <Typography variant="caption" color="textSecondary">
                                                {row.department} • ID: {row.id}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label={row.salaryType}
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
                                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{row.basicSalary}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{row.overtimeHours}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: row.overtimePay !== '-' ? '#2563eb' : 'inherit' }}>
                                        {row.overtimePay}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Box>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#10b981' }}>{row.allowances}</Typography>
                                        <Typography variant="caption" color="textSecondary">{row.allowanceType}</Typography>
                                    </Box>
                                </TableCell>
                                <TableCell>
                                    <Box>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#ef4444' }}>{row.deductions}</Typography>
                                        <Typography variant="caption" color="textSecondary">{row.deductionType}</Typography>
                                    </Box>
                                </TableCell>
                                <TableCell>
                                    <Box sx={{ bgcolor: '#f8fafc', px: 1.5, py: 0.75, borderRadius: 1.5, display: 'inline-block' }}>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 900 }}>{row.netPay}{row.netPayFreq}</Typography>
                                    </Box>
                                </TableCell>
                                <TableCell sx={{ pr: 3 }}>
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
                    Showing {page * rowsPerPage + 1}-{Math.min((page + 1) * rowsPerPage, data.length)} of {data.length} records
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

export default SalaryTable;
