import React from 'react';
import { useTheme } from '@mui/material/styles';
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
import FlashOnIcon from '@mui/icons-material/FlashOn';

const SalaryFilterBar = ({
    searchQuery,
    onSearchChange,
    department,
    onDepartmentChange,
    status,
    onStatusChange,
    salaryType,
    onSalaryTypeChange
}) => {
    const theme = useTheme();

    return (
        <Box sx={{ bgcolor: theme.palette.common.white, py: 2, px: 3, borderRadius: 2, mb: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                <OutlinedInput
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by Employee Name, ID or Role"
                    size="small"
                    sx={{
                        width: 400,
                        bgcolor: '#f8fafc',
                        '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                        borderRadius: 2
                    }}
                    startAdornment={
                        <InputAdornment position="start">
                            <SearchIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                        </InputAdornment>
                    }
                />

                <Stack direction="row" spacing={1.5} alignItems="center">
                    <Select
                        value={department}
                        onChange={(e) => onDepartmentChange(e.target.value)}
                        size="small"
                        sx={{
                            minWidth: 160,
                            bgcolor: '#f8fafc',
                            '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                            borderRadius: 2
                        }}
                    >
                        <MenuItem value="All">Department: All</MenuItem>
                        <MenuItem value="Engineering">Engineering</MenuItem>
                        <MenuItem value="Product & Design">Product & Design</MenuItem>
                        <MenuItem value="Sales">Sales</MenuItem>
                        <MenuItem value="Marketing">Marketing</MenuItem>
                        <MenuItem value="Finance">Finance</MenuItem>
                        <MenuItem value="HR">HR</MenuItem>
                    </Select>

                    <Select
                        value={status}
                        onChange={(e) => onStatusChange(e.target.value)}
                        size="small"
                        sx={{
                            minWidth: 120,
                            bgcolor: '#f8fafc',
                            '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                            borderRadius: 2
                        }}
                    >
                        <MenuItem value="All">Status: All</MenuItem>
                        <MenuItem value="Active">Active</MenuItem>
                        <MenuItem value="On Leave">On Leave</MenuItem>
                        <MenuItem value="Probation">Probation</MenuItem>
                    </Select>

                    <Select
                        value={salaryType}
                        onChange={(e) => onSalaryTypeChange(e.target.value)}
                        size="small"
                        sx={{
                            minWidth: 120,
                            bgcolor: '#f8fafc',
                            '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                            borderRadius: 2
                        }}
                    >
                        <MenuItem value="All">Type: All</MenuItem>
                        <MenuItem value="Monthly">Monthly</MenuItem>
                        <MenuItem value="Hourly">Hourly</MenuItem>
                    </Select>
                </Stack>
            </Stack>
        </Box>
    );
};

export default SalaryFilterBar;
