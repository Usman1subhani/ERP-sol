import React, { useState } from 'react';
import {
    Drawer,
    Box,
    Typography,
    Stack,
    IconButton,
    Chip,
    Avatar,
    TextField,
    Button,
    Divider,
    Paper,
    Checkbox,
    FormControlLabel
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import SendIcon from '@mui/icons-material/Send';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

const getStatusStyle = (status) => {
    switch (status) {
        case 'Open': return { color: '#3b82f6', bgcolor: '#eff6ff' };
        case 'In Progress': return { color: '#f59e0b', bgcolor: '#fffbeb' };
        case 'Resolved': return { color: '#10b981', bgcolor: '#ecfdf5' };
        case 'Closed': return { color: '#64748b', bgcolor: '#f3f4f6' };
        default: return { color: '#64748b', bgcolor: '#f3f4f6' };
    }
};

const getPriorityStyle = (priority) => {
    switch (priority) {
        case 'Urgent': return { color: '#dc2626', bgcolor: '#fef2f2' };
        case 'High': return { color: '#f59e0b', bgcolor: '#fffbeb' };
        case 'Medium': return { color: '#3b82f6', bgcolor: '#eff6ff' };
        case 'Low': return { color: '#10b981', bgcolor: '#ecfdf5' };
        default: return { color: '#64748b', bgcolor: '#f3f4f6' };
    }
};

const TicketDrawer = ({ open, onClose, ticket }) => {
    const [message, setMessage] = useState('');
    const [internalNote, setInternalNote] = useState(false);

    if (!ticket) return null;

    const statusStyle = getStatusStyle(ticket.status);
    const priorityStyle = getPriorityStyle(ticket.priority);

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {
                    width: { xs: '100%', sm: 500 },
                    bgcolor: '#f8fafc'
                }
            }}
        >
            {/* Header */}
            <Box sx={{ p: 2.5, bgcolor: 'white', borderBottom: '1px solid', borderColor: 'divider' }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Box>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                            <Typography variant="caption" sx={{ fontWeight: 800, color: 'primary.main', fontSize: '0.9rem' }}>
                                {ticket.id}
                            </Typography>
                            <Chip
                                label="ACTIVE"
                                size="small"
                                sx={{
                                    bgcolor: '#10b981',
                                    color: 'white',
                                    fontWeight: 800,
                                    fontSize: '0.6rem',
                                    height: 20
                                }}
                            />
                        </Stack>
                        <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                            Fleet Fuel Report Error
                        </Typography>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                            <Chip
                                label={ticket.status}
                                size="small"
                                sx={{
                                    bgcolor: statusStyle.bgcolor,
                                    color: statusStyle.color,
                                    fontWeight: 800,
                                    fontSize: '0.65rem'
                                }}
                            />
                            <Chip
                                label={ticket.priority}
                                size="small"
                                sx={{
                                    bgcolor: priorityStyle.bgcolor,
                                    color: priorityStyle.color,
                                    fontWeight: 800,
                                    fontSize: '0.65rem'
                                }}
                            />
                            <Chip
                                label={ticket.module}
                                size="small"
                                sx={{
                                    bgcolor: '#f1f5f9',
                                    color: 'text.primary',
                                    fontWeight: 700,
                                    fontSize: '0.65rem'
                                }}
                            />
                        </Stack>
                    </Box>
                    <IconButton onClick={onClose} size="small">
                        <CloseIcon />
                    </IconButton>
                </Stack>
            </Box>

            {/* Conversation */}
            <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
                {ticket.conversation.map((msg) => (
                    <Paper
                        key={msg.id}
                        sx={{
                            p: 2,
                            mb: 2,
                            bgcolor: msg.isAgent ? '#eff6ff' : 'white',
                            border: '1px solid',
                            borderColor: 'divider',
                            borderRadius: 3
                        }}
                    >
                        <Stack direction="row" spacing={1.5} sx={{ mb: 1.5 }}>
                            <Avatar src={msg.senderImg} sx={{ width: 32, height: 32 }} />
                            <Box sx={{ flex: 1 }}>
                                <Stack direction="row" justifyContent="space-between" alignItems="center">
                                    <Typography variant="caption" sx={{ fontWeight: 800 }}>
                                        {msg.sender}
                                    </Typography>
                                    <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: '0.7rem' }}>
                                        {msg.time}
                                    </Typography>
                                </Stack>
                            </Box>
                        </Stack>
                        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, mb: msg.attachment ? 1.5 : 0 }}>
                            {msg.message}
                        </Typography>
                        {msg.attachment && (
                            <Paper
                                sx={{
                                    p: 1.5,
                                    bgcolor: 'white',
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    borderRadius: 2,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 1
                                }}
                            >
                                <InsertDriveFileIcon sx={{ color: 'primary.main', fontSize: '1.2rem' }} />
                                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                                    {msg.attachment}
                                </Typography>
                            </Paper>
                        )}
                    </Paper>
                ))}
            </Box>

            {/* Reply Section */}
            <Box sx={{ p: 2, bgcolor: 'white', borderTop: '1px solid', borderColor: 'divider' }}>
                <TextField
                    fullWidth
                    multiline
                    rows={3}
                    placeholder="Type your message here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    sx={{
                        mb: 1.5,
                        '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            fontSize: '0.85rem'
                        }
                    }}
                />
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack direction="row" spacing={1} alignItems="center">
                        <IconButton size="small">
                            <AttachFileIcon fontSize="small" />
                        </IconButton>
                        <FormControlLabel
                            control={
                                <Checkbox
                                    size="small"
                                    checked={internalNote}
                                    onChange={(e) => setInternalNote(e.target.checked)}
                                />
                            }
                            label={
                                <Typography variant="caption" sx={{ fontSize: '0.75rem' }}>
                                    Internal Note
                                </Typography>
                            }
                        />
                    </Stack>
                    <Button
                        variant="contained"
                        endIcon={<SendIcon />}
                        sx={{
                            textTransform: 'none',
                            fontWeight: 700,
                            borderRadius: 2,
                            bgcolor: 'primary.main'
                        }}
                    >
                        Send Reply
                    </Button>
                </Stack>
            </Box>
        </Drawer>
    );
};

export default TicketDrawer;
