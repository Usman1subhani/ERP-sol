import React from 'react';
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Stack,
    OutlinedInput,
    InputAdornment,
    Select,
    MenuItem,
    IconButton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';

const JobFilterBar = ({
    searchQuery,
    onSearchChange,
    department,
    onDepartmentChange,
    status,
    onStatusChange
}) => {
    const theme = useTheme();

    return (
        <Box sx={{ bgcolor: theme.palette.common.white, py: 2, px: 3, borderRadius: 2, mb: 3, border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                <OutlinedInput
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by job title, ID..."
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
                        <MenuItem value="All">All Departments</MenuItem>
                        <MenuItem value="Design">Design</MenuItem>
                        <MenuItem value="Marketing">Marketing</MenuItem>
                        <MenuItem value="Engineering">Engineering</MenuItem>
                        <MenuItem value="Sales">Sales</MenuItem>
                        <MenuItem value="Product">Product</MenuItem>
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
                        <MenuItem value="All">All Status</MenuItem>
                        <MenuItem value="Published">Published</MenuItem>
                        <MenuItem value="Draft">Draft</MenuItem>
                        <MenuItem value="Expiring">Expiring</MenuItem>
                        <MenuItem value="Closed">Closed</MenuItem>
                    </Select>

                    {/* <Stack direction="row" spacing={1}>
                        <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                            <FilterListIcon fontSize="small" />
                        </IconButton>
                        <IconButton size="small" sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
                            <FileDownloadOutlinedIcon fontSize="small" />
                        </IconButton>
                    </Stack> */}
                </Stack>
            </Stack>
        </Box>
    );
};

export default JobFilterBar;
