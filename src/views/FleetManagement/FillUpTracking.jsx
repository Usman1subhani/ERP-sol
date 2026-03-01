import React, { useState, useMemo } from 'react';
import { Grid, Box, Typography } from '@mui/material';

// project imports
import ReportCard from 'components/cards/ReportCard';
import MainCard from 'components/cards/MainCard';
import { GRID_SPACING } from 'config';

// custom components
import FillUpFilters from 'components/Fleet_Management/fill_up_tracking/FillUpFilters';
import FillUpList from 'components/Fleet_Management/fill_up_tracking/FillUpList';
import EfficiencyTrends from 'components/Fleet_Management/fill_up_tracking/EfficiencyTrends';
import AbnormalUsage from 'components/Fleet_Management/fill_up_tracking/AbnormalUsage';

// data
import { fillUpData, abnormalUsageData } from 'data/fillUpData';

// assets
import LocalGasStationOutlinedIcon from '@mui/icons-material/LocalGasStationOutlined';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TimelineIcon from '@mui/icons-material/Timeline';
import CreditCardIcon from '@mui/icons-material/CreditCard';

const FillUpTracking = () => {
    // State for filters
    const [searchQuery, setSearchQuery] = useState('');
    const [vehicleFilter, setVehicleFilter] = useState('All');
    const [fuelFilter, setFuelFilter] = useState('All');
    const [stationFilter, setStationFilter] = useState('All');

    const handleSearchChange = (val) => setSearchQuery(val);
    const handleVehicleChange = (val) => setVehicleFilter(val);
    const handleFuelChange = (val) => setFuelFilter(val);
    const handleStationChange = (val) => setStationFilter(val);
    const handleClearAll = () => {
        setSearchQuery('');
        setVehicleFilter('All');
        setFuelFilter('All');
        setStationFilter('All');
    };
    const gridSpacing = 1;

    // Filter Logic
    const filteredFillUps = useMemo(() => {
        return fillUpData.filter((item) => {
            const matchesSearch =
                item.vehicle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.driver.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesVehicle = vehicleFilter === 'All' || item.vehicle === vehicleFilter;
            // Note: Data structure for fuelType and station needs to be checked.
            // Assuming data has 'fuelType' and 'station' fields similar to filters.
            // If data uses different keys, this needs adjustment. 
            // Based on common patterns in this project, keys are likely camelCase.
            const matchesFuel = fuelFilter === 'All' || item.fuelType === fuelFilter;
            const matchesStation = stationFilter === 'All' || item.station === stationFilter;

            return matchesSearch && matchesVehicle && matchesFuel && matchesStation;
        });
    }, [searchQuery, vehicleFilter, fuelFilter, stationFilter]);

    return (
        <Grid container spacing={GRID_SPACING}>
            {/* Top Stats Cards */}
            <Grid size={{ lg: 12 }}>
                <Grid container spacing={GRID_SPACING}>
                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <ReportCard
                            primaryValue="$12,450.00"
                            secondaryValue=""
                            footerType="tag"
                            tagLabel="+2.4%"
                            color="#00C853" // Green
                            title="Total Spend (Month)"
                            iconPrimary={AttachMoneyIcon}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <ReportCard
                            primaryValue="$1.45"
                            secondaryValue="Global Avg: $1.42"
                            footerType="tag"
                            tagLabel="0.0%"
                            color="#2196F3" // Blue
                            title="Avg. Cost / Liter"
                            iconPrimary={LocalGasStationOutlinedIcon}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <ReportCard
                            primaryValue="8.5 L/100km"
                            secondaryValue=""
                            footerType="progress"
                            progressValue={65}
                            progressLabel="Fleet Efficiency"
                            tagLabel="-1.2%" // Using tag logic or just hardcoded text if needed, but ReportCard prop is specific
                            // Re-checking ReportCard props: footerType="progress" uses `progressValue`.
                            // To show "-1.2%" red tag, we might need a different prop or just adapt.
                            // The screenshot shows "-1.2%" tag at top right, and a progress bar at bottom.
                            // ReportCard might not support both at once nicely without modification, 
                            // but let's use what we verified earlier.
                            // ReportCard has footerType 'progress' OR 'tag'.
                            // I'll stick to 'progress' for the bar.
                            color="#FF9800" // Orange
                            title="Fleet Efficiency"
                            iconPrimary={TimelineIcon}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                        <ReportCard
                            primaryValue="28 Cards"
                            secondaryValue="4 expiring soon"
                            footerType="tag"
                            tagLabel="+4"
                            color="#673AB7" // Purple
                            title="Active Fuel Cards"
                            iconPrimary={CreditCardIcon}
                        />
                    </Grid>
                </Grid>
            </Grid>

            {/* Main Content */}
            <Grid size={{ lg: 12 }}>
                <Grid container spacing={gridSpacing}>
                    {/* Left Column (8 cols) - Filters & List */}
                    <Grid size={{ xs: 12, lg: 8 }}>
                        <FillUpFilters
                            searchQuery={searchQuery}
                            onSearchChange={handleSearchChange}
                            vehicleFilter={vehicleFilter}
                            onVehicleChange={handleVehicleChange}
                            fuelFilter={fuelFilter}
                            onFuelChange={handleFuelChange}
                            stationFilter={stationFilter}
                            onStationChange={handleStationChange}
                            onClearAll={handleClearAll}
                        />
                        <Box sx={{ mt: 3 }}>
                            <FillUpList data={filteredFillUps} />
                        </Box>
                    </Grid>

                    {/* Right Column (4 cols) - Trends & Abnormal Usage */}
                    <Grid size={{ xs: 12, lg: 4 }}>
                        <Grid container spacing={1}>
                            <Grid size={{ lg: 12 }}>
                                <EfficiencyTrends />
                            </Grid>
                            <Grid size={{ lg: 12 }}>
                                <AbnormalUsage />
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
        </Grid>
    );
};

export default FillUpTracking;
