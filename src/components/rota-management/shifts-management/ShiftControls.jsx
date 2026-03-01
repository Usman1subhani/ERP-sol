
import React from 'react';
import { Box, ToggleButton, ToggleButtonGroup, IconButton, Typography, Button } from '@mui/material';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addDays, subDays, addWeeks, subWeeks, addMonths, subMonths, startOfWeek, endOfWeek, startOfMonth, endOfMonth } from 'date-fns';

const ShiftControls = ({ viewMode, onViewChange, currentDate, onDateChange }) => {

    const handlePrev = () => {
        if (viewMode === 'day') onDateChange(subDays(currentDate, 1));
        if (viewMode === 'week') onDateChange(subWeeks(currentDate, 1));
        if (viewMode === 'month') onDateChange(subMonths(currentDate, 1));
    };

    const handleNext = () => {
        if (viewMode === 'day') onDateChange(addDays(currentDate, 1));
        if (viewMode === 'week') onDateChange(addWeeks(currentDate, 1));
        if (viewMode === 'month') onDateChange(addMonths(currentDate, 1));
    };

    const getDateLabel = () => {
        if (viewMode === 'day') return format(currentDate, 'MMMM dd, yyyy');
        if (viewMode === 'week') {
            const start = startOfWeek(currentDate, { weekStartsOn: 1 });
            const end = endOfWeek(currentDate, { weekStartsOn: 1 });
            return `${format(start, 'MMM dd')} - ${format(end, 'MMM dd, yyyy')}`;
        }
        if (viewMode === 'month') return format(currentDate, 'MMMM yyyy');
    };

    return (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            {/* View Selector */}
            <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={(e, newView) => newView && onViewChange(newView)}
                size="small"
                sx={{
                    '& .MuiToggleButton-root': {
                        px: 3,
                        py: 1,
                        textTransform: 'none',
                        fontWeight: 500
                    }
                }}
            >
                <ToggleButton value="day">Day</ToggleButton>
                <ToggleButton value="week">Week</ToggleButton>
                <ToggleButton value="month">Month</ToggleButton>
            </ToggleButtonGroup>

            {/* Date Navigation */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <IconButton onClick={handlePrev} size="small" sx={{ border: '1px solid', borderColor: 'divider' }}>
                    <ChevronLeft size={20} />
                </IconButton>
                <Typography variant="h6" sx={{ minWidth: 200, textAlign: 'center', fontWeight: 600 }}>
                    {getDateLabel()}
                </Typography>
                <IconButton onClick={handleNext} size="small" sx={{ border: '1px solid', borderColor: 'divider' }}>
                    <ChevronRight size={20} />
                </IconButton>
            </Box>
        </Box>
    );
};

export default ShiftControls;
