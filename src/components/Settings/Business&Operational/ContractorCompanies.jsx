import React from 'react';
import { Box, Card, Typography, Button, TextField, InputAdornment, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, Stack } from '@mui/material';
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';

import { contractorCompaniesData } from './data';

const ContractorCompanies = () => {
    return (
        <Card sx={{ p: 3, borderRadius: 4, mb: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <BusinessOutlinedIcon sx={{ color: '#2196F3' }} />
                    <Typography variant="h5" fontWeight="bold">Contractor Companies</Typography>
                </Stack>
                <TextField
                    placeholder="Search contractors by name, contact or status..."
                    size="small"
                    sx={{ width: 400, bgcolor: '#F5F5F5', '& .MuiOutlinedInput-notchedOutline': { border: 'none' }, borderRadius: 2 }}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon color="action" />
                            </InputAdornment>
                        ),
                    }}
                />
            </Stack>

            <TableContainer>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 'bold' }}>COMPANY NAME</TableCell>
                            <TableCell sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 'bold' }}>CONTACT</TableCell>
                            <TableCell align="center" sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 'bold' }}>ASSIGNED ROUTES</TableCell>
                            <TableCell align="center" sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 'bold' }}>STATUS</TableCell>
                            <TableCell align="right" sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 'bold' }}>ACTIONS</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {contractorCompaniesData.map((row) => (
                            <TableRow key={row.id}>
                                <TableCell sx={{ fontWeight: 'bold' }}>{row.companyName}</TableCell>
                                <TableCell sx={{ color: 'text.secondary' }}>{row.contact}</TableCell>
                                <TableCell align="center">
                                    <Chip
                                        label={`${row.assignedRoutes} Routes`}
                                        size="small"
                                        sx={{
                                            bgcolor: '#E3F2FD',
                                            color: '#1976D2',
                                            fontWeight: 'bold',
                                            borderRadius: 1
                                        }}
                                    />
                                </TableCell>
                                <TableCell align="center">
                                    <Chip
                                        label={row.status}
                                        size="small"
                                        sx={{
                                            bgcolor: row.status === 'Active' ? '#E8F5E9' : row.status === 'Pending' ? '#FFF3E0' : '#F5F5F5',
                                            color: row.status === 'Active' ? '#2E7D32' : row.status === 'Pending' ? '#FF9800' : '#757575',
                                            fontWeight: 'bold',
                                            borderRadius: 1,
                                            minWidth: 70
                                        }}
                                    />
                                </TableCell>
                                <TableCell align="right">
                                    <Button size="small" sx={{ textTransform: 'none', fontWeight: 'bold' }}>Edit</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </Card>
    );
};

export default ContractorCompanies;
