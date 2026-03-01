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
    Checkbox,
    IconButton,
    TablePagination
} from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import MailOutlineIcon from '@mui/icons-material/MailOutline';

const SalarySlipTable = ({ data, onSelectEmployee, selectedEmployeeId }) => {
    const theme = useTheme();
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    const HeaderCell = ({ children, sx = {} }) => (
        <TableCell sx={{ fontWeight: 700, color: 'text.secondary', fontSize: '0.75rem', py: 2, borderBottom: '1px solid', borderColor: 'divider', ...sx }}>
            {children}
        </TableCell>
    );

    return (
        <Box sx={{ bgcolor: 'white', borderRadius: 3, overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
            <TableContainer>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            {/* <HeaderCell sx={{ pl: 3 }}><Checkbox size="small" /></HeaderCell> */}
                            <HeaderCell>EMPLOYEE</HeaderCell>
                            <HeaderCell>PAY PERIOD</HeaderCell>
                            <HeaderCell>NET SALARY</HeaderCell>
                            <HeaderCell>STATUS</HeaderCell>
                            <HeaderCell sx={{ pr: 3 }} align="right">ACTIONS</HeaderCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => {
                            const isSelected = selectedEmployeeId === row.id;
                            return (
                                <TableRow
                                    key={row.id}
                                    hover
                                    onClick={() => onSelectEmployee(row)}
                                    selected={isSelected}
                                    sx={{
                                        cursor: 'pointer',
                                        '& td': { py: 2 },
                                        '&.Mui-selected': { bgcolor: alpha(theme.palette.primary.main, 0.05) + ' !important' }
                                    }}
                                >
                                    {/* <TableCell sx={{ pl: 3 }}><Checkbox size="small" checked={isSelected} /></TableCell> */}
                                    <TableCell>
                                        <Stack direction="row" spacing={1.5} alignItems="center">
                                            <Avatar src={row.img} sx={{ width: 36, height: 36 }} />
                                            <Box>
                                                <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{row.name}</Typography>
                                                <Typography variant="caption" color="textSecondary">{row.id} • {row.department}</Typography>
                                            </Box>
                                        </Stack>
                                    </TableCell>
                                    <TableCell><Typography variant="body2" sx={{ fontWeight: 500 }}>{row.payPeriod}</Typography></TableCell>
                                    <TableCell><Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{row.netPay}</Typography></TableCell>
                                    <TableCell>
                                        <Chip
                                            label={row.status}
                                            size="small"
                                            sx={{
                                                borderRadius: 1.5,
                                                fontWeight: 700,
                                                bgcolor: row.status === 'Finalized' ? '#ecfdf5' : '#fff7ed',
                                                color: row.status === 'Finalized' ? '#059669' : '#c2410c'
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <Stack direction="row" spacing={0.5} alignItems="center">
                                            <IconButton size="small"><FileDownloadIcon fontSize="small" /></IconButton>
                                            <IconButton size="small"><MailOutlineIcon fontSize="small" /></IconButton>
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
            <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                <TablePagination
                    component="div"
                    count={data.length}
                    page={page}
                    onPageChange={(e, p) => setPage(p)}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={(e) => setRowsPerPage(parseInt(e.target.value, 10))}
                    rowsPerPageOptions={[5, 10, 25]}
                />
            </Box>
        </Box>
    );
};

export default SalarySlipTable;
