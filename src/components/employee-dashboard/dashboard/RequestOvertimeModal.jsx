import PropTypes from 'prop-types';
import { useState } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Grid,
    TextField,
    useMediaQuery,
    InputAdornment
} from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

// ==============================|| REQUEST OVERTIME MODAL ||============================== //

export default function RequestOvertimeModal({ open, onClose }) {
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

    const [date, setDate] = useState(null);
    const [duration, setDuration] = useState('');
    const [reason, setReason] = useState('');

    const handleSubmit = () => {
        // Handle form submission logic here
        console.log({ date, duration, reason });
        handleClose();
    };

    const handleClose = () => {
        setDate(null);
        setDuration('');
        setReason('');
        onClose();
    };

    return (
        <Dialog
            fullScreen={fullScreen}
            open={open}
            onClose={handleClose}
            aria-labelledby="request-overtime-dialog-title"
            maxWidth="sm"
            fullWidth
        >
            <DialogTitle id="request-overtime-dialog-title">Request Overtime</DialogTitle>
            <DialogContent>
                <Grid container spacing={3} sx={{ mt: 0.5 }}>
                    <Grid size={{ xs: 12, sm: 6, }}>
                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DatePicker
                                label="Date"
                                value={date}
                                onChange={(newValue) => setDate(newValue)}
                                slotProps={{
                                    textField: { fullWidth: true },
                                    popper: { sx: { zIndex: 1301 } }
                                }}
                            />
                        </LocalizationProvider>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6, }}>
                        <TextField
                            fullWidth
                            id="duration"
                            label="Duration"
                            type="number"
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                            InputProps={{
                                endAdornment: <InputAdornment position="end">Hours</InputAdornment>
                            }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, }}>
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
                    Submit Request
                </Button>
            </DialogActions>
        </Dialog>
    );
}

RequestOvertimeModal.propTypes = {
    open: PropTypes.bool,
    onClose: PropTypes.func
};
