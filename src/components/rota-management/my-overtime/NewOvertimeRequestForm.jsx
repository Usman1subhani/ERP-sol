import React, { useState } from 'react';
import { Paper, Typography, TextField, Button, Box, Stack } from '@mui/material';
import { Send } from 'lucide-react';

const NewOvertimeRequestForm = () => {
    // Local state to handle simple form logic if needed, or just UI
    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 4,
                boxShadow: '0px 4px 20px rgba(0,0,0,0.05)'
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight={700}>
                    New Overtime Request
                </Typography>
            </Box>

            <Stack spacing={3}>
                <Stack direction="row" spacing={2}>
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="caption" fontWeight={600} sx={{ mb: 1, display: 'block' }}>Date</Typography>
                        <TextField
                            type="date"
                            fullWidth
                            size="small"
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                        />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                        <Typography variant="caption" fontWeight={600} sx={{ mb: 1, display: 'block' }}>Duration (Hours)</Typography>
                        <TextField
                            type="number"
                            fullWidth
                            placeholder="e.g. 2.5"
                            size="small"
                            sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                        />
                    </Box>
                </Stack>

                <Box>
                    <Typography variant="caption" fontWeight={600} sx={{ mb: 1, display: 'block' }}>Reason</Typography>
                    <TextField
                        fullWidth
                        multiline
                        rows={4}
                        placeholder="Reason for overtime..."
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

export default NewOvertimeRequestForm;
