import React, { useState, useMemo } from 'react';
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Typography,
    Stack,
    Button,
    Grid
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import IosShareOutlinedIcon from '@mui/icons-material/IosShareOutlined';

// project imports
import InstituteStats from 'components/Htst-Operation/InstituteManagement/InstituteStats';
import InstituteFilterBar from 'components/Htst-Operation/InstituteManagement/InstituteFilterBar';
import InstituteDirectory from 'components/Htst-Operation/InstituteManagement/InstituteDirectory';
import InstituteDetails from 'components/Htst-Operation/InstituteManagement/InstituteDetails';
import { INSTITUTES_DATA } from 'components/Htst-Operation/InstituteManagement/data/instituteData';

const InstitutesManagement = () => {
    const theme = useTheme();

    // State for filters
    const [searchQuery, setSearchQuery] = useState('');
    const [zone, setZone] = useState('All');
    const [status, setStatus] = useState('All');

    // Selection state
    const [selectedInstitute, setSelectedInstitute] = useState(INSTITUTES_DATA[0]);

    // Filtering logic
    const filteredData = useMemo(() => {
        return INSTITUTES_DATA.filter((item) => {
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.address.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesZone = zone === 'All' || item.zone === zone;
            const matchesStatus = status === 'All' || item.status === status;

            return matchesSearch && matchesZone && matchesStatus;
        });
    }, [searchQuery, zone, status]);

    const handleSelect = (institute) => {
        setSelectedInstitute(institute);
    };

    return (
        <Box sx={{ p: 2 }}>
            {/* <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>Institutes Management</Typography>
                    <Typography variant="subtitle1" color="textSecondary" sx={{ fontWeight: 500 }}>
                        Manage school details, contacts, and specific HTST transportation requirements.
                    </Typography>
                </Box> */}
                {/* <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<IosShareOutlinedIcon />}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            px: 3,
                            borderColor: 'divider',
                            color: 'text.primary'
                        }}
                    >
                        Export
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            px: 3,
                            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                        }}
                    >
                        Add Institute
                    </Button>
                </Stack> */}
            {/* </Stack> */}

            {/* Content Section */}
            <InstituteStats />
            <InstituteFilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                zone={zone}
                onZoneChange={setZone}
                status={status}
                onStatusChange={setStatus}
            />

            <Grid container spacing={3} sx={{ height: 'calc(100vh - 450px)', minHeight: 600 }}>
                <Grid size={{ xs: 12, md: 4 }} >
                    <InstituteDirectory
                        data={filteredData}
                        selectedId={selectedInstitute?.id}
                        onSelect={handleSelect}
                    />
                </Grid>
                <Grid size={{ xs: 12, md: 8 }}>
                    <InstituteDetails institute={selectedInstitute} />
                </Grid>
            </Grid>
        </Box>
    );
};

export default InstitutesManagement;
