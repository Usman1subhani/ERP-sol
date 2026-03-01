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

const EmployeeFilterBar = ({
    searchQuery,
    onSearchChange,
    department,
    onDepartmentChange,
    status,
    onStatusChange,
    role,
    onRoleChange,
    onAddEmployee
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
                    placeholder="Search by name, ID, or role..."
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
                        value={department}
                        onChange={(e) => onDepartmentChange(e.target.value)}
                        size="small"
                        displayEmpty
                        sx={{
                            minWidth: 100,
                            bgcolor: '#f5f5f5',
                            borderRadius: '8px',
                            '& .MuiSelect-select': { py: 1 },
                        }}
                    >
                        <MenuItem value="All">Dept: All</MenuItem>
                        <MenuItem value="Engineering">Engineering</MenuItem>
                        <MenuItem value="Sales">Sales</MenuItem>
                        <MenuItem value="Marketing">Marketing</MenuItem>
                        <MenuItem value="HR">HR</MenuItem>
                        <MenuItem value="Product & Design">Product & Design</MenuItem>
                        <MenuItem value="Finance">Finance</MenuItem>
                        <MenuItem value="IT Support">IT Support</MenuItem>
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
                        <MenuItem value="On Leave">On Leave</MenuItem>
                        <MenuItem value="Terminated">Terminated</MenuItem>
                    </Select>

                    <Select
                        value={role}
                        onChange={(e) => onRoleChange(e.target.value)}
                        size="small"
                        displayEmpty
                        sx={{
                            minWidth: 100,
                            bgcolor: '#f5f5f5',
                            borderRadius: '8px',
                            '& .MuiSelect-select': { py: 1 },
                        }}
                    >
                        <MenuItem value="All">Role: All</MenuItem>
                        <MenuItem value="Manager">Manager</MenuItem>
                        <MenuItem value="Developer">Developer</MenuItem>
                        <MenuItem value="Designer">Designer</MenuItem>
                    </Select>

                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={onAddEmployee}
                        sx={{
                            textTransform: 'none',
                            borderRadius: '8px',
                            bgcolor: theme.palette.primary.main,
                            '&:hover': { bgcolor: theme.palette.primary.dark },
                        }}
                    >
                        Add Employee
                    </Button>
                </Stack>
            </Stack>
        </Box>
    );
};

EmployeeFilterBar.propTypes = {
    searchQuery: PropTypes.string,
    onSearchChange: PropTypes.func,
    department: PropTypes.string,
    onDepartmentChange: PropTypes.func,
    status: PropTypes.string,
    onStatusChange: PropTypes.func,
    role: PropTypes.string,
    onRoleChange: PropTypes.func,
    onAddEmployee: PropTypes.func
};

export default EmployeeFilterBar;
