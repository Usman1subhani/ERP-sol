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

const ApplicantFilterBar = ({
    searchQuery,
    onSearchChange,
    status,
    onStatusChange,
    experience,
    onExperienceChange
}) => {
    const theme = useTheme();

    return (
        <Box sx={{ bgcolor: theme.palette.common.white, py: 2, px: 3, borderRadius: 2, mb: 3, border: '1px solid', borderColor: 'divider' }}>
            <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                <OutlinedInput
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by candidate name, ID or job role..."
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
                        value={status}
                        onChange={(e) => onStatusChange(e.target.value)}
                        size="small"
                        sx={{
                            minWidth: 160,
                            bgcolor: '#f8fafc',
                            '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                            borderRadius: 2
                        }}
                    >
                        <MenuItem value="All">All Status</MenuItem>
                        <MenuItem value="New">New</MenuItem>
                        <MenuItem value="Under Review">Under Review</MenuItem>
                        <MenuItem value="Interview">Interview</MenuItem>
                        <MenuItem value="Hired">Hired</MenuItem>
                        <MenuItem value="Rejected">Rejected</MenuItem>
                    </Select>

                    <Select
                        value={experience}
                        onChange={(e) => onExperienceChange(e.target.value)}
                        size="small"
                        sx={{
                            minWidth: 180,
                            bgcolor: '#f8fafc',
                            '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                            borderRadius: 2
                        }}
                    >
                        <MenuItem value="All">Experience Level: All</MenuItem>
                        <MenuItem value="0-2">0-2 Years</MenuItem>
                        <MenuItem value="3-5">3-5 Years</MenuItem>
                        <MenuItem value="5-8">5-8 Years</MenuItem>
                        <MenuItem value="8+">8+ Years</MenuItem>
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

export default ApplicantFilterBar;
