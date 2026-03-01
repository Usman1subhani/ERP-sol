import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';

// icons
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';

const InspectionFilterBar = ({ activeTab, onTabChange, searchQuery, onSearchChange, typeFilter, onTypeChange }) => {
    const theme = useTheme();

    return (
        <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'stretch', md: 'center' }}
            spacing={2}
            sx={{ mb: 3 }}
        >
            <Tabs
                value={activeTab}
                onChange={(e, v) => onTabChange(v)}
                sx={{
                    '& .MuiTabs-indicator': { height: 3, borderRadius: '3px 3px 0 0' },
                    '& .MuiTab-root': {
                        textTransform: 'none',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        minWidth: 100,
                        color: theme.palette.text.secondary,
                        '&.Mui-selected': { color: theme.palette.primary.main }
                    }
                }}
            >
                <Tab label="All Inspections" />
                <Tab label="Pending" />
                <Tab label="Completed" />
                <Tab label="Defects Found" />
            </Tabs>

            <Box sx={{ flexGrow: 1 }} />

            <Stack direction="row" spacing={2} alignItems="center">
                <OutlinedInput
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search Vehicle, ID..."
                    startAdornment={
                        <InputAdornment position="start">
                            <SearchIcon sx={{ fontSize: 18, color: theme.palette.text.secondary }} />
                        </InputAdornment>
                    }
                    sx={{
                        width: { xs: '100%', md: 250 },
                        height: 40,
                        bgcolor: theme.palette.grey[50],
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.divider },
                        borderRadius: 2
                    }}
                />

                <FormControl size="small" sx={{ minWidth: 150 }}>
                    <Select
                        value={typeFilter}
                        onChange={(e) => onTypeChange(e.target.value)}
                        displayEmpty
                        startAdornment={
                            <InputAdornment position="start">
                                <FilterListIcon sx={{ fontSize: 18, color: theme.palette.text.secondary }} />
                            </InputAdornment>
                        }
                        sx={{
                            height: 40,
                            bgcolor: theme.palette.grey[50],
                            '& .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.divider },
                            fontWeight: 600,
                            borderRadius: 2
                        }}
                    >
                        <MenuItem value="All">Filter by Type</MenuItem>
                        <MenuItem value="Daily Safety Check">Daily Safety Check</MenuItem>
                        <MenuItem value="Annual Inspection">Annual Inspection</MenuItem>
                        <MenuItem value="Safety">Safety</MenuItem>
                        <MenuItem value="Pre-Trip Check">Pre-Trip Check</MenuItem>
                        <MenuItem value="Post-Trip Check">Post-Trip Check</MenuItem>
                    </Select>
                </FormControl>
            </Stack>
        </Stack>
    );
};

InspectionFilterBar.propTypes = {
    activeTab: PropTypes.number.isRequired,
    onTabChange: PropTypes.func.isRequired,
    searchQuery: PropTypes.string.isRequired,
    onSearchChange: PropTypes.func.isRequired,
    typeFilter: PropTypes.string.isRequired,
    onTypeChange: PropTypes.func.isRequired
};

export default InspectionFilterBar;
