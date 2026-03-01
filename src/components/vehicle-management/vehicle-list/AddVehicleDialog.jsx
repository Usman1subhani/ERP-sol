import { useState } from 'react';
import PropTypes from 'prop-types';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    MenuItem,
    Grid,
    Box
} from '@mui/material';

const AddVehicleDialog = ({ open, onClose, onSave }) => {
    const [vehicleData, setVehicleData] = useState({
        name: '',
        model: '',
        registration: '',
        type: 'Sedan',
        status: 'Active',
        assignedDriver: {
            name: '',
            role: ''
        },
        basicInfo: {
            make: '',
            model: '',
            year: '',
            vin: '',
            color: '',
            class: ''
        },
        engineFuel: {
            engineType: '',
            transmission: '',
            fuelType: '',
            batteryCapacity: '',
            driveType: '',
            efficiency: ''
        },
        ownership: {
            licensePlate: '',
            ownershipType: '',
            purchaseDate: '',
            registrationExpiry: '',
            warrantyStatus: '',
            daysLeft: ''
        },
        operational: {
            odometer: '',
            fuelLevel: ''
        }
    });

    const handleChange = (e, section = null, subField = null) => {
        const { name, value } = e.target;

        if (section) {
            setVehicleData(prev => ({
                ...prev,
                [section]: {
                    ...prev[section],
                    [subField || name]: value
                }
            }));
        } else {
            setVehicleData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = () => {
        onSave(vehicleData);
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
            <DialogTitle>Add New Vehicle</DialogTitle>
            <DialogContent dividers>
                <Box component="form">
                    <Grid container spacing={2}>
                        {/* General Info */}
                        <Grid size={{ xs: 12 }}><Box sx={{ mb: 1, fontWeight: 'bold' }}>General Information</Box></Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField fullWidth label="Vehicle Name" name="name" value={vehicleData.name} onChange={handleChange} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField fullWidth label="Model" name="model" value={vehicleData.model} onChange={handleChange} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField fullWidth label="Registration" name="registration" value={vehicleData.registration} onChange={handleChange} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField select fullWidth label="Type" name="type" value={vehicleData.type} onChange={handleChange}>
                                <MenuItem value="Sedan">Sedan</MenuItem>
                                <MenuItem value="SUV">SUV</MenuItem>
                                <MenuItem value="Truck">Truck</MenuItem>
                                <MenuItem value="Van">Van</MenuItem>
                                <MenuItem value="Bus">Bus</MenuItem>
                            </TextField>
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField select fullWidth label="Status" name="status" value={vehicleData.status} onChange={handleChange}>
                                <MenuItem value="Active">Active</MenuItem>
                                <MenuItem value="In Service">In Service</MenuItem>
                                <MenuItem value="Out of Order">Out of Order</MenuItem>
                            </TextField>
                        </Grid>

                        {/* Driver Info */}
                        <Grid size={{ xs: 12 }}><Box sx={{ mt: 2, mb: 1, fontWeight: 'bold' }}>Assigned Driver</Box></Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField fullWidth label="Driver Name" value={vehicleData.assignedDriver.name} onChange={(e) => handleChange(e, 'assignedDriver', 'name')} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField fullWidth label="Role" value={vehicleData.assignedDriver.role} onChange={(e) => handleChange(e, 'assignedDriver', 'role')} />
                        </Grid>

                        {/* Basic Info */}
                        <Grid size={{ xs: 12 }}><Box sx={{ mt: 2, mb: 1, fontWeight: 'bold' }}>Basic Details</Box></Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField fullWidth label="Make" value={vehicleData.basicInfo.make} onChange={(e) => handleChange(e, 'basicInfo', 'make')} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField fullWidth label="Model" value={vehicleData.basicInfo.model} onChange={(e) => handleChange(e, 'basicInfo', 'model')} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField fullWidth label="Year" value={vehicleData.basicInfo.year} onChange={(e) => handleChange(e, 'basicInfo', 'year')} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField fullWidth label="VIN" value={vehicleData.basicInfo.vin} onChange={(e) => handleChange(e, 'basicInfo', 'vin')} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 6 }}>
                            <TextField fullWidth label="Color" value={vehicleData.basicInfo.color} onChange={(e) => handleChange(e, 'basicInfo', 'color')} />
                        </Grid>

                        {/* Engine & Fuel */}
                        <Grid size={{ xs: 12 }}><Box sx={{ mt: 2, mb: 1, fontWeight: 'bold' }}>Engine & Fuel</Box></Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField fullWidth label="Engine Type" value={vehicleData.engineFuel.engineType} onChange={(e) => handleChange(e, 'engineFuel', 'engineType')} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField fullWidth label="Transmission" value={vehicleData.engineFuel.transmission} onChange={(e) => handleChange(e, 'engineFuel', 'transmission')} />
                        </Grid>
                        <Grid size={{ xs: 12, md: 4 }}>
                            <TextField select fullWidth label="Fuel Type" value={vehicleData.engineFuel.fuelType} onChange={(e) => handleChange(e, 'engineFuel', 'fuelType')}>
                                <MenuItem value="Petrol">Petrol</MenuItem>
                                <MenuItem value="Diesel">Diesel</MenuItem>
                                <MenuItem value="Electric">Electric</MenuItem>
                                <MenuItem value="Hybrid">Hybrid</MenuItem>
                            </TextField>
                        </Grid>
                    </Grid>
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="secondary">Cancel</Button>
                <Button onClick={handleSubmit} variant="contained" color="primary">Add Vehicle</Button>
            </DialogActions>
        </Dialog>
    );
};

AddVehicleDialog.propTypes = {
    open: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
    onSave: PropTypes.func.isRequired
};

export default AddVehicleDialog;
