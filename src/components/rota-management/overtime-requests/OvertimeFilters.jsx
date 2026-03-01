
import React, { useState } from 'react';
import { Box, TextField, InputAdornment, Button, Popover, MenuItem, Typography, Stack } from '@mui/material';
import { Search, Calendar, Plus, Filter as FilterIcon } from 'lucide-react';

const OvertimeFilters = ({
    searchQuery,
    onSearchChange,
    statusFilter,
    onStatusChange,
    roleFilter,
    onRoleChange,
    onNewRequest
}) => {
    const [anchorEl, setAnchorEl] = useState(null);

    const handleFilterClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);
    const id = open ? 'simple-popover' : undefined;

    const [dateAnchorEl, setDateAnchorEl] = useState(null);

    const handleDateClick = (event) => {
        setDateAnchorEl(event.currentTarget);
    };

    const handleDateClose = () => {
        setDateAnchorEl(null);
    };

    const dateOpen = Boolean(dateAnchorEl);
    const dateId = dateOpen ? 'date-popover' : undefined;

    return (
        <Box sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
            width: '100%'
        }}>
            {/* Left: Search */}
            <TextField
                placeholder="Search requests..."
                size="small"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                InputProps={{
                    startAdornment: (
                        <InputAdornment position="start">
                            <Search size={20} color="#64748B" />
                        </InputAdornment>
                    ),
                    sx: { bgcolor: '#F8FAFC', borderRadius: 2, '& fieldset': { border: 'none' } } // Light grey, no border
                }}
                sx={{ minWidth: 300 }}
            />

            {/* Right: Actions */}
            <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                    variant="outlined"
                    startIcon={<FilterIcon size={18} />}
                    onClick={handleFilterClick}
                    sx={{
                        textTransform: 'none',
                        color: 'text.primary',
                        borderColor: 'divider',
                        borderRadius: 2,
                        '&:hover': { borderColor: 'text.primary', color: 'text.primary' }
                    }}
                >
                    Filter
                </Button>

                <Button
                    variant="outlined"
                    startIcon={<Calendar size={18} />}
                    onClick={handleDateClick}
                    sx={{
                        textTransform: 'none',
                        color: 'text.primary',
                        borderColor: 'divider',
                        borderRadius: 2,
                        '&:hover': { borderColor: 'text.primary', color: 'text.primary' }
                    }}
                >
                    Date
                </Button>

                {/* <Button
                    variant="contained"
                    startIcon={<Plus size={18} />}
                    onClick={onNewRequest}
                    sx={{
                        textTransform: 'none',
                        borderRadius: 2,
                        boxShadow: 'none',
                        fontWeight: 600
                    }}
                >
                    New Request
                </Button> */}
            </Box>

            {/* Filter Popover */}
            <Popover
                id={id}
                open={open}
                anchorEl={anchorEl}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                PaperProps={{
                    sx: { p: 2, width: 250, borderRadius: 2 }
                }}
            >
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>Filter Requests</Typography>
                <Stack spacing={2}>
                    <TextField
                        select
                        value={statusFilter}
                        onChange={(e) => onStatusChange(e.target.value)}
                        size="small"
                        label="Status"
                        fullWidth
                    >
                        <MenuItem value="all">All Status</MenuItem>
                        <MenuItem value="approved">Approved</MenuItem>
                        <MenuItem value="pending">Pending</MenuItem>
                        <MenuItem value="denied">Denied</MenuItem>
                    </TextField>

                    <TextField
                        select
                        value={roleFilter}
                        onChange={(e) => onRoleChange(e.target.value)}
                        size="small"
                        label="Role"
                        fullWidth
                    >
                        <MenuItem value="all">All Roles</MenuItem>
                        {/* Assuming roles are passed or static as per previous code */}
                        <MenuItem value="Technician">Technician</MenuItem>
                        <MenuItem value="Shift Supervisor">Shift Supervisor</MenuItem>
                        <MenuItem value="Floor Manager">Floor Manager</MenuItem>
                        <MenuItem value="Lead Technician">Lead Technician</MenuItem>
                        <MenuItem value="Operator">Operator</MenuItem>
                        <MenuItem value="Quality Assurance">Quality Assurance</MenuItem>
                    </TextField>
                </Stack>
            </Popover>

            {/* Date Popover */}
            <Popover
                id={dateId}
                open={dateOpen}
                anchorEl={dateAnchorEl}
                onClose={handleDateClose}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                }}
                PaperProps={{
                    sx: { p: 2, width: 300, borderRadius: 2 }
                }}
            >
                <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>Filter by Date</Typography>
                <Stack spacing={2}>
                    <TextField
                        type="date"
                        label="Start Date"
                        InputLabelProps={{ shrink: true }}
                        size="small"
                        fullWidth
                    />
                    <TextField
                        type="date"
                        label="End Date"
                        InputLabelProps={{ shrink: true }}
                        size="small"
                        fullWidth
                    />
                    <Button variant="contained" size="small" onClick={handleDateClose}>Apply</Button>
                </Stack>
            </Popover>

        </Box>
    );
};

export default OvertimeFilters;
