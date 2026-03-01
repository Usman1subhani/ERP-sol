
import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    MenuItem,
    Grid,
    Box,
    Typography
} from '@mui/material';
import EMPLOYEES from '../../../data/employees';
import { shiftColors } from './data';

const AddShiftModal = ({ open, onClose, onAdd }) => {
    const [formData, setFormData] = useState({
        employeeId: '',
        date: '',
        startTime: '09:00',
        endTime: '17:00',
        color: '#10b981',
        note: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = () => {
        const employee = EMPLOYEES.find(e => e.id === formData.employeeId);
        if (!employee || !formData.date) return;

        const newShift = {
            id: Date.now(),
            employeeId: employee.id,
            employeeName: employee.name,
            role: employee.role,
            ...formData
        };

        onAdd(newShift);
        onClose();
        setFormData({
            employeeId: '',
            date: '',
            startTime: '09:00',
            endTime: '17:00',
            color: '#10b981',
            note: ''
        });
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ fontWeight: 700 }}>Add New Shift</DialogTitle>
            <DialogContent>
                <Box component="form" sx={{ mt: 1 }}>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                select
                                fullWidth
                                label="Employee"
                                name="employeeId"
                                value={formData.employeeId}
                                onChange={handleChange}
                            >
                                {EMPLOYEES.map((emp) => (
                                    <MenuItem key={emp.id} value={emp.id}>
                                        {emp.name} - {emp.role}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField
                                type="date"
                                fullWidth
                                label="Date"
                                name="date"
                                InputLabelProps={{ shrink: true }}
                                value={formData.date}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField
                                type="time"
                                fullWidth
                                label="Start Time"
                                name="startTime"
                                InputLabelProps={{ shrink: true }}
                                value={formData.startTime}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField
                                type="time"
                                fullWidth
                                label="End Time"
                                name="endTime"
                                InputLabelProps={{ shrink: true }}
                                value={formData.endTime}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid size={{ xs: 12, md: 12 }}>
                            <TextField
                                select
                                fullWidth
                                label="Shift Type / Color"
                                name="color"
                                value={formData.color}
                                onChange={handleChange}
                            >
                                {shiftColors.map((color) => (
                                    <MenuItem key={color.value} value={color.value}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <Box sx={{ width: 16, height: 16, borderRadius: '50%', bgcolor: color.value }} />
                                            {color.label}
                                        </Box>
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>
                        <Grid size={{ xs: 12, md: 12 }}>
                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                label="Notes (Optional)"
                                name="note"
                                value={formData.note}
                                onChange={handleChange}
                            />
                        </Grid>
                    </Grid>
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 3 }}>
                <Button onClick={onClose} color="inherit">Cancel</Button>
                <Button onClick={handleSubmit} variant="contained" disabled={!formData.employeeId || !formData.date}>
                    Add Shift
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddShiftModal;
