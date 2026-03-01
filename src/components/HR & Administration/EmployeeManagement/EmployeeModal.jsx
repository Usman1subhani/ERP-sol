import PropTypes from 'prop-types';
import { useState, useEffect } from 'react';
import dayjs from 'dayjs';

// material-ui
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Grid,
    Stack,
    TextField,
    MenuItem,
    Typography,
    Avatar,
    IconButton,
    Box
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';

// date picker
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

const EmployeeModal = ({ open, handleClose, employee, onSave }) => {
    const isEdit = Boolean(employee?.id);
    const [formData, setFormData] = useState({
        id: '',
        name: '',
        email: '',
        phone: '',
        role: '',
        department: '',
        status: 'Active',
        jobType: 'Full-Time',
        location: '',
        joiningDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
        reportsTo: '',
        img: ''
    });

    useEffect(() => {
        if (employee) {
            setFormData({ ...employee });
        } else {
            setFormData({
                id: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
                name: '',
                email: '',
                phone: '',
                role: '',
                department: '',
                status: 'Active',
                jobType: 'Full-Time',
                location: '',
                joiningDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
                reportsTo: '',
                img: ''
            });
        }
    }, [employee, open]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSave = () => {
        if (!formData.name || !formData.email) {
            alert('Name and Email are required');
            return;
        }
        onSave(formData);
        handleClose();
    };

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
            <DialogTitle>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="h4">{isEdit ? 'Edit Employee' : 'Add New Employee'}</Typography>
                    <IconButton onClick={handleClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </Stack>
            </DialogTitle>
            <DialogContent dividers>
                <Grid container spacing={3} sx={{ mt: 0.5 }}>
                    {/* Photo section */}
                    <Grid size={{ xs: 12, }} sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                        <Box sx={{ position: 'relative' }}>
                            <Avatar
                                src={formData.img}
                                sx={{ width: 100, height: 100, bgcolor: 'primary.light' }}
                            />
                            <IconButton
                                color="primary"
                                component="label"
                                sx={{
                                    position: 'absolute',
                                    bottom: 0,
                                    right: 0,
                                    bgcolor: 'white',
                                    '&:hover': { bgcolor: 'grey.100' },
                                    boxShadow: 2
                                }}
                            >
                                <PhotoCameraIcon fontSize="small" />
                                <input hidden accept="image/*" type="file" onChange={(e) => {
                                    // Normally we would handle file upload, for now we just show a placeholder
                                    const file = e.target.files[0];
                                    if (file) {
                                        setFormData(prev => ({ ...prev, img: URL.createObjectURL(file) }));
                                    }
                                }} />
                            </IconButton>
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            label="Employee Name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            label="Department"
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            select
                        >
                            <MenuItem value="Engineering">Engineering</MenuItem>
                            <MenuItem value="Product & Design">Product & Design</MenuItem>
                            <MenuItem value="Marketing">Marketing</MenuItem>
                            <MenuItem value="Sales">Sales</MenuItem>
                            <MenuItem value="Human Resources">Human Resources</MenuItem>
                            <MenuItem value="Finance">Finance</MenuItem>
                            <MenuItem value="IT Support">IT Support</MenuItem>
                        </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                            fullWidth
                            label="Employee ID"
                            name="id"
                            value={formData.id}
                            disabled={isEdit}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                            fullWidth
                            label="Email Address"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                            fullWidth
                            label="Phone Number"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                            fullWidth
                            label="Role"
                            name="role"
                            value={formData.role}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                            fullWidth
                            label="Status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            select
                        >
                            <MenuItem value="Active">Active</MenuItem>
                            <MenuItem value="On Leave">On Leave</MenuItem>
                            <MenuItem value="Terminated">Terminated</MenuItem>
                        </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 4 }}>
                        <TextField
                            fullWidth
                            label="Job Type"
                            name="jobType"
                            value={formData.jobType}
                            onChange={handleChange}
                            select
                        >
                            <MenuItem value="Full-Time">Full-Time</MenuItem>
                            <MenuItem value="Contract">Contract</MenuItem>
                            <MenuItem value="Intern">Intern</MenuItem>
                            <MenuItem value="Part-Time">Part-Time</MenuItem>
                        </TextField>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            label="Location"
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                            fullWidth
                            label="Joining Date"
                            name="joiningDate"
                            value={formData.joiningDate}
                            onChange={handleChange}
                            placeholder="Jan 12, 2022"
                        />
                    </Grid>
                    <Grid size={{ xs: 12, }}>
                        <TextField
                            fullWidth
                            label="Reports To"
                            name="reportsTo"
                            value={formData.reportsTo}
                            onChange={handleChange}
                        />
                    </Grid>
                </Grid>
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 2 }}>
                <Button onClick={handleClose} color="inherit">Cancel</Button>
                <Button onClick={handleSave} variant="contained" color="primary">
                    {isEdit ? 'Save Changes' : 'Add Employee'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

EmployeeModal.propTypes = {
    open: PropTypes.bool.isRequired,
    handleClose: PropTypes.func.isRequired,
    employee: PropTypes.object,
    onSave: PropTypes.func.isRequired
};

export default EmployeeModal;
