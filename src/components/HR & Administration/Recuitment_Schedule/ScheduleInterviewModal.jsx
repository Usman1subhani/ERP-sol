import React, { useState } from 'react';
import PropTypes from 'prop-types';
import dayjs from 'dayjs';

// material-ui
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Grid,
    TextField,
    MenuItem,
    Select,
    InputLabel,
    FormControl,
    OutlinedInput,
    Chip,
    Box
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

// project imports
import { candidates, jobs } from './data';

const ScheduleInterviewModal = ({ open, handleClose }) => {
    const [selectedCandidates, setSelectedCandidates] = useState([]);
    const [selectedJob, setSelectedJob] = useState('');
    const [interviewDate, setInterviewDate] = useState(dayjs());
    const [message, setMessage] = useState('');

    const handleCandidateChange = (event) => {
        const {
            target: { value }
        } = event;
        setSelectedCandidates(typeof value === 'string' ? value.split(',') : value);
    };

    const handleSend = () => {
        const interviewData = {
            candidates: selectedCandidates,
            job: selectedJob,
            date: interviewDate.format('YYYY-MM-DD'),
            message: message
        };
        console.log('Scheduling Interview:', interviewData);
        // Simulate sending email
        alert('Interview scheduled and emails sent to selected candidates!');
        handleClose();
        // Reset state
        setSelectedCandidates([]);
        setSelectedJob('');
        setInterviewDate(dayjs());
        setMessage('');
    };

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ fontWeight: 600, fontSize: '1.25rem' }}>Schedule Interview</DialogTitle>
            <DialogContent dividers>
                <Grid container spacing={3} sx={{ mt: 0.5 }}>
                    <Grid size={{ xs: 12 }}>
                        <FormControl fullWidth size="medium">
                            <InputLabel id="job-select-label">Select Job Role</InputLabel>
                            <Select
                                labelId="job-select-label"
                                value={selectedJob}
                                label="Select Job Role"
                                onChange={(e) => setSelectedJob(e.target.value)}
                            >
                                {jobs.map((job) => (
                                    <MenuItem key={job.id} value={job.title}>
                                        {job.title}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <FormControl fullWidth size="medium">
                            <InputLabel id="candidates-select-label">Select Candidates</InputLabel>
                            <Select
                                labelId="candidates-select-label"
                                multiple
                                value={selectedCandidates}
                                onChange={handleCandidateChange}
                                input={<OutlinedInput label="Select Candidates" />}
                                renderValue={(selected) => (
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                        {selected.map((value) => (
                                            <Chip key={value} label={value} size="small" />
                                        ))}
                                    </Box>
                                )}
                            >
                                {candidates.map((candidate) => (
                                    <MenuItem key={candidate.id} value={candidate.name}>
                                        {candidate.name} ({candidate.job})
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                                label="Interview Date"
                                value={interviewDate}
                                onChange={(newValue) => setInterviewDate(newValue)}
                                slotProps={{
                                    textField: { fullWidth: true, size: 'medium' },
                                    popper: {
                                        sx: {
                                            zIndex: 10000
                                        }
                                    }
                                }}
                            />
                        </LocalizationProvider>
                    </Grid>

                    <Grid size={{ xs: 12, md: 12 }}>
                        <TextField
                            fullWidth
                            label="Message / Note"
                            multiline
                            rows={4}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Type your message to candidates here..."
                        />
                    </Grid>
                </Grid>
            </DialogContent>
            <DialogActions sx={{ px: 3, py: 2 }}>
                <Button onClick={handleClose} color="error" sx={{ textTransform: 'none' }}>
                    Cancel
                </Button>
                <Button
                    onClick={handleSend}
                    variant="contained"
                    color="primary"
                    sx={{ textTransform: 'none' }}
                    disabled={!selectedJob || selectedCandidates.length === 0}
                >
                    Send Message (Email)
                </Button>
            </DialogActions>
        </Dialog>
    );
};

ScheduleInterviewModal.propTypes = {
    open: PropTypes.bool.isRequired,
    handleClose: PropTypes.func.isRequired
};

export default ScheduleInterviewModal;
