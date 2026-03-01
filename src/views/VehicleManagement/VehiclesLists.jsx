import { useState, useMemo } from 'react';
import dayjs from 'dayjs';

// material-ui
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';

// project imports
import VehicleTable from '../../components/vehicle-management/vehicle-list/VehicleTable';
import VehicleFilterBar from '../../components/vehicle-management/vehicle-list/VehicleFilterBar';
// import VehicleHeader from 'components/vehicle-management/vehicles-details/VehicleHeader';
import VehicleDetails from './VehicleDetails';
import { GRID_SPACING } from 'config';

// data
import VEHICLES from 'data/vehicles';

// ==============================|| VEHICLE MANAGEMENT ||============================== //

import AddVehicleDialog from '../../components/vehicle-management/vehicle-list/AddVehicleDialog';

const VehiclesLists = () => {
    const theme = useTheme();
    const [vehiclesList, setVehiclesList] = useState(VEHICLES);
    const [selectedVehicle, setSelectedVehicle] = useState(null);
    const [showDetails, setShowDetails] = useState(false);
    const [openAddDialog, setOpenAddDialog] = useState(false);

    // Filter States
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');

    const handleVehicleSelect = (vehicle) => {
        setSelectedVehicle(vehicle);
        setShowDetails(true);
    };

    const handleBackToList = () => {
        setShowDetails(false);
        setSelectedVehicle(null);
    };

    const handleAddVehicle = () => {
        setOpenAddDialog(true);
    };

    const handleCloseAddDialog = () => {
        setOpenAddDialog(false);
    };

    const handleSaveVehicle = (newVehicleData) => {
        // Format dates from Dayjs objects to strings
        const formattedVehicleData = {
            ...newVehicleData,
            basicInfo: {
                ...newVehicleData.basicInfo,
                year: newVehicleData.basicInfo.year ? dayjs(newVehicleData.basicInfo.year).format('YYYY') : ''
            },
            ownership: {
                ...newVehicleData.ownership,
                purchaseDate: newVehicleData.ownership.purchaseDate ? dayjs(newVehicleData.ownership.purchaseDate).format('MMM D, YYYY') : '',
                registrationExpiry: newVehicleData.ownership.registrationExpiry ? dayjs(newVehicleData.ownership.registrationExpiry).format('MMM D, YYYY') : ''
            }
        };

        const newVehicle = {
            id: `V-${1010 + vehiclesList.length + 1}`,
            ...formattedVehicleData,
            img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=600&auto=format&fit=crop', // Default image
            maintenanceHistory: [],
            inspections: [],
            serviceHistory: [],
            documents: []
        };
        setVehiclesList(prev => [newVehicle, ...prev]);
        handleCloseAddDialog();
    };

    // Filter Logic
    const filteredVehicles = useMemo(() => {
        return vehiclesList.filter(v => {
            const matchesSearch =
                v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                v.registration.toLowerCase().includes(searchQuery.toLowerCase()) ||
                v.assignedDriver.name.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesType = typeFilter === 'All' || v.type === typeFilter;
            const matchesStatus = statusFilter === 'All' || v.status === statusFilter;

            return matchesSearch && matchesType && matchesStatus;
        });
    }, [searchQuery, typeFilter, statusFilter, vehiclesList]);

    if (showDetails && selectedVehicle) {
        return <VehicleDetails vehicle={selectedVehicle} onBack={handleBackToList} />;
    }

    return (
        <Grid container spacing={GRID_SPACING}>
            {/* <Grid size={{ xs: 12 }}>
                <Box sx={{ mb: 3 }}>
                    <Typography variant="caption" color="textSecondary">
                        Vehicle Management &gt; Vehicle List
                    </Typography>
                    <Typography variant="h3" sx={{ mt: 1, fontWeight: 700 }}>
                        Vehicle List
                    </Typography>
                </Box>
            </Grid> */}

            {/* Filter Bar */}
            <Grid size={{ xs: 12 }}>
                <VehicleFilterBar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    type={typeFilter}
                    onTypeChange={setTypeFilter}
                    status={statusFilter}
                    onStatusChange={setStatusFilter}
                    onAddVehicle={handleAddVehicle}
                />
            </Grid>

            {/* Table Section - 12 col space per requirement */}
            <Grid size={{ xs: 12 }}>
                <Paper sx={{ width: '100%', mb: 2, borderRadius: 2, overflow: 'hidden' }}>
                    <VehicleTable
                        vehicles={filteredVehicles}
                        onSelectVehicle={handleVehicleSelect}
                        selectedVehicleId={selectedVehicle?.id}
                    />
                </Paper>
            </Grid>

            {/* Add Vehicle Dialog */}
            <AddVehicleDialog
                open={openAddDialog}
                onClose={handleCloseAddDialog}
                onSave={handleSaveVehicle}
            />
        </Grid>
    );
};

export default VehiclesLists;
