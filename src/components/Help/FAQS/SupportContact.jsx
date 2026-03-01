import React from 'react';
import { Box, Paper, Typography, Stack, Button } from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import EmailIcon from '@mui/icons-material/Email';

const SupportContact = () => {
    return (
        <Paper
            sx={{
                p: 4,
                borderRadius: 4,
                bgcolor: 'primary.main',
                color: 'white',
                textAlign: 'center',
                mt: 4
            }}
        >
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
                Can't find what you're looking for?
            </Typography>
            <Typography variant="body2" sx={{ mb: 3, opacity: 0.9 }}>
                Our expert support team is ready to help you with your specific ERP challenges.
            </Typography>
            <Stack direction="row" spacing={2} justifyContent="center">
                <Button
                    variant="contained"
                    startIcon={<ChatIcon />}
                    sx={{
                        bgcolor: 'white',
                        color: 'primary.main',
                        textTransform: 'none',
                        fontWeight: 700,
                        px: 3,
                        borderRadius: 2,
                        '&:hover': { bgcolor: '#f1f5f9' }
                    }}
                >
                    Live Chat
                </Button>
                <Button
                    variant="outlined"
                    startIcon={<EmailIcon />}
                    sx={{
                        borderColor: 'white',
                        color: 'white',
                        textTransform: 'none',
                        fontWeight: 700,
                        px: 3,
                        borderRadius: 2,
                        '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' }
                    }}
                >
                    Email Support
                </Button>
            </Stack>
        </Paper>
    );
};

export default SupportContact;
