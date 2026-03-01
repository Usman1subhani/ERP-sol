import React from 'react';
import { Box, Typography, Stack, Button, TextField, InputAdornment, Tabs, Tab } from '@mui/material';
import PersonAddOutlinedIcon from '@mui/icons-material/PersonAddOutlined';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';
import SearchIcon from '@mui/icons-material/Search';

const RoleHeader = ({ activeTab, onTabChange }) => {

    return (
        <Box sx={{ mb: 4 }}>
            {/* <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                <Box>
                    <Typography variant="caption" color="primary" fontWeight="bold">CONFIGURING ROLE</Typography>
                    <Typography variant="h3" fontWeight="bold" sx={{ mb: 1 }}>Administrator</Typography>
                    <Typography variant="body1" color="textSecondary">Unrestricted access across all operational modules.</Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button variant="outlined" startIcon={<PersonAddOutlinedIcon />} sx={{ textTransform: 'none' }}>
                        Assign Users
                    </Button>
                    <Button variant="contained" startIcon={<SaveOutlinedIcon />} sx={{ textTransform: 'none' }}>
                        Save Changes
                    </Button>
                </Stack>
            </Box> */}

            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={activeTab} onChange={onTabChange} aria-label="module tabs">
                    <Tab label="All Modules" />
                    <Tab label="Finance" />
                    <Tab label="Fleet" />
                    <Tab label="HR" />
                </Tabs>
                <TextField
                    placeholder="Search permissions..."
                    size="small"
                    sx={{ width: 250, mb: 1 }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon color="action" fontSize="small" />
                            </InputAdornment>
                        ),
                    }}
                />
            </Stack>
        </Box>
    );
};

export default RoleHeader;
