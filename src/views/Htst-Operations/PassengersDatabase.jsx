import React, { useState, useMemo } from 'react';
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Typography,
    Stack,
    Button,
    Grid,
    Breadcrumbs,
    Link
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import FileUploadOutlinedIcon from '@mui/icons-material/FileUploadOutlined';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

// project imports
import PassengerStats from 'components/Htst-Operation/Passengers Database/PassengerStats';
import PassengerFilterBar from 'components/Htst-Operation/Passengers Database/PassengerFilterBar';
import PassengerTable from 'components/Htst-Operation/Passengers Database/PassengerTable';
import PassengerProfilePanel from 'components/Htst-Operation/Passengers Database/PassengerProfilePanel';
import { PASSENGERS_DATA } from 'components/Htst-Operation/Passengers Database/data/passengerData';

const PassengersDatabase = () => {
    const theme = useTheme();

    // State
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedPassenger, setSelectedPassenger] = useState(null);

    // Filter Logic
    const filteredData = useMemo(() => {
        return PASSENGERS_DATA.filter((item) => {
            const matchesSearch =
                item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.phone.includes(searchQuery);
            return matchesSearch;
        });
    }, [searchQuery]);

    const handleSelectPassenger = (passenger) => {
        setSelectedPassenger(passenger);
    };

    const handleCloseProfile = () => {
        setSelectedPassenger(null);
    };

    return (
        <Box sx={{ p: 2 }}>
            {/* <Breadcrumbs
                separator={<NavigateNextIcon fontSize="small" />}
                aria-label="breadcrumb"
                sx={{ mb: 1, '& .MuiBreadcrumbs-li': { fontWeight: 500, fontSize: '0.75rem' } }}
            >
                <Link underline="hover" color="inherit" href="#">HTST Operations</Link>
                <Typography color="text.primary" sx={{ fontWeight: 700, fontSize: '0.75rem' }}>Passengers Database</Typography>
            </Breadcrumbs> */}

            {/* <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 0.5 }}>Passengers Database</Typography>
                    <Typography variant="subtitle1" color="textSecondary" sx={{ fontWeight: 500 }}>
                        Manage passenger records, route assignments, and view integrated medical details.
                    </Typography>
                </Box> */}
                {/* <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<FileUploadOutlinedIcon />}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            px: 3,
                            borderColor: 'divider',
                            color: 'text.primary'
                        }}
                    >
                        Import
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            px: 3,
                            bgcolor: '#2563eb',
                            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                        }}
                    >
                        Add New Passenger
                    </Button>
                </Stack> */}
            {/* </Stack> */}

            {/* Stats Section */}
            <PassengerStats />

            {/* Filters Section */}
            <PassengerFilterBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

            <Grid container spacing={3}>
                {/* Table Section */}
                <Grid size={{ xs: 12, md: selectedPassenger ? 8 : 12 }} sx={{ transition: 'all 0.3s ease' }}>
                    <PassengerTable
                        data={filteredData}
                        onSelectPassenger={handleSelectPassenger}
                        selectedPassengerId={selectedPassenger?.id}
                    />
                </Grid>

                {/* Profile Panel Section */}
                {selectedPassenger && (
                    <Grid size={{ xs: 12, md: 4 }} sx={{ animation: 'slideInRight 0.3s ease' }}>
                        <PassengerProfilePanel
                            passenger={selectedPassenger}
                            onClose={handleCloseProfile}
                        />
                    </Grid>
                )}
            </Grid>
        </Box>
    );
};

export default PassengersDatabase;
