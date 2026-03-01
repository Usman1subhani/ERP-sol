import React from 'react';
import {
    Box,
    Typography,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Avatar,
    Stack,
    OutlinedInput,
    InputAdornment
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const EmployeeCostTable = ({ data }) => {
    // Top 5 employees from SALARY_DATA
    const topEmployees = data.slice(0, 5).map((emp, index) => ({
        ...emp,
        regHrs: 160.0,
        otHrs: emp.overtimeHours !== '-' ? parseFloat(emp.overtimeHours) : 0,
        leaveHrs: index % 3 === 0 ? 8 : 0,
        regRate: emp.salaryType === 'Hourly' ? '$65.00' : '$42.50',
        otRate: emp.salaryType === 'Hourly' ? '$97.50' : '$63.75'
    }));

    return (
        <Paper sx={{ p: 3, borderRadius: 3, border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800 }}>Employee Cost Breakdown</Typography>
                    <Typography variant="caption" color="textSecondary">Automated hours & rates calculation</Typography>
                </Box>
                {/* <OutlinedInput
                    placeholder="Search employee..."
                    size="small"
                    startAdornment={<InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>}
                    sx={{ width: 250, bgcolor: '#f8fafc', '& .MuiOutlinedInput-notchedOutline': { border: 'none' }, borderRadius: 2 }} */}
                {/* /> */}
            </Stack>

            <TableContainer>
                <Table>
                    <TableHead sx={{ bgcolor: '#f8fafc' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 700, py: 1.5 }}>EMPLOYEE</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>RATES (REG/OT)</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>REG HRS</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>OT HRS</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>LEAVE HRS</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {topEmployees.map((row) => (
                            <TableRow key={row.id} hover>
                                <TableCell sx={{ py: 2 }}>
                                    <Stack direction="row" spacing={1.5} alignItems="center">
                                        <Avatar src={row.img} sx={{ width: 32, height: 32 }} />
                                        <Box>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>{row.name}</Typography>
                                            <Typography variant="caption" color="textSecondary">{row.department}</Typography>
                                        </Box>
                                    </Stack>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="caption" display="block" sx={{ fontWeight: 700 }}>{row.regRate} /hr</Typography>
                                    <Typography variant="caption" color="textSecondary" sx={{ fontWeight: 600 }}>{row.otRate} /ot</Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>{row.regHrs.toFixed(1)}</Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 600, color: row.otHrs > 0 ? '#f59e0b' : 'inherit' }}>
                                        {row.otHrs.toFixed(1)}
                                    </Typography>
                                </TableCell>
                                <TableCell>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 600, color: row.leaveHrs > 0 ? '#3b82f6' : 'inherit' }}>
                                        {row.leaveHrs}
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
};

export default EmployeeCostTable;
