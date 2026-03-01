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
import AddIcon from '@mui/icons-material/Add';

const VehicleFilterBar = ({
    searchQuery,
    onSearchChange,
    type,
    onTypeChange,
    status,
    onStatusChange,
    onAddVehicle
}) => {
    const theme = useTheme();

    const handleReset = () => {
        onSearchChange('');
        onTypeChange('All');
        onStatusChange('All');
    };

    return (
        <Box
            sx={{
                bgcolor: 'white',
                p: 2,
                borderRadius: 2,
                boxShadow: 1,
            }}
        >
            <Stack
                direction="row"
                spacing={2}
                alignItems="center"
                justifyContent="space-between"
                flexWrap="wrap"
            >
                {/* Left: Search Bar */}
                <OutlinedInput
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search by name, registration, or driver..."
                    size="small"
                    startAdornment={
                        <InputAdornment position="start">
                            <SearchIcon sx={{ color: 'grey.600' }} />
                        </InputAdornment>
                    }
                    sx={{
                        bgcolor: '#f5f5f5',
                        borderRadius: '8px',
                        minWidth: 300,
                        flex: 1,
                        '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                        py: 0.5,
                    }}
                />

                {/* Right: Filters & Add Button */}
                <Stack direction="row" spacing={1} alignItems="center">
                    <Select
                        value={status}
                        onChange={(e) => onStatusChange(e.target.value)}
                        size="small"
                        displayEmpty
                        sx={{
                            minWidth: 130,
                            bgcolor: '#f5f5f5',
                            borderRadius: '8px',
                            '& .MuiSelect-select': { py: 1 },
                        }}
                    >
                        <MenuItem value="All">All Statuses</MenuItem>
                        <MenuItem value="Active">Active</MenuItem>
                        <MenuItem value="In Service">In Service</MenuItem>
                        <MenuItem value="Idle">Idle</MenuItem>
                        <MenuItem value="Retired">Retired</MenuItem>
                    </Select>

                    <Select
                        value={type}
                        onChange={(e) => onTypeChange(e.target.value)}
                        size="small"
                        displayEmpty
                        sx={{
                            minWidth: 120,
                            bgcolor: '#f5f5f5',
                            borderRadius: '8px',
                            '& .MuiSelect-select': { py: 1 },
                        }}
                    >
                        <MenuItem value="All">All Types</MenuItem>
                        <MenuItem value="Hiace Van">Hiace Van</MenuItem>
                        <MenuItem value="Bolan Car">Bolan Car</MenuItem>
                        <MenuItem value="Bus">Bus</MenuItem>
                        <MenuItem value="School Bus">School Bus</MenuItem>
                    </Select>

                    <Button
                        size="small"
                        onClick={handleReset}
                        sx={{ color: 'grey.500', textTransform: 'none' }}
                    >
                        Reset
                    </Button>

                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={onAddVehicle}
                        sx={{
                            textTransform: 'none',
                            borderRadius: '8px',
                            bgcolor: theme.palette.primary.main,
                            '&:hover': { bgcolor: theme.palette.primary.dark },
                        }}
                    >
                        Add Vehicle
                    </Button>
                </Stack>
            </Stack>
        </Box>
    );
};

VehicleFilterBar.propTypes = {
    searchQuery: PropTypes.string,
    onSearchChange: PropTypes.func,
    type: PropTypes.string,
    onTypeChange: PropTypes.func,
    status: PropTypes.string,
    onStatusChange: PropTypes.func,
    onAddVehicle: PropTypes.func
};

export default VehicleFilterBar;
