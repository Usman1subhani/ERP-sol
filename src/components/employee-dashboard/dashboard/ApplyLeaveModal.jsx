import PropTypes from 'prop-types';
import { useState } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    Grid,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    Typography,
    useMediaQuery
} from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

// ==============================|| APPLY LEAVE MODAL ||============================== //

export default function ApplyLeaveModal({ open, onClose }) {
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

    const [leaveType, setLeaveType] = useState('');
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [reason, setReason] = useState('');

    const handleSubmit = () => {
        // Handle form submission logic here
        console.log({ leaveType, startDate, endDate, reason });
        handleClose();
    };

    const handleClose = () => {
        setLeaveType('');
        setStartDate(null);
        setEndDate(null);
        setReason('');
        onClose();
    };

    return (
        <Dialog
            fullScreen={fullScreen}
            open={open}
            onClose={handleClose}
            aria-labelledby="apply-leave-dialog-title"
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle id="apply-leave-dialog-title">Apply Leave</DialogTitle>
            <DialogContent>
                <Grid container spacing={3} sx={{ mt: 0.5 }}>
                    <Grid size={{ xs: 12 }}>
                        <FormControl fullWidth>
                            <InputLabel id="leave-type-label">Leave Type</InputLabel>
                            <Select
                                labelId="leave-type-label"
                                id="leave-type"
                                value={leaveType}
                                label="Leave Type"
                                onChange={(e) => setLeaveType(e.target.value)}
                            >
                                <MenuItem value="Annual">Annual Leave</MenuItem>
                                <MenuItem value="Sick">Sick Leave</MenuItem>
                                <MenuItem value="Casual">Casual Leave</MenuItem>
                                <MenuItem value="Maternity">Maternity Leave</MenuItem>
                                <MenuItem value="Paternity">Paternity Leave</MenuItem>
                                <MenuItem value="Unpaid">Unpaid Leave</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <LocalizationProvider dateAdapter={AdapterDateFns}>
                        <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                            <DatePicker
                                label="Start Date"
                                value={startDate}
                                onChange={(newValue) => setStartDate(newValue)}
                                slotProps={{
                                    textField: { fullWidth: true },
                                    popper: {
                                        sx: { zIndex: 10000 } // Ensure it appears above the Dialog
                                    }
                                }}
                            />
                        </Grid>
                    </LocalizationProvider>
                    <Grid size={{ xs: 12, sm: 6, md: 6 }}>
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DatePicker
                                label="Start Date"
                                value={startDate}
                                onChange={(newValue) => setStartDate(newValue)}
                                slotProps={{
                                    textField: {
                                        fullWidth: true
                                    },
                                    popper: {
                                        container: () => document.body, // 🔥 THE REAL FIX
                                        sx: {
                                            zIndex: 2000
                                        }
                                    }
                                }}
                            />

                        </LocalizationProvider>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                        <TextField
                            fullWidth
                            id="reason"
                            label="Reason / Note"
                            multiline
                            rows={4}
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                        />
                    </Grid>
                </Grid>
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 3 }}>
                <Button onClick={handleClose} color="error">
                    Cancel
                </Button>
                <Button onClick={handleSubmit} variant="contained" color="primary">
                    Submit Application
                </Button>
            </DialogActions>
        </Dialog>
    );
}

ApplyLeaveModal.propTypes = {
    open: PropTypes.bool,
    onClose: PropTypes.func
};
