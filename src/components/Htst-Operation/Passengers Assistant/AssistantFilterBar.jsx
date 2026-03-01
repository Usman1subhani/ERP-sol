import React from 'react';
import {
    Box,
    Stack,
    OutlinedInput,
    InputAdornment,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    IconButton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';

const AssistantFilterBar = ({
    searchQuery,
    onSearchChange,
    complianceFilter,
    onComplianceChange,
    statusFilter,
    onStatusChange
}) => {
    return (
        <Box sx={{ bgcolor: 'white', p: 2, borderRadius: 2, mb: 3, border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" spacing={2} alignItems="center">
                <OutlinedInput
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search PAs by name, ID or status..."
                    size="small"
                    sx={{
                        flexGrow: 1,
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

                <Stack direction="row" spacing={2} sx={{ minWidth: 400 }}>
                    <FormControl size="small" sx={{ minWidth: 160 }}>
                        <Select
                            value={complianceFilter}
                            onChange={(e) => onComplianceChange(e.target.value)}
                            displayEmpty
                            sx={{ borderRadius: 2, bgcolor: '#f8fafc', '& .MuiOutlinedInput-notchedOutline': { border: 'none' } }}
                        >
                            <MenuItem value="All">Compliance: All</MenuItem>
                            <MenuItem value="Compliant">Compliant</MenuItem>
                            <MenuItem value="Expiring Soon">Expiring Soon</MenuItem>
                            <MenuItem value="Non Compliant">Non Compliant</MenuItem>
                        </Select>
                    </FormControl>

                    <FormControl size="small" sx={{ minWidth: 140 }}>
                        <Select
                            value={statusFilter}
                            onChange={(e) => onStatusChange(e.target.value)}
                            displayEmpty
                            sx={{ borderRadius: 2, bgcolor: '#f8fafc', '& .MuiOutlinedInput-notchedOutline': { border: 'none' } }}
                        >
                            <MenuItem value="All">Status: All</MenuItem>
                            <MenuItem value="Active">Active</MenuItem>
                            <MenuItem value="On Leave">On Leave</MenuItem>
                            <MenuItem value="Off-duty">Off-duty</MenuItem>
                            <MenuItem value="Suspended">Suspended</MenuItem>
                        </Select>
                    </FormControl>

                    <IconButton sx={{ bgcolor: '#f8fafc', borderRadius: 2 }}>
                        <FilterListIcon fontSize="small" />
                    </IconButton>
                </Stack>
            </Stack>
        </Box>
    );
};

export default AssistantFilterBar;
