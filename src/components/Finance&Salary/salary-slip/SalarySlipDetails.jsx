import React from 'react';
import {
    Box,
    Typography,
    Stack,
    Avatar,
    Divider,
    IconButton,
    Button,
    Chip,
    Paper
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import PrintIcon from '@mui/icons-material/Print';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import SendIcon from '@mui/icons-material/Send';

const SalarySlipDetails = ({ employee, onClose }) => {
    if (!employee) return null;

    const SectionTitle = ({ children }) => (
        <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.secondary', mb: 2, display: 'block', letterSpacing: 1 }}>
            {children}
        </Typography>
    );

    const Row = ({ label, value, isTotal, isGross }) => (
        <Stack direction="row" justifyContent="space-between" sx={{ mb: 1.5 }}>
            <Typography variant="body2" sx={{ color: isTotal ? 'text.primary' : 'text.secondary', fontWeight: isTotal ? 800 : 500 }}>
                {label}
            </Typography>
            <Typography variant="subtitle2" sx={{
                fontWeight: 800,
                color: isGross ? '#10b981' : (isTotal && !isGross ? '#ef4444' : 'text.primary')
            }}>
                {value}
            </Typography>
        </Stack>
    );

    return (
        <Paper sx={{ height: 'calc(145vh - 10px)', display: 'flex', flexDirection: 'column', borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
            {/* Header */}
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h4" sx={{ fontWeight: 800 }}>Salary Slip Details</Typography>
                <Stack direction="row" spacing={1}>
                    <IconButton size="small"><PrintIcon fontSize="small" /></IconButton>
                    <IconButton size="small" onClick={onClose}><CloseIcon fontSize="small" /></IconButton>
                </Stack>
            </Box>

            <Box sx={{ p: 3, flex: 1, overflowY: 'auto' }}>
                {/* Profile Section */}
                <Stack alignItems="center" spacing={1} sx={{ mb: 4 }}>
                    <Avatar src={employee.img} sx={{ width: 80, height: 80, mb: 1, border: '4px solid #f8fafc' }} />
                    <Typography variant="h3" sx={{ fontWeight: 900 }}>{employee.name}</Typography>
                    <Typography variant="body2" color="textSecondary">{employee.id} • {employee.role}</Typography>
                    <Chip label={`Payslip ${employee.payPeriod}`} size="small" sx={{ bgcolor: '#ecfdf5', color: '#059669', fontWeight: 800, borderRadius: 1.5, mt: 1 }} />
                </Stack>

                {/* Earnings */}
                <SectionTitle>EARNINGS BREAKDOWN</SectionTitle>
                <Row label="Basic Salary" value={employee.basicSalary} />
                <Row label="House Rent Allowance" value={employee.hra} />
                <Row label="Performance Bonus" value={employee.perfBonus} />
                {employee.overtimeHours !== '-' && <Row label={`Overtime (${employee.overtimeHours})`} value={employee.overtimePay} />}
                <Divider sx={{ my: 2, borderStyle: 'dashed' }} />
                <Row label="Gross Earnings" value={employee.grossEarnings} isTotal isGross />

                {/* Deductions */}
                <Box sx={{ mt: 4 }}>
                    <SectionTitle>DEDUCTIONS BREAKDOWN</SectionTitle>
                    <Row label="Income Tax" value={employee.incomeTax} />
                    <Row label="Provident Fund" value={employee.providentFund} />
                    <Row label="Health Insurance" value={employee.healthInsurance} />
                    <Divider sx={{ my: 2, borderStyle: 'dashed' }} />
                    <Row label="Total Deductions" value={employee.totalDeductions} isTotal />
                </Box>

                {/* Net Salary */}
                <Box sx={{ mt: 4, bgcolor: '#f1f5f9', p: 3, borderRadius: 3 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Box>
                            <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block' }}>Net Salary Payable</Typography>
                            <Typography variant="h2" sx={{ fontWeight: 900, color: theme => theme.palette.primary.main }}>{employee.netPay}</Typography>
                        </Box>
                        <Box align="right">
                            <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block' }}>Paid on</Typography>
                            <Typography variant="caption" sx={{ fontWeight: 800 }}>Oct 31, 2023</Typography>
                        </Box>
                    </Stack>
                </Box>
            </Box>

            {/* Actions */}
            <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                <Stack direction="row" spacing={2}>
                    <Button fullWidth variant="outlined" startIcon={<FileDownloadIcon />} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700 }}>
                        Download PDF
                    </Button>
                    <Button fullWidth variant="contained" startIcon={<SendIcon />} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 800 }}>
                        Email Slip
                    </Button>
                </Stack>
            </Box>
        </Paper>
    );
};

export default SalarySlipDetails;
