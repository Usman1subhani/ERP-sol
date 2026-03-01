import React, { useState, useMemo } from 'react';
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
import SyncIcon from '@mui/icons-material/Sync';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

// project imports
import AssistantStats from 'components/Htst-Operation/Passengers Assistant/AssistantStats';
import AssistantFilterBar from 'components/Htst-Operation/Passengers Assistant/AssistantFilterBar';
import AssistantTable from 'components/Htst-Operation/Passengers Assistant/AssistantTable';
import AssistantProfilePanel from 'components/Htst-Operation/Passengers Assistant/AssistantProfilePanel';
import { ASSISTANTS_DATA } from 'components/Htst-Operation/Passengers Assistant/data/assistantData';

const AssistantManagement = () => {
    // State
    const [searchQuery, setSearchQuery] = useState('');
    const [complianceFilter, setComplianceFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [selectedAssistant, setSelectedAssistant] = useState(null);

    // Filter Logic
    const filteredData = useMemo(() => {
        return ASSISTANTS_DATA.filter((item) => {
            const matchesSearch =
                item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.status.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesCompliance = complianceFilter === 'All' || item.complianceStatus === complianceFilter;
            const matchesStatus = statusFilter === 'All' || item.status === statusFilter;

            return matchesSearch && matchesCompliance && matchesStatus;
        });
    }, [searchQuery, complianceFilter, statusFilter]);

    const handleSelectAssistant = (assistant) => {
        setSelectedAssistant(assistant);
    };

    const handleCloseProfile = () => {
        setSelectedAssistant(null);
    };

    return (
        <Box sx={{ p: 0 }}>
            {/* <Breadcrumbs
                separator={<NavigateNextIcon fontSize="small" />}
                aria-label="breadcrumb"
                sx={{ mb: 1, '& .MuiBreadcrumbs-li': { fontWeight: 500, fontSize: '0.75rem' } }}
            >
                <Link underline="hover" color="inherit" href="#">Home</Link>
                <Link underline="hover" color="inherit" href="#">Operations</Link>
                <Typography color="text.primary" sx={{ fontWeight: 700, fontSize: '0.75rem' }}>PA Management</Typography>
            </Breadcrumbs>

            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 0.5, color: '#1e293b' }}>Passengers Assistant Management</Typography>
                    <Typography variant="subtitle1" color="textSecondary" sx={{ fontWeight: 500 }}>
                        Create PAs, manage rota availability, and assign staff to routes.
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<SyncIcon />}
                        sx={{
                            borderRadius: 2,
                            textTransform: 'none',
                            fontWeight: 700,
                            px: 3,
                            borderColor: 'divider',
                            color: 'text.primary'
                        }}
                    >
                        Sync HR Rota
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
                        Create New PA
                    </Button>
                </Stack>
            </Stack> */}

            {/* Stats Section */}
            <AssistantStats />

            {/* Filters Section */}
            <AssistantFilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                complianceFilter={complianceFilter}
                onComplianceChange={setComplianceFilter}
                statusFilter={statusFilter}
                onStatusChange={setStatusFilter}
            />

            <Grid container spacing={3}>
                {/* Table Section */}
                <Grid size={{ xs: 12, md: selectedAssistant ? 8 : 12 }} sx={{ transition: 'all 0.3s ease' }}>
                    <AssistantTable
                        data={filteredData}
                        onSelectAssistant={handleSelectAssistant}
                        selectedAssistantId={selectedAssistant?.id}
                    />
                </Grid>

                {/* Profile Panel Section */}
                {selectedAssistant && (
                    <Grid size={{ xs: 12, md: 4 }} sx={{ animation: 'slideInRight 0.3s ease' }}>
                        <AssistantProfilePanel
                            assistant={selectedAssistant}
                            onClose={handleCloseProfile}
                        />
                    </Grid>
                )}
            </Grid>
        </Box>
    );
};

export default AssistantManagement;
