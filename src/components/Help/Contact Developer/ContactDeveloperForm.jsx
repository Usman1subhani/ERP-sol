import React, { useState, useRef } from 'react';
import {
    Box,
    Card,
    CardContent,
    Grid,
    Typography,
    TextField,
    MenuItem,
    Button,
    Stack,
    IconButton,
    InputAdornment,
    List,
    ListItem,
    ListItemText,
    ListItemSecondaryAction
} from '@mui/material';
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import BugReportOutlinedIcon from '@mui/icons-material/BugReportOutlined';
import AccessTimeOutlinedIcon from '@mui/icons-material/AccessTimeOutlined';
import MonitorHeartOutlinedIcon from '@mui/icons-material/MonitorHeartOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LaunchOutlinedIcon from '@mui/icons-material/LaunchOutlined';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import CodeIcon from '@mui/icons-material/Code';
import LinkIcon from '@mui/icons-material/Link';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import InsertDriveFileOutlinedIcon from '@mui/icons-material/InsertDriveFileOutlined';

// Project Import
import MainCard from 'components/cards/MainCard';
import { CATEGORIES, PRIORITIES } from './data/contactData';
const gridSpacing = 3;

const ContactDeveloperForm = () => {
    const [formData, setFormData] = useState({
        subject: '',
        category: 'bug_report',
        priority: 'low',
        description: ''
    });
    const [files, setFiles] = useState([]);
    const textareaRef = useRef(null);
    const fileInputRef = useRef(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpload = () => {
        fileInputRef.current?.click();
    };

    const handleFileSelect = (e) => {
        if (e.target.files) {
            const newFiles = Array.from(e.target.files);
            setFiles(prev => [...prev, ...newFiles]);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        if (e.dataTransfer.files) {
            const newFiles = Array.from(e.dataTransfer.files);
            setFiles(prev => [...prev, ...newFiles]);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const removeFile = (index) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const handleFormat = (type) => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const text = formData.description;
        const selectedText = text.substring(start, end);

        let newText = text;
        let newCursorPos = end;

        switch (type) {
            case 'bold':
                newText = text.substring(0, start) + `**${selectedText}**` + text.substring(end);
                newCursorPos = end + 4; // ** + ** only if no selection, but logic simpler to just add length
                if (selectedText) newCursorPos = end + 4;
                else newCursorPos = start + 2;
                break;
            case 'italic':
                newText = text.substring(0, start) + `*${selectedText}*` + text.substring(end);
                if (selectedText) newCursorPos = end + 2;
                else newCursorPos = start + 1;
                break;
            case 'list':
                const prefix = text.substring(0, start).endsWith('\n') || start === 0 ? '- ' : '\n- ';
                newText = text.substring(0, start) + prefix + selectedText + text.substring(end);
                newCursorPos = start + prefix.length + selectedText.length;
                break;
            case 'code':
                newText = text.substring(0, start) + '`' + selectedText + '`' + text.substring(end);
                if (selectedText) newCursorPos = end + 2;
                else newCursorPos = start + 1;
                break;
            case 'link':
                newText = text.substring(0, start) + `[${selectedText || 'text'}](url)` + text.substring(end);
                newCursorPos = start + 1; // Select 'text' ideally but simple cursor placement is fine
                break;
            default:
                break;
        }

        setFormData({ ...formData, description: newText });

        // Restore focus and cursor
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(newCursorPos, newCursorPos);
        }, 0);
    };

    const handleSubmit = () => {
        // Handle submit
        console.log('Submit: ', formData);
        console.log('Files: ', files);
    };

    return (
        <Grid container spacing={gridSpacing}>
            {/* <Grid item xs={12}>
                <Typography variant="h2" component="h1" gutterBottom>
                    Contact Technical Team
                </Typography>
                <Typography variant="body1" color="textSecondary" paragraph>
                    Found a bug or have an idea? Submit your technical requests directly to our development squad.
                </Typography>
            </Grid> */}

            {/* Left Column: Form */}
            <Grid size={{ xs: 12, md: 8 }}>
                <MainCard title={
                    <Stack direction="row" alignItems="center" spacing={1}>
                        <BugReportOutlinedIcon sx={{ fontSize: '1.3rem' }} />
                        <Typography variant="h4">Ticket Details</Typography>
                    </Stack>
                }>
                    <Grid container spacing={3}>
                        <Grid size={{ xs: 12 }}>
                            <Typography variant="subtitle1" gutterBottom>Subject</Typography>
                            <TextField
                                fullWidth
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Brief summary of the issue or request"
                                variant="outlined"
                            />
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Typography variant="subtitle1" gutterBottom>Category</Typography>
                            <TextField
                                select
                                fullWidth
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                variant="outlined"
                            >
                                {CATEGORIES.map((option) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Typography variant="subtitle1" gutterBottom>Priority Level</Typography>
                            <TextField
                                select
                                fullWidth
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                variant="outlined"
                            >
                                {PRIORITIES.map((option) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        {option.label}
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <Typography variant="subtitle1" gutterBottom>Description</Typography>
                            <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, p: 1, mb: 1 }}>
                                <Stack direction="row" spacing={1}>
                                    <IconButton size="small" onClick={() => handleFormat('bold')}><FormatBoldIcon sx={{ fontSize: '1rem' }} /></IconButton>
                                    <IconButton size="small" onClick={() => handleFormat('italic')}><FormatItalicIcon sx={{ fontSize: '1rem' }} /></IconButton>
                                    <IconButton size="small" onClick={() => handleFormat('list')}><FormatListBulletedIcon sx={{ fontSize: '1rem' }} /></IconButton>
                                    <IconButton size="small" onClick={() => handleFormat('code')}><CodeIcon sx={{ fontSize: '1rem' }} /></IconButton>
                                    <IconButton size="small" onClick={() => handleFormat('link')}><LinkIcon sx={{ fontSize: '1rem' }} /></IconButton>
                                </Stack>
                            </Box>
                            <TextField
                                fullWidth
                                multiline
                                rows={6}
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe the steps to reproduce the bug or the details of your request..."
                                variant="outlined"
                                inputRef={textareaRef}
                            />
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <Typography variant="subtitle1" gutterBottom>Attachments</Typography>
                            <Box
                                sx={{
                                    border: '2px dashed',
                                    borderColor: 'divider',
                                    borderRadius: 2,
                                    p: 4,
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    bgcolor: 'background.default',
                                    '&:hover': {
                                        borderColor: 'primary.main',
                                    }
                                }}
                                onClick={handleUpload}
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                            >
                                <input
                                    type="file"
                                    hidden
                                    multiple
                                    ref={fileInputRef}
                                    onChange={handleFileSelect}
                                />
                                <Stack alignItems="center" spacing={1}>
                                    <CloudUploadOutlinedIcon sx={{ fontSize: '2rem', color: '#616161' }} />
                                    <Typography variant="subtitle1">Drag and drop screenshots or logs here</Typography>
                                    <Typography variant="caption" color="textSecondary">PNG, JPG, PDF or LOG up to 10MB</Typography>
                                </Stack>
                            </Box>
                            {files.length > 0 && (
                                <List sx={{ mt: 2 }}>
                                    {files.map((file, index) => (
                                        <ListItem key={index} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, mb: 1 }}>
                                            <InsertDriveFileOutlinedIcon sx={{ mr: 2, color: 'text.secondary' }} />
                                            <ListItemText
                                                primary={file.name}
                                                secondary={`${(file.size / 1024).toFixed(1)} KB`}
                                            />
                                            <ListItemSecondaryAction>
                                                <IconButton edge="end" aria-label="delete" onClick={() => removeFile(index)}>
                                                    <DeleteOutlinedIcon />
                                                </IconButton>
                                            </ListItemSecondaryAction>
                                        </ListItem>
                                    ))}
                                </List>
                            )}
                        </Grid>

                        <Grid size={{ xs: 12 }}>
                            <Stack direction="row" justifyContent="flex-end" spacing={2} sx={{ mt: 2 }}>
                                <Button variant="outlined" color="secondary">Cancel</Button>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    endIcon={<SendOutlinedIcon sx={{ fontSize: '1rem' }} />}
                                    onClick={handleSubmit}
                                >
                                    Submit Ticket
                                </Button>
                            </Stack>
                            <Typography variant="caption" display="block" sx={{ mt: 2, color: 'text.secondary' }}>
                                By submitting, you agree that logs from your current session may be attached.
                            </Typography>
                        </Grid>
                    </Grid>
                </MainCard>
            </Grid>

            {/* Right Column: Info Panels */}
            <Grid size={{ xs: 12, md: 4 }}>
                <Stack spacing={gridSpacing}>

                    {/* Response Times */}
                    <Card variant="outlined" sx={{ bgcolor: 'background.paper' }}>
                        <CardContent>
                            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                                <AccessTimeOutlinedIcon sx={{ fontSize: '1.3rem', color: '#2196f3' }} />
                                <Typography variant="h4">Response Times</Typography>
                            </Stack>
                            <Stack spacing={2}>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Typography variant="body2">Critical Issues</Typography>
                                    <Box sx={{ bgcolor: 'error.light', color: 'error.dark', px: 1, py: 0.5, borderRadius: 1, fontSize: '0.75rem', fontWeight: 500 }}>&lt; 2 Hours</Box>
                                </Stack>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Typography variant="body2">Standard Bugs</Typography>
                                    <Box sx={{ bgcolor: 'primary.light', color: 'primary.dark', px: 1, py: 0.5, borderRadius: 1, fontSize: '0.75rem', fontWeight: 500 }}>24 Hours</Box>
                                </Stack>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Typography variant="body2">Feature Requests</Typography>
                                    <Box sx={{ bgcolor: 'grey.100', color: 'grey.700', px: 1, py: 0.5, borderRadius: 1, fontSize: '0.75rem', fontWeight: 500 }}>3-5 Days</Box>
                                </Stack>
                            </Stack>
                        </CardContent>
                    </Card>

                    {/* Current Status */}
                    <Card variant="outlined" sx={{ borderColor: 'primary.main' }}>
                        <CardContent>
                            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                                <MonitorHeartOutlinedIcon sx={{ fontSize: '1.3rem', color: '#2196f3' }} />
                                <Typography variant="h4" color="primary.dark">Current Status</Typography>
                            </Stack>
                            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
                                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'success.main' }} />
                                <Typography variant="subtitle1">All Systems Operational</Typography>
                            </Stack>
                            <Typography variant="body2" color="textSecondary">
                                Infrastructure and API services are running at 99.98% uptime for the last 30 days.
                            </Typography>
                        </CardContent>
                    </Card>

                    {/* Emergency Support */}
                    <Card variant="outlined" sx={{ bgcolor: 'background.paper' }}>
                        <CardContent>
                            <Typography variant="h5" gutterBottom>EMERGENCY SUPPORT</Typography>
                            <Typography variant="body2" color="textSecondary" paragraph>
                                For system-wide outages or data emergencies, contact our 24/7 technical hotline:
                            </Typography>
                            <Button
                                variant="text"
                                fullWidth
                                startIcon={<PhoneOutlinedIcon sx={{ fontSize: '1rem' }} />}
                                sx={{ justifyContent: 'flex-start', color: 'text.primary', bgcolor: 'grey.50', mb: 1, '&:hover': { bgcolor: 'grey.100' } }}
                            >
                                +92 332 588-DEV-OPS
                            </Button>
                            <Button
                                variant="text"
                                fullWidth
                                startIcon={<EmailOutlinedIcon sx={{ fontSize: '1rem' }} />}
                                sx={{ justifyContent: 'flex-start', color: 'text.primary', bgcolor: 'grey.50', '&:hover': { bgcolor: 'grey.100' } }}
                            >
                                usman.subhani@thexsol.com
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Self-Help Resources */}
                    <Box>
                        <Typography variant="caption" sx={{ textTransform: 'uppercase', fontWeight: 500, color: 'text.secondary', mb: 2, display: 'block' }}>
                            SELF-HELP RESOURCES
                        </Typography>
                        <Stack spacing={1}>
                            <Button
                                variant="text"
                                endIcon={<LaunchOutlinedIcon sx={{ fontSize: '0.9rem' }} />}
                                sx={{ justifyContent: 'space-between', color: 'primary.main', textTransform: 'none' }}
                            >
                                Developer Docs
                            </Button>
                            <Button
                                variant="text"
                                endIcon={<LaunchOutlinedIcon sx={{ fontSize: '0.9rem' }} />}
                                sx={{ justifyContent: 'space-between', color: 'primary.main', textTransform: 'none' }}
                            >
                                Release Notes v2.4.0
                            </Button>
                            <Button
                                variant="text"
                                endIcon={<LaunchOutlinedIcon sx={{ fontSize: '0.9rem' }} />}
                                sx={{ justifyContent: 'space-between', color: 'primary.main', textTransform: 'none' }}
                            >
                                API Reference
                            </Button>
                        </Stack>
                    </Box>
                </Stack>
            </Grid>
        </Grid>
    );
};

export default ContactDeveloperForm;
