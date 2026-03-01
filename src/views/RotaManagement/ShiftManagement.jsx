
import React, { useState } from 'react';
import { Container, Button, Typography, Box } from '@mui/material';
import { Plus } from 'lucide-react';
import ShiftCalendar from '../../components/rota-management/shifts-management/ShiftCalendar';
import ShiftControls from '../../components/rota-management/shifts-management/ShiftControls';
import AddShiftModal from '../../components/rota-management/shifts-management/AddShiftModal';
import { initialShifts } from '../../components/rota-management/shifts-management/data';

const ShiftManagement = () => {
    const [viewMode, setViewMode] = useState('week'); // day, week, month
    const [currentDate, setCurrentDate] = useState(new Date());
    const [shifts, setShifts] = useState(initialShifts);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddShift = (newShift) => {
        setShifts([...shifts, newShift]);
    };

    return (
        <Container maxWidth="xl" sx={{ py: 3,}}>
            {/* Header */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                        Shifts Management
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        Plan and view complete shift allocation records for your team.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    startIcon={<Plus />}
                    onClick={() => setIsModalOpen(true)}
                    sx={{ textTransform: 'none', borderRadius: 2, px: 3 }}
                >
                    Add Shift
                </Button>
            </Box>

            {/* Controls */}
            <ShiftControls
                viewMode={viewMode}
                onViewChange={setViewMode}
                currentDate={currentDate}
                onDateChange={setCurrentDate}
            />

            {/* Calendar Grid */}
            <ShiftCalendar
                viewMode={viewMode}
                currentDate={currentDate}
                shifts={shifts}
            />

            {/* Modal */}
            <AddShiftModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={handleAddShift}
            />
        </Container>
    );
};

export default ShiftManagement;
