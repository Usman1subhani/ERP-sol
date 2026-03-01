import PropTypes from 'prop-types';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import SearchIcon from '@mui/icons-material/Search';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import CloseIcon from '@mui/icons-material/Close';

const FillUpFilters = ({
    searchQuery,
    onSearchChange,
    onDateChange,
    vehicleFilter,
    onVehicleChange,
    fuelFilter,
    onFuelChange,
    stationFilter,
    onStationChange,
    onClearAll
}) => {
    const theme = useTheme();

    return (
        <Box
            sx={{
                bgcolor: 'white',
                p: 2,
                borderRadius: 2,
                boxShadow: 1,
                mb: 3
            }}
        >
            <Stack
                direction="row"
                spacing={2}
                alignItems="center"
                justifyContent="space-between"
                flexWrap="wrap"
                useFlexGap
                sx={{ gap: 2 }}
            >
                {/* Search Bar */}
                <OutlinedInput
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search vehicle, driver..."
                    size="small"
                    startAdornment={
                        <InputAdornment position="start">
                            <SearchIcon sx={{ color: 'grey.600' }} />
                        </InputAdornment>
                    }
                    sx={{
                        bgcolor: '#f5f5f5',
                        borderRadius: '8px',
                        minWidth: 250,
                        flexGrow: 1,
                        '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                        py: 0.5,
                    }}
                />

                {/* Filters */}
                <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" sx={{ gap: 1 }}>
                    {/* Date Picker (Mock) */}
                    <Button
                        startIcon={<CalendarTodayIcon />}
                        variant="outlined"
                        onClick={onDateChange}
                        sx={{
                            color: 'text.primary',
                            borderColor: 'divider',
                            bgcolor: '#f5f5f5',
                            border: 'none',
                            borderRadius: '8px',
                            textTransform: 'none',
                            height: 40
                        }}
                    >
                        This Month
                    </Button>

                    {/* <Select
                        value={vehicleFilter}
                        onChange={(e) => onVehicleChange(e.target.value)}
                        size="small"
                        displayEmpty
                        sx={{
                            minWidth: 120,
                            bgcolor: '#f5f5f5',
                            borderRadius: '8px',
                            '& .MuiSelect-select': { py: 1 },
                            border: 'none',
                            '& fieldset': { border: 'none' }
                        }}
                    >
                        <MenuItem value="All">Vehicle: All</MenuItem>
                        <MenuItem value="Ford Transit">Ford Transit</MenuItem>
                        <MenuItem value="Merc Sprinter">Merc Sprinter</MenuItem>
                        <MenuItem value="Toyota Camry">Toyota Camry</MenuItem>
                    </Select> */}

                    {/* <Select
                        value={fuelFilter}
                        onChange={(e) => onFuelChange(e.target.value)}
                        size="small"
                        displayEmpty
                        sx={{
                            minWidth: 120,
                            bgcolor: '#f5f5f5',
                            borderRadius: '8px',
                            '& .MuiSelect-select': { py: 1 },
                            border: 'none',
                            '& fieldset': { border: 'none' }
                        }}
                    >
                        <MenuItem value="All">Fuel: Diesel</MenuItem>
                        <MenuItem value="Diesel">Diesel</MenuItem>
                        <MenuItem value="Petrol">Petrol</MenuItem>
                    </Select> */}

                    {/* <Select
                        value={stationFilter}
                        onChange={(e) => onStationChange(e.target.value)}
                        size="small"
                        displayEmpty
                        sx={{
                            minWidth: 120,
                            bgcolor: '#f5f5f5',
                            borderRadius: '8px',
                            '& .MuiSelect-select': { py: 1 },
                            border: 'none',
                            '& fieldset': { border: 'none' }
                        }}
                    >
                        <MenuItem value="All">Station: All</MenuItem>
                        <MenuItem value="Shell">Shell</MenuItem>
                        <MenuItem value="BP">BP</MenuItem>
                        <MenuItem value="Chevron">Chevron</MenuItem>
                    </Select> */}

                    {/* <Button
                        onClick={onClearAll}
                        sx={{
                            textTransform: 'none',
                            color: 'primary.main',
                            fontWeight: 600
                        }}
                    >
                        Clear All
                    </Button> */}
                </Stack>
            </Stack>
        </Box>
    );
};

FillUpFilters.propTypes = {
    searchQuery: PropTypes.string,
    onSearchChange: PropTypes.func,
    onDateChange: PropTypes.func,
    vehicleFilter: PropTypes.string,
    onVehicleChange: PropTypes.func,
    fuelFilter: PropTypes.string,
    onFuelChange: PropTypes.func,
    stationFilter: PropTypes.string,
    onStationChange: PropTypes.func,
    onClearAll: PropTypes.func
};

export default FillUpFilters;
