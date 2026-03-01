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

const FuelCardFilter = ({
    searchQuery,
    onSearchChange,
    provider,
    onProviderChange,
    status,
    onStatusChange,
    onAddCard
}) => {
    const theme = useTheme();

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
                    placeholder="Search by Card ID, Driver, or Vehicle..."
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
                        value={provider}
                        onChange={(e) => onProviderChange(e.target.value)}
                        size="small"
                        displayEmpty
                        sx={{
                            minWidth: 120,
                            bgcolor: '#f5f5f5',
                            borderRadius: '8px',
                            '& .MuiSelect-select': { py: 1 },
                        }}
                    >
                        <MenuItem value="All">Provider: All</MenuItem>
                        <MenuItem value="Shell">Shell</MenuItem>
                        <MenuItem value="BP">BP</MenuItem>
                        <MenuItem value="Total">Total</MenuItem>
                    </Select>

                    <Select
                        value={status}
                        onChange={(e) => onStatusChange(e.target.value)}
                        size="small"
                        displayEmpty
                        sx={{
                            minWidth: 120,
                            bgcolor: '#f5f5f5',
                            borderRadius: '8px',
                            '& .MuiSelect-select': { py: 1 },
                        }}
                    >
                        <MenuItem value="All">Status: All</MenuItem>
                        <MenuItem value="Active">Active</MenuItem>
                        <MenuItem value="Blocked">Blocked</MenuItem>
                        <MenuItem value="Expiring">Expiring</MenuItem>
                    </Select>

                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={onAddCard}
                        sx={{
                            textTransform: 'none',
                            borderRadius: '8px',
                            bgcolor: theme.palette.primary.main,
                            '&:hover': { bgcolor: theme.palette.primary.dark },
                        }}
                    >
                        Add Card
                    </Button>
                </Stack>
            </Stack>
        </Box>
    );
};

FuelCardFilter.propTypes = {
    searchQuery: PropTypes.string,
    onSearchChange: PropTypes.func,
    provider: PropTypes.string,
    onProviderChange: PropTypes.func,
    status: PropTypes.string,
    onStatusChange: PropTypes.func,
    onAddCard: PropTypes.func
};

export default FuelCardFilter;
