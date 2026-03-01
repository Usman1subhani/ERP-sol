import React from 'react';
import { Box, Card, Typography, Chip, Stack, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Link } from '@mui/material';
import GavelOutlinedIcon from '@mui/icons-material/GavelOutlined';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

import { privacyDocumentsData } from './data';

const PrivacyDocuments = () => {
    return (
        <Card sx={{ p: 3, height: '100%', borderRadius: 4 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={3}>
                <Stack direction="row" spacing={2}>
                    <Box sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        backgroundColor: '#FFEBEE',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#F44336'
                    }}>
                        <GavelOutlinedIcon />
                    </Box>
                    <Box>
                        <Typography variant="h5" fontWeight="bold">Privacy Documents</Typography>
                        <Typography variant="caption" color="textSecondary">VERSIONING & ASSIGNMENT</Typography>
                    </Box>
                </Stack>
                <Button variant="contained" size="small" sx={{ bgcolor: '#212121', color: 'white', '&:hover': { bgcolor: '#424242' }, textTransform: 'none', borderRadius: 2 }}>
                    New Version
                </Button>
            </Stack>

            <TableContainer>
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 'bold' }}>DOCUMENT NAME</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 'bold' }}>PLATFORM</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 'bold' }}>VERSION</TableCell>
                            <TableCell align="right" sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 'bold' }}>ACTION</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {privacyDocumentsData.map((row) => (
                            <TableRow key={row.id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                <TableCell component="th" scope="row" sx={{ fontWeight: 500 }}>
                                    {row.name}
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label={row.platform}
                                        size="small"
                                        sx={{
                                            borderRadius: 1,
                                            bgcolor: row.platform === 'WEB' ? '#E3F2FD' : row.platform === 'MOBILE' ? '#F3E5F5' : '#F5F5F5',
                                            color: row.platform === 'WEB' ? '#1976D2' : row.platform === 'MOBILE' ? '#9C27B0' : '#616161',
                                            fontSize: '0.65rem',
                                            fontWeight: 'bold',
                                            height: 20
                                        }}
                                    />
                                </TableCell>
                                <TableCell sx={{ color: 'text.secondary' }}>{row.version}</TableCell>
                                <TableCell align="right">
                                    <Link href="#" underline="hover" sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>
                                        View
                                    </Link>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                <Link href="#" underline="hover" sx={{ display: 'flex', alignItems: 'center', fontSize: '0.75rem', color: 'text.secondary' }}>
                    View Full Archive <OpenInNewIcon sx={{ fontSize: 12, ml: 0.5 }} />
                </Link>
            </Box>
        </Card>
    );
};

export default PrivacyDocuments;
