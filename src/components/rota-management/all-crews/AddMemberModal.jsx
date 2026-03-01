// src/components/rota-management/all-crews/AddMemberModal.jsx
import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Box,
    MenuItem,
    Chip,
    Avatar,
    Select,
    FormControl,
    InputLabel,
    OutlinedInput,
    Stack
} from '@mui/material';
import { Check as CheckIcon } from '@mui/icons-material';

export const AddMemberModal = ({ open, employees, onAddMember, onClose }) => {
    const [selectedIds, setSelectedIds] = useState([]);

    const handleChange = (event) => {
        const {
            target: { value },
        } = event;
        // On autofill we get a stringified value.
        setSelectedIds(typeof value === 'string' ? value.split(',') : value);
    };

    const handleDelete = (idToDelete) => {
        setSelectedIds((current) => current.filter((id) => id !== idToDelete));
    };

    const handleSubmit = () => {
        if (selectedIds.length === 0) return;
        // Map ids back to full employee objects if needed, or just pass ids locally
        // The parent expects objects based on previous code: "members.map(m => m.id)" implies it takes objects and extracts IDs?
        // Let's check parent. Parent: "members.map(m => m.id)" line 107 in RotaManagement. So yes, it expects objects.
        const selectedObjs = employees.filter(e => selectedIds.includes(e.id));
        onAddMember(selectedObjs);
        handleClose();
    };

    const handleClose = () => {
        onClose();
        setSelectedIds([]);
    }

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            fullWidth
            maxWidth="sm"
            PaperProps={{
                sx: { borderRadius: 3 }
            }}
        >
            <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>Add Members</DialogTitle>
            <DialogContent sx={{ overflowY: 'visible' }}> {/* overflow visible for dropdown */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
                    <Typography color="text.secondary">
                        Select employees to add to the team.
                    </Typography>

                    <FormControl fullWidth>
                        <InputLabel id="multiple-chip-label">Users</InputLabel>
                        <Select
                            labelId="multiple-chip-label"
                            id="multiple-chip"
                            multiple
                            value={selectedIds}
                            onChange={handleChange}
                            input={<OutlinedInput id="select-multiple-chip" label="Users" sx={{ borderRadius: 2 }} />}
                            renderValue={(selected) => (
                                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                    {selected.map((value) => {
                                        const emp = employees.find(e => e.id === value);
                                        return (
                                            <Chip
                                                key={value}
                                                avatar={<Avatar alt={emp?.name} src={emp?.img} />}
                                                label={emp?.name}
                                                onDelete={() => handleDelete(value)}
                                                onMouseDown={(event) => {
                                                    // Prevent select menu from opening when clicking delete
                                                    event.stopPropagation();
                                                }}
                                                deleteIcon={
                                                    <Box
                                                        component="span"
                                                        sx={{
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            bgcolor: 'rgba(0,0,0,0.2)',
                                                            borderRadius: '50%',
                                                            width: 16,
                                                            height: 16,
                                                            mr: 0.5,
                                                            color: '#fff',
                                                            '&:hover': { bgcolor: 'rgba(0,0,0,0.4)' }
                                                        }}
                                                    >
                                                        ×
                                                    </Box>
                                                }
                                                sx={{
                                                    borderRadius: '16px', // Rounded chips
                                                    bgcolor: '#e0e0e0',
                                                    '& .MuiChip-label': { px: 1, fontWeight: 500 }
                                                }}
                                            />
                                        );
                                    })}
                                </Box>
                            )}
                            MenuProps={{
                                PaperProps: {
                                    style: {
                                        borderRadius: 12,
                                        marginTop: 8,
                                        boxShadow: '0px 4px 20px rgba(0,0,0,0.1)',
                                    },
                                },
                            }}
                        >
                            {employees.map((emp) => {
                                const isSelected = selectedIds.includes(emp.id);
                                return (
                                    <MenuItem
                                        key={emp.id}
                                        value={emp.id}
                                        sx={{
                                            gap: 2,
                                            py: 1.5,
                                            '&:hover': { bgcolor: 'grey.50' },
                                            bgcolor: isSelected ? 'transparent' : 'transparent' // Default handling
                                        }}
                                    >
                                        <Box sx={{
                                            visibility: isSelected ? 'visible' : 'hidden',
                                            color: 'primary.main',
                                            display: 'flex',
                                            alignItems: 'center'
                                        }}>
                                            <CheckIcon fontSize="small" />
                                        </Box>
                                        <Avatar src={emp.img} alt={emp.name} sx={{ width: 32, height: 32 }} />
                                        <Typography fontWeight={500} color={isSelected ? 'primary.main' : 'text.primary'}>
                                            {emp.name}
                                        </Typography>
                                    </MenuItem>
                                );
                            })}
                        </Select>
                    </FormControl>
                </Box>
            </DialogContent>
            <DialogActions sx={{ p: 2.5 }}>
                <Button onClick={handleClose} color="inherit" sx={{ borderRadius: 2 }}>
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    disabled={selectedIds.length === 0}
                    sx={{ borderRadius: 2 }}
                >
                    Add Members
                </Button>
            </DialogActions>
        </Dialog>
    );
};