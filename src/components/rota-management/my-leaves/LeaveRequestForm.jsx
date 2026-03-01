
import React from 'react';
import { Paper, Typography, TextField, MenuItem, Button, Box, Stack } from '@mui/material';
import { Send } from 'lucide-react';

const LeaveRequestForm = () => {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 4,
                // border: '1px solid', // Design seems borderless or very subtle
                boxShadow: '0px 4px 20px rgba(0,0,0,0.05)'
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight={700}>
                    New Leave Request
                </Typography>
                {/* Icon placeholder if needed */}
            </Box>

            <Stack spacing={3}>
                <Box>
                    <Typography variant="caption" fontWeight={600} sx={{ mb: 1, display: 'block' }}>Leave Type</Typography>
                    <TextField
                        select
                        fullWidth
                        defaultValue="Annual"
                        size="small"
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    >
                        <MenuItem value="Annual">Annual Leave</MenuItem>
                        <MenuItem value="Sick">Sick Leave</MenuItem>
                        <MenuItem value="Casual">Casual Leave</MenuItem>
                        <MenuItem value="Personal">Personal Days</MenuItem>
                        <MenuItem value="Unpaid">Unpaid Leave</MenuItem>
                    </TextField>
                </Box>

                <Stack spacing={2}>
                    <Box sx={{ flex: 1 }} >
                        <Typography variant="caption" fontWeight={600} sx={{ mb: 1, display: 'block' }}>Start Date</Typography>
                        <TextField
                            type="date"
                            fullWidth
                            size="small"
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                        />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="caption" fontWeight={600} sx={{ mb: 1, display: 'block' }}>End Date</Typography>
                        <TextField
                            type="date"
                            fullWidth
                            size="small"
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                        />
                    </Box>
                </Stack>

                <Box>
                    <Typography variant="caption" fontWeight={600} sx={{ mb: 1, display: 'block' }}>Reason (Optional)</Typography>
                    <TextField
                        fullWidth
                        multiline
                        rows={4}
                        placeholder="e.g. Family vacation..."
                        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                    />
                </Box>

                <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    startIcon={<Send size={18} />}
                    sx={{
                        borderRadius: 2,
                        py: 1.5,
                        textTransform: 'none',
                        fontWeight: 600,
                        boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
                    }}
                >
                    Submit Request
                </Button>
            </Stack>
        </Paper>
    );
};

export default LeaveRequestForm;
