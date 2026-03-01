import React from 'react';
import {
    Box,
    Stack,
    OutlinedInput,
    InputAdornment,
    Select,
    MenuItem,
    Button
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import AddIcon from '@mui/icons-material/Add';

const SalarySlipFilterBar = ({
    searchQuery,
    onSearchChange,
    month,
    onMonthChange,
    year,
    onYearChange,
    department,
    onDepartmentChange
}) => {
    return (
        <Box sx={{ bgcolor: 'white', p: 2, borderRadius: 2, mb: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                <Stack direction="row" spacing={1.5}>
                    {/* <Select
                        value={month}
                        onChange={(e) => onMonthChange(e.target.value)}
                        size="small"
                        sx={{ minWidth: 120, bgcolor: '#f8fafc', '& .MuiOutlinedInput-notchedOutline': { border: 'none' }, borderRadius: 2 }}
                    >
                        <MenuItem value="October">October</MenuItem>
                        <MenuItem value="September">September</MenuItem>
                    </Select> */}
                    {/* <Select
                        value={year}
                        onChange={(e) => onYearChange(e.target.value)}
                        size="small"
                        sx={{ minWidth: 100, bgcolor: '#f8fafc', '& .MuiOutlinedInput-notchedOutline': { border: 'none' }, borderRadius: 2 }}
                    >
                        <MenuItem value="2023">2023</MenuItem>
                        <MenuItem value="2024">2024</MenuItem>
                    </Select> */}
                    <Select
                        value={department}
                        onChange={(e) => onDepartmentChange(e.target.value)}
                        size="small"
                        sx={{ minWidth: 160, bgcolor: '#f8fafc', '& .MuiOutlinedInput-notchedOutline': { border: 'none' }, borderRadius: 2 }}
                    >
                        <MenuItem value="All">All Departments</MenuItem>
                        <MenuItem value="Engineering">Engineering</MenuItem>
                        <MenuItem value="Marketing">Marketing</MenuItem>
                    </Select>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="center" flex={1} justifyContent="flex-end">
                    <OutlinedInput
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search by name or ID..."
                        size="small"
                        sx={{ width: 300, bgcolor: '#f8fafc', '& .MuiOutlinedInput-notchedOutline': { border: 'none' }, borderRadius: 2 }}
                        startAdornment={<InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>}
                    />
                    <Button variant="outlined" startIcon={<FileUploadOutlinedIcon />} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}>
                        Bulk Import
                    </Button>
                    <Button variant="contained" startIcon={<AddIcon />} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 700 }}>
                        Generate Bulk Payslips
                    </Button>
                </Stack>
            </Stack>
        </Box>
    );
};

export default SalarySlipFilterBar;
