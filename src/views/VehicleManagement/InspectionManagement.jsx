import { useState, useMemo } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';

// project imports
import ReportCard from 'components/cards/ReportCard'; 
import InspectionStats from 'components/vehicle-management/inspection-managment/InspectionStats';
import InspectionFilterBar from 'components/vehicle-management/inspection-managment/InspectionFilterBar';
import InspectionTable from 'components/vehicle-management/inspection-managment/InspectionTable';
import InspectionDetailPanel from 'components/vehicle-management/inspection-managment/InspectionDetailPanel';
import { GRID_SPACING } from 'config';

// data
import { maintenanceStats, MAINTENANCE_TASKS } from 'data/vehicles';

// data  inspectionStats
import { inspectionStats, ALL_INSPECTIONS } from 'data/vehicles';

// icons
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import AddIcon from '@mui/icons-material/Add';

const InspectionManagement = () => {
    const theme = useTheme();
    const [selectedInspection, setSelectedInspection] = useState(null);
    const [activeTab, setActiveTab] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');

    const handleSelect = (inspection) => {
        setSelectedInspection(inspection);
    };

    const handleClosePanel = () => {
        setSelectedInspection(null);
    };

    const filteredData = useMemo(() => {
        let data = ALL_INSPECTIONS;

        // Tab Filter
        if (activeTab === 1) data = data.filter(d => d.status === 'Active' || d.status === 'Overdue');
        if (activeTab === 2) data = data.filter(d => d.status === 'Passed' || d.status === 'Completed');
        if (activeTab === 3) data = data.filter(d => d.findings?.exterior?.some(f => f.status === 'Failed') || d.findings?.engine?.some(f => f.status === 'Failed') || d.status === 'Failed');

        // Type Filter
        if (typeFilter !== 'All') {
            data = data.filter(d => d.type === typeFilter);
        }

        // Search Filter
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            data = data.filter(d =>
                d.vehicle?.name.toLowerCase().includes(query) ||
                d.id.toLowerCase().includes(query) ||
                d.inspector?.name.toLowerCase().includes(query)
            );
        }

        return data;
    }, [activeTab, typeFilter, searchQuery]);

    return (
        <Box sx={{ p: 1 }}>
            {/* Header Section */}
            {/* <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>Inspections Management</Typography>
                    <Typography variant="subtitle1" color="textSecondary" sx={{ fontWeight: 500 }}>
                        Manage schedules, assign inspectors, and track results.
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<FileDownloadOutlinedIcon />}
                        sx={{ borderRadius: 2.5, px: 3, py: 1, textTransform: 'none', fontWeight: 700, borderColor: theme.palette.divider, color: theme.palette.text.primary }}
                    >
                        Export
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={{ borderRadius: 2.5, px: 3, py: 1, textTransform: 'none', fontWeight: 700, boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)' }}
                    >
                        Schedule Inspection
                    </Button>
                </Stack>
            </Stack> */}

            <Grid container spacing={GRID_SPACING}>
                {inspectionStats.map((data, index) => (
                    <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
                        <ReportCard {...data} />
                    </Grid>
                ))} 

                {/* Split-View Section */}
                <Grid size={{ xs: 12 }}>
                    <Grid container spacing={GRID_SPACING}>
                        {/* Table Side */}
                        <Grid size={{ xs: 12, md: selectedInspection ? 8 : 12 }} sx={{ transition: 'all 0.3s ease-in-out' }}>
                            <Box sx={{ bgcolor: 'white', borderRadius: 4, p: 3, border: '1px solid', borderColor: theme.palette.divider }}>
                                <InspectionFilterBar
                                    activeTab={activeTab}
                                    onTabChange={setActiveTab}
                                    searchQuery={searchQuery}
                                    onSearchChange={setSearchQuery}
                                    typeFilter={typeFilter}
                                    onTypeChange={setTypeFilter}
                                />
                                <InspectionTable
                                    data={filteredData}
                                    onSelect={handleSelect}
                                    selectedId={selectedInspection?.id}
                                />
                            </Box>
                        </Grid>

                        {/* Detail Panel Side */}
                        {selectedInspection && (
                            <Grid size={{ xs: 12, md: 4 }} sx={{ transition: 'all 0.3s ease-in-out' }}>
                                <Paper sx={{ borderRadius: 4, height: '100%', overflow: 'hidden', border: '1px solid', borderColor: theme.palette.divider, boxShadow: '0 8px 24px rgba(0,0,0,0.05)' }}>
                                    <InspectionDetailPanel
                                        inspection={selectedInspection}
                                        onClose={handleClosePanel}
                                    />
                                </Paper>
                            </Grid>
                        )}
                    </Grid>
                </Grid>
            </Grid>
        </Box>
    );
};

export default InspectionManagement;
