import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Grid, Button, Typography } from '@mui/material';
import PersonAddAlt1OutlinedIcon from '@mui/icons-material/PersonAddAlt1Outlined';
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';

// project imports
import EmployeeModal from 'components/HR & Administration/EmployeeManagement/EmployeeModal';
import ScheduleInterviewModal from 'components/HR & Administration/Recuitment_Schedule/ScheduleInterviewModal';

const QuickActionBtn = ({ title, icon: Icon, onClick }) => (
    <Button
        variant="outlined"
        onClick={onClick}
        sx={{
            width: '100%',
            height: '100%',
            p: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: 2,
            color: 'text.primary',
            textTransform: 'none',
            '&:hover': {
                bgcolor: 'primary.light',
                borderColor: 'primary.main',
                color: 'primary.dark'
            }
        }}
    >
        <Icon sx={{ fontSize: 28, mb: 1, color: 'primary.main' }} />
        <Typography variant="body2" fontWeight={500}>
            {title}
        </Typography>
    </Button>
);

const QuickActions = () => {
    const navigate = useNavigate();
    const [modalOpen, setModalOpen] = useState(false);
    const [interviewModalOpen, setInterviewModalOpen] = useState(false);

    const handleOpenModal = () => {
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        setModalOpen(false);
    };

    const handleSaveEmployee = (employeeData) => {
        console.log('Employee Data Saved:', employeeData);
        setModalOpen(false);
    };

    const handleAttendanceClick = () => {
        navigate('/hr/attendence-system');
    };

    const handleScheduleInterviewClick = () => {
        setInterviewModalOpen(true);
    };

    return (
        <>
            <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                    <QuickActionBtn title="Add Employee" icon={PersonAddAlt1OutlinedIcon} onClick={handleOpenModal} />
                </Grid>
                <Grid size={{ xs: 6 }}>
                    <QuickActionBtn title="Schedule Interview" icon={WorkOutlineOutlinedIcon} onClick={handleScheduleInterviewClick} />
                </Grid>
                <Grid size={{ xs: 12 }}>
                    <QuickActionBtn title="Attendance" icon={EventAvailableOutlinedIcon} onClick={handleAttendanceClick} />
                </Grid>
                {/* <Grid size={{ xs: 6 }}>
                <QuickActionBtn title="Reports" icon={DescriptionOutlinedIcon} />
            </Grid> */}
            </Grid>

            {/* Employee Modal */}
            <EmployeeModal open={modalOpen} handleClose={handleCloseModal} onSave={handleSaveEmployee} />

            {/* Interview Modal */}
            <ScheduleInterviewModal open={interviewModalOpen} handleClose={() => setInterviewModalOpen(false)} />
        </>
    );
};

export default QuickActions;
