import PropTypes from 'prop-types';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputAdornment from '@mui/material/InputAdornment';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import IconButton from '@mui/material/IconButton';

// icons
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import FilterListIcon from '@mui/icons-material/FilterList';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ViewListIcon from '@mui/icons-material/ViewList';

const MaintenanceFilterBar = ({
    activeTab,
    onTabChange,
    searchQuery,
    onSearchChange
}) => {
    const theme = useTheme();

    return (
        <Box sx={{ p: 0.5, mb: 3 }}>
            <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={6}>
                    <Box sx={{ borderBottom: 0, borderColor: 'divider' }}>
                        <Tabs
                            value={activeTab}
                            onChange={(e, v) => onTabChange(v)}
                            aria-label="maintenance status tabs"
                            sx={{
                                '& .MuiTabs-indicator': { backgroundColor: theme.palette.primary.main, height: 3 },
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
                            <Tab label="All Requests" />
                            <Tab label="Scheduled" />
                            <Tab label="In Progress" />
                            <Tab label="Completed" />
                        </Tabs>
                    </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <OutlinedInput
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                            placeholder="Search by vehicle, vendor or ID..."
                            startAdornment={
                                <InputAdornment position="start">
                                    <SearchIcon color="disabled" />
                                </InputAdornment>
                            }
                            sx={{
                                width: { xs: '100%', md: 300 },
                                bgcolor: theme.palette.common.white,
                                borderRadius: 3,
                                '& .MuiOutlinedInput-notchedOutline': { borderColor: theme.palette.divider }
                            }}
                        />
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};

MaintenanceFilterBar.propTypes = {
    activeTab: PropTypes.number,
    onTabChange: PropTypes.func,
    searchQuery: PropTypes.string,
    onSearchChange: PropTypes.func
};

export default MaintenanceFilterBar;
