import { useState, useMemo } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

// project imports
import ReportCard from 'components/cards/ReportCard';
import DocumentFilterBar from 'components/vehicle-management/vehicle-documents/DocumentFilterBar';
import DocumentTable from 'components/vehicle-management/vehicle-documents/DocumentTable';
import { GRID_SPACING } from 'config';

// data
import { documentStats, ALL_DOCUMENTS } from 'data/vehicles';

// icons
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import AddIcon from '@mui/icons-material/Add';

const DocumentManagement = () => {
    const theme = useTheme();
    const [activeTab, setActiveTab] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState('All');

    const filteredData = useMemo(() => {
        let data = ALL_DOCUMENTS || [];

        // Tab Filter (Status)
        if (activeTab === 1) data = data.filter(d => d.status === 'Active');
        if (activeTab === 2) data = data.filter(d => d.status === 'Expiring Soon');
        if (activeTab === 3) data = data.filter(d => d.status === 'Expired');

        // Type Filter
        if (typeFilter !== 'All') {
            data = data.filter(d => d.type === typeFilter);
        }

        // Search Filter
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            data = data.filter(d =>
                String(d.vehicle?.name || '').toLowerCase().includes(query) ||
                String(d.id || '').toLowerCase().includes(query) ||
                String(d.title || '').toLowerCase().includes(query) ||
                String(d.uploader || '').toLowerCase().includes(query)
            );
        }

        return data;
    }, [activeTab, typeFilter, searchQuery]);

    return (
        <Box sx={{ p: 1 }}>
            {/* Header Section */}
            {/* <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>Document Management</Typography>
                    <Typography variant="subtitle1" color="textSecondary" sx={{ fontWeight: 500 }}>
                        Centralized repository for insurance policies, vehicle registrations, and compliance certifications.
                    </Typography>
                </Box>
                <Stack direction="row" spacing={2}>
                    <Button
                        variant="outlined"
                        startIcon={<FileDownloadOutlinedIcon />}
                        sx={{ borderRadius: 2.5, px: 3, py: 1, textTransform: 'none', fontWeight: 700, borderColor: theme.palette.divider, color: theme.palette.text.primary }}
                    >
                        Export Report
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={{ borderRadius: 2.5, px: 3, py: 1, textTransform: 'none', fontWeight: 700, boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)' }}
                    >
                        Upload Document
                    </Button>
                </Stack>
            </Stack> */}

            <Grid container spacing={GRID_SPACING}>
                {/* Stats Cards */}
                {(documentStats || []).map((data, index) => (
                    <Grid key={index} size={{ xs: 12, sm: 12, md: 4 }}>
                        <ReportCard {...data} />
                    </Grid>
                ))}

                {/* Main Filter & Table Section */}
                <Grid size={{ xs: 12 }}>
                    <Box sx={{ bgcolor: theme.palette.common.white, borderRadius: 4, p: 3, border: '1px solid', borderColor: theme.palette.divider }}>
                        <DocumentFilterBar
                            activeTab={activeTab}
                            onTabChange={setActiveTab}
                            searchQuery={searchQuery}
                            onSearchChange={setSearchQuery}
                            typeFilter={typeFilter}
                            onTypeChange={setTypeFilter}
                        />
                        <DocumentTable data={filteredData} />
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};

export default DocumentManagement;
