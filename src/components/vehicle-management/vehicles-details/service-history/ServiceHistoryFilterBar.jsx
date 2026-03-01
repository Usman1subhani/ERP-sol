import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import {
    Box,
    FormControl,
    MenuItem,
    OutlinedInput,
    Select,
    Stack,
    Typography,
    InputAdornment
} from '@mui/material';

// icons
import SearchIcon from '@mui/icons-material/Search';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import FilterListIcon from '@mui/icons-material/FilterList';

const ServiceHistoryFilterBar = ({ searchQuery, onSearchChange, timeRange, onTimeRangeChange, serviceType, onServiceTypeChange, totalRecords }) => {
    const theme = useTheme();

    return (
        <Stack
            direction={{ xs: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems={{ xs: 'stretch', md: 'center' }}
            spacing={2}
            sx={{ mb: 3 }}
        >
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ flexGrow: 1 }}>
                <OutlinedInput
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by vendor, parts..."
                    size="small"
                    startAdornment={
                        <InputAdornment position="start">
                            <SearchIcon sx={{ color: theme.palette.text.secondary, fontSize: 18 }} />
                        </InputAdornment>
                    }
                    sx={{
                        width: { xs: '100%', sm: 300 },
                        bgcolor: theme.palette.grey[50],
                        '& .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.divider },
                        '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.primary.light },
                        borderRadius: 2.5
                    }}
                />

                <FormControl size="small" sx={{ minWidth: 180 }}>
                    <Select
                        value={timeRange}
                        onChange={(e) => onTimeRangeChange(e.target.value)}
                        startAdornment={
                            <InputAdornment position="start">
                                <CalendarTodayIcon sx={{ color: theme.palette.text.secondary, fontSize: 16 }} />
                            </InputAdornment>
                        }
                        sx={{
                            bgcolor: theme.palette.grey[50],
                            borderRadius: 2.5,
                            '& .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.divider }
                        }}
                    >
                        <MenuItem value="12">Last 12 Months</MenuItem>
                        <MenuItem value="6">Last 6 Months</MenuItem>
                        <MenuItem value="24">Last 24 Months</MenuItem>
                        <MenuItem value="all">All Time</MenuItem>
                    </Select>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 180 }}>
                    <Select
                        value={serviceType}
                        onChange={(e) => onServiceTypeChange(e.target.value)}
                        startAdornment={
                            <InputAdornment position="start">
                                <FilterListIcon sx={{ color: theme.palette.text.secondary, fontSize: 16 }} />
                            </InputAdornment>
                        }
                        sx={{
                            bgcolor: theme.palette.grey[50],
                            borderRadius: 2.5,
                            '& .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.divider }
                        }}
                    >
                        <MenuItem value="All">All Service Types</MenuItem>
                        <MenuItem value="Routine">Routine Maintenance</MenuItem>
                        <MenuItem value="Repair">Repair</MenuItem>
                        <MenuItem value="Inspection">Inspection</MenuItem>
                        <MenuItem value="Other">Other</MenuItem>
                    </Select>
                </FormControl>
            </Stack>

            <Typography variant="body2" color="textSecondary" sx={{ fontWeight: 600 }}>
                Showing {totalRecords} records
            </Typography>
        </Stack>
    );
};

ServiceHistoryFilterBar.propTypes = {
    searchQuery: PropTypes.string,
    onSearchChange: PropTypes.func,
    timeRange: PropTypes.string,
    onTimeRangeChange: PropTypes.func,
    serviceType: PropTypes.string,
    onServiceTypeChange: PropTypes.func,
    totalRecords: PropTypes.number
};

export default ServiceHistoryFilterBar;
