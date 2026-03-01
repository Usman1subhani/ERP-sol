import PropTypes from 'prop-types';
import { useState, useMemo } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

// project imports
import VehicleHeader from 'components/vehicle-management/vehicles-details/VehicleHeader';
import VehicleSidebar from 'components/vehicle-management/vehicles-details/VehicleSidebar';
import InfoSection from 'components/vehicle-management/vehicles-details/InfoSection';
import MaintenanceTable from 'components/vehicle-management/maintenance-tracking/MaintenanceTable';
import InspectionTable from 'components/vehicle-management/inspection-managment/InspectionTable';
import DocumentTable from 'components/vehicle-management/vehicle-documents/DocumentTable';
import ServiceHistoryStats from 'components/vehicle-management/vehicles-details/service-history/ServiceHistoryStats';
import ServiceHistoryFilterBar from 'components/vehicle-management/vehicles-details/service-history/ServiceHistoryFilterBar';
import ServiceHistoryTable from 'components/vehicle-management/vehicles-details/service-history/ServiceHistoryTable';
import { GRID_SPACING } from 'config';

// icons
import InfoTwoToneIcon from '@mui/icons-material/InfoTwoTone';
import SettingsInputComponentTwoToneIcon from '@mui/icons-material/SettingsInputComponentTwoTone';
import AssignmentTwoToneIcon from '@mui/icons-material/AssignmentTwoTone';
import EngineeringTwoToneIcon from '@mui/icons-material/EngineeringTwoTone';
import LocalCarWashTwoToneIcon from '@mui/icons-material/LocalCarWashTwoTone';
import DescriptionTwoToneIcon from '@mui/icons-material/DescriptionTwoTone';
import VisibilityTwoToneIcon from '@mui/icons-material/VisibilityTwoTone';
import AddIcon from '@mui/icons-material/Add';

const VehicleDetails = ({ vehicle, onBack }) => {
    const theme = useTheme();
    const [activeTab, setActiveTab] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [timeRange, setTimeRange] = useState('12');
    const [serviceType, setServiceType] = useState('All');

    const handleTabChange = (event, newValue) => {
        setActiveTab(newValue);
    };

    const combinedHistory = useMemo(() => {
        const history = [
            ...(vehicle.maintenanceHistory || []).map(m => ({ ...m, type: m.serviceType?.main || 'Other' })),
            ...(vehicle.inspections || []).map(i => ({ ...i, type: 'Inspection', cost: i.cost || 'Free' }))
        ];

        // Sort by date (descending)
        history.sort((a, b) => new Date(b.serviceDate || b.date) - new Date(a.serviceDate || a.date));

        // Filter by Search
        let filtered = history;
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(row =>
                (row.serviceType?.sub || '').toLowerCase().includes(query) ||
                (row.description || '').toLowerCase().includes(query) ||
                (row.vendor?.name || '').toLowerCase().includes(query) ||
                (row.inspector?.name || '').toLowerCase().includes(query)
            );
        }

        // Filter by Type
        if (serviceType !== 'All') {
            filtered = filtered.filter(row => row.type === serviceType);
        }

        return filtered;
    }, [vehicle, searchQuery, serviceType]);

    const serviceStats = useMemo(() => {
        const totalCostVal = (vehicle.maintenanceHistory || []).reduce((acc, curr) => {
            const cost = parseFloat(curr.cost?.replace('$', '').replace(',', '') || 0);
            return acc + cost;
        }, 0);

        const lastService = combinedHistory[0];
        const lastDate = lastService ? (lastService.serviceDate || lastService.date) : 'N/A';

        let daysAgo = '0 days ago';
        if (lastDate !== 'N/A') {
            const diff = Math.floor((new Date() - new Date(lastDate)) / (1000 * 60 * 60 * 24));
            daysAgo = `${diff} days ago`;
        }

        const scheduled = (vehicle.maintenanceHistory || []).find(m => m.status === 'Scheduled');

        return {
            totalCost: `$${totalCostVal.toLocaleString()}`,
            costTrend: '+12% vs last year',
            lastServiceDate: lastDate,
            lastServiceDays: daysAgo,
            odometer: vehicle.operational?.odometer || '0 mi',
            nextServiceDate: scheduled?.dueDate || 'Jan 12, 2024',
            nextServiceRemaining: scheduled ? 'Scheduled' : 'or 50,000 mi'
        };
    }, [vehicle, combinedHistory]);

    if (!vehicle) return null;

    return (
        <Box>
            <Button
                startIcon={<ArrowBackIcon />}
                onClick={onBack}
                sx={{ mb: 3, textTransform: 'none', color: theme.palette.text.secondary, fontWeight: 600, '&:hover': { color: theme.palette.primary.main } }}
            >
                Back to Vehicle List
            </Button>

            <Grid container spacing={3}>
                {/* 1. Header Section - 12 col */}
                <Grid size={{ xs: 12 }}>
                    <VehicleHeader vehicle={vehicle} />
                </Grid>

                {/* 2. Tabs Navigation */}
                <Grid size={{ xs: 12 }}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
                        <Tabs
                            value={activeTab}
                            onChange={handleTabChange}
                            aria-label="vehicle details tabs"
                            sx={{
                                '& .MuiTab-root': {
                                    textTransform: 'none',
                                    fontWeight: 700,
                                    fontSize: '0.9rem',
                                    minWidth: 120,
                                    color: theme.palette.text.secondary,
                                    '&.Mui-selected': { color: theme.palette.primary.main }
                                },
                                '& .MuiTabs-indicator': { height: 3, borderRadius: '3px 3px 0 0' }
                            }}
                        >
                            <Tab icon={<InfoTwoToneIcon sx={{ fontSize: 18 }} />} iconPosition="start" label="Overview" />
                            <Tab icon={<EngineeringTwoToneIcon sx={{ fontSize: 18 }} />} iconPosition="start" label="Maintenance Records" />
                            <Tab icon={<VisibilityTwoToneIcon sx={{ fontSize: 18 }} />} iconPosition="start" label="Inspections" />
                            <Tab icon={<LocalCarWashTwoToneIcon sx={{ fontSize: 18 }} />} iconPosition="start" label="Service History" />
                            <Tab icon={<DescriptionTwoToneIcon sx={{ fontSize: 18 }} />} iconPosition="start" label="Documents" />
                        </Tabs>
                    </Box>
                </Grid>

                {/* Main Content Sections */}
                {activeTab === 0 && (
                    <>
                        {/* 8 Col Main Section */}
                        <Grid size={{ xs: 12, md: 6, lg: 8 }}>
                            {/* 3. Basic Info - 3 items per row */}
                            <InfoSection
                                title="Basic Information"
                                icon={InfoTwoToneIcon}
                                data={vehicle.basicInfo || {}}
                                columns={3}
                            />

                            {/* 4. Engine & Fuel - 2 items per row */}
                            <InfoSection
                                title="Engine & Fuel"
                                icon={SettingsInputComponentTwoToneIcon}
                                data={vehicle.engineFuel || {}}
                                columns={2}
                            />

                            {/* 5. Registration & Ownership - 2 items per row */}
                            <InfoSection
                                title="Registration & Ownership"
                                icon={AssignmentTwoToneIcon}
                                data={{
                                    licensePlate: vehicle.ownership?.licensePlate,
                                    ownershipType: vehicle.ownership?.ownershipType,
                                    purchaseDate: vehicle.ownership?.purchaseDate,
                                    registrationExpiry: vehicle.ownership?.registrationExpiry,
                                    warrantyStatus: vehicle.ownership?.warrantyStatus,
                                    daysLeft: vehicle.ownership?.daysLeft
                                }}
                                columns={2}
                            />

                            {/* Recent Maintenance (Bottom section of 8 col)
                            <Box sx={{ mt: 3 }}>
                                <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>Recent Maintenance Activity</Typography>
                                <MaintenanceTable
                                    data={(vehicle.maintenanceHistory || []).slice(0, 3)}
                                    hideVehicle={true}
                                />
                            </Box> */}
                        </Grid>

                        {/* 6. Sidebar 4 Col */}
                        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
                            <VehicleSidebar vehicle={vehicle} />
                        </Grid>
                    </>
                )}

                {/* Full Width Table Tabs (12 Col) */}
                {activeTab === 1 && (
                    <Grid size={{ xs: 12 }}>
                        <Box sx={{ mb: 2 }}>
                            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>Maintenance History</Typography>
                            <MaintenanceTable
                                data={vehicle.maintenanceHistory || []}
                                hideVehicle={true}
                            />
                        </Box>
                    </Grid>
                )}

                {activeTab === 2 && (
                    <Grid size={{ xs: 12 }}>
                        <Box sx={{ mb: 2 }}>
                            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>Inspection History</Typography>
                            <InspectionTable
                                data={vehicle.inspections || []}
                                hideVehicle={true}
                                showActions={false}
                            />
                        </Box>
                    </Grid>
                )}

                {activeTab === 3 && (
                    <Grid size={{ xs: 12 }}>
                        {/* <Box sx={{ mb: 5 }}> */}
                        {/* <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                                <Typography variant="h3" sx={{ fontWeight: 800 }}>Service History</Typography>
                                <Button
                                    variant="contained"
                                    startIcon={<AddIcon />}
                                    sx={{ borderRadius: 2.5, textTransform: 'none', fontWeight: 700 }}
                                >
                                    Log Service
                                </Button>
                            </Stack> */}

                        <ServiceHistoryStats stats={serviceStats} />

                        <Box sx={{ bgcolor: theme.palette.common.white, borderRadius: 4, p: 3, border: '1px solid', borderColor: theme.palette.divider }}>
                            <ServiceHistoryFilterBar
                                searchQuery={searchQuery}
                                onSearchChange={setSearchQuery}
                                timeRange={timeRange}
                                onTimeRangeChange={setTimeRange}
                                serviceType={serviceType}
                                onServiceTypeChange={setServiceType}
                                totalRecords={combinedHistory.length}
                            />
                            <ServiceHistoryTable data={combinedHistory} />
                        </Box>
                        {/* </Box> */}
                    </Grid>
                )}

                {activeTab === 4 && (
                    <Grid size={{ xs: 12 }}>
                        <Box sx={{ mb: 2 }}>
                            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>Vehicle Documents</Typography>
                            <DocumentTable
                                data={vehicle.documents || []}
                                hideVehicle={true}
                                showActions={false}
                            />
                        </Box>
                    </Grid>
                )}
            </Grid>
        </Box>
    );
};

VehicleDetails.propTypes = {
    vehicle: PropTypes.object,
    onBack: PropTypes.func.isRequired
};

export default VehicleDetails;
