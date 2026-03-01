
import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Stack from '@mui/material/Stack';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Select from '@mui/material/Select'; // Added
import MenuItem from '@mui/material/MenuItem'; // Added

// icons
import SearchIcon from '@mui/icons-material/Search';
import ViewListIcon from '@mui/icons-material/ViewList';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const AttendanceFilterBar = ({
    view,
    onViewChange,
    searchQuery,
    onSearchChange,
    currentDate,
    onDateChange
}) => {
    const theme = useTheme();

    return (
        <Box sx={{ bgcolor: 'white', p: 2, borderRadius: 2, mb: 3 }}>
            <Stack
                direction={{ xs: 'column', md: 'row' }}
                justifyContent="space-between"
                alignItems="center"
                spacing={2}
            >
                {/* Left: View Toggle & Date Nav */}
                <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
                    <ButtonGroup variant="outlined" sx={{ borderRadius: 2 }}>
                        <Button
                            startIcon={<ViewListIcon />}
                            variant={view === 'daily' ? 'contained' : 'outlined'}
                            onClick={() => onViewChange('daily')}
                            sx={{ textTransform: 'none' }}
                        >
                            Daily
                        </Button>
                        <Button
                            startIcon={<CalendarTodayIcon />}
                            variant={view === 'monthly' ? 'contained' : 'outlined'}
                            onClick={() => onViewChange('monthly')}
                            sx={{ textTransform: 'none' }}
                        >
                            Monthly
                        </Button>
                    </ButtonGroup>



                </Stack>

                {/* Right: Search & Filters */}
                <Stack direction="row" spacing={2} alignItems="center" sx={{ width: { xs: '100%', md: 'auto' } }}>
                    <OutlinedInput
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search by name or ID"
                        size="small"
                        startAdornment={
                            <InputAdornment position="start">
                                <SearchIcon sx={{ color: 'grey.500' }} />
                            </InputAdornment>
                        }
                        sx={{ bgcolor: 'grey.50', borderRadius: 1, minWidth: 200 }}
                    />

                    <Stack direction="row" spacing={1} alignItems="center" sx={{ bgcolor: 'white', border: '1px solid', borderColor: 'grey.300', borderRadius: 1, px: 1, py: 0.5 }}>
                        <IconButton size="small" onClick={() => onDateChange('prev')}>
                            <ChevronLeftIcon fontSize="small" />
                        </IconButton>
                        <Typography variant="body2" sx={{ fontWeight: 600, minWidth: 100, textAlign: 'center' }}>
                            {currentDate}
                        </Typography>
                        <IconButton size="small" onClick={() => onDateChange('next')}>
                            <ChevronRightIcon fontSize="small" />
                        </IconButton>
                    </Stack>
                    {/* Replaced static button with functional-looking dropdowns for "Filters" */}
                    {/* <Select
                        size="small"
                        defaultValue="All"
                        displayEmpty
                        sx={{ minWidth: 100, bgcolor: 'grey.50', borderRadius: 1 }}
                    >
                        <MenuItem value="All">Dept: All</MenuItem>
                        <MenuItem value="Engineering">Engineering</MenuItem>
                        <MenuItem value="Sales">Sales</MenuItem>
                    </Select> */}
                    {/* <Select
                        size="small"
                        defaultValue="All"
                        displayEmpty
                        sx={{ minWidth: 100, bgcolor: 'grey.50', borderRadius: 1 }}
                    >
                        <MenuItem value="All">Status: All</MenuItem>
                        <MenuItem value="Present">Present</MenuItem>
                        <MenuItem value="Absent">Absent</MenuItem>
                    </Select> */}
                </Stack>
            </Stack>
        </Box>
    );
};

AttendanceFilterBar.propTypes = {
    view: PropTypes.oneOf(['daily', 'monthly']),
    onViewChange: PropTypes.func,
    searchQuery: PropTypes.string,
    onSearchChange: PropTypes.func,
    currentDate: PropTypes.string,
    onDateChange: PropTypes.func
};

export default AttendanceFilterBar;
