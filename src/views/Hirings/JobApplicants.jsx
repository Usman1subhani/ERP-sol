import React, { useState, useMemo } from 'react';
import { useTheme } from '@mui/material/styles';
import {
    Typography,
    Box,
    Stack,
    Button
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

// project imports
import ApplicantStats from 'components/Hirings/Applicants/ApplicantStats';
import ApplicantFilterBar from 'components/Hirings/Applicants/ApplicantFilterBar';
import ApplicantTable from 'components/Hirings/Applicants/ApplicantTable';
import ApplicantDetailsDrawer from 'components/Hirings/Applicants/ApplicantDetailsDrawer';
import { APPLICANTS_DATA } from 'components/Hirings/Applicants/data/applicantData';

const JobApplicants = () => {
    const theme = useTheme();

    // State for filters
    const [searchQuery, setSearchQuery] = useState('');
    const [status, setStatus] = useState('All');
    const [experience, setExperience] = useState('All');

    // Drawer state
    const [selectedApplicant, setSelectedApplicant] = useState(null);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const handleRowClick = (applicant) => {
        setSelectedApplicant(applicant);
        setIsDrawerOpen(true);
    };

    const handleCloseDrawer = () => {
        setIsDrawerOpen(false);
    };

    // Filtering logic
    const filteredData = useMemo(() => {
        return APPLICANTS_DATA.filter((item) => {
            const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.jobTitle.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesStatus = status === 'All' || item.status === status;

            let matchesExp = true;
            if (experience !== 'All') {
                const expVal = parseInt(item.experience);
                if (experience === '0-2') matchesExp = expVal <= 2;
                else if (experience === '3-5') matchesExp = expVal >= 3 && expVal <= 5;
                else if (experience === '5-8') matchesExp = expVal >= 5 && expVal <= 8;
                else if (experience === '8+') matchesExp = expVal >= 8;
            }

            return matchesSearch && matchesStatus && matchesExp;
        });
    }, [searchQuery, status, experience]);

    return (
        <Box sx={{ p: 2 }}>
            {/* <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
                <Box>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>Job Applicants</Typography>
                    <Typography variant="subtitle1" color="textSecondary" sx={{ fontWeight: 500 }}>
                        Review and manage candidate applications for all open positions.
                    </Typography>
                </Box>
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
                    Add Applicant
                </Button>
            </Stack> */}

            {/* Content Section */}
            <ApplicantStats />
            <ApplicantFilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                status={status}
                onStatusChange={setStatus}
                experience={experience}
                onExperienceChange={setExperience}
            />
            <ApplicantTable data={filteredData} onRowClick={handleRowClick} />

            {/* Applicant Details Drawer */}
            <ApplicantDetailsDrawer
                open={isDrawerOpen}
                onClose={handleCloseDrawer}
                applicant={selectedApplicant}
            />
        </Box>
    );
};

export default JobApplicants;
