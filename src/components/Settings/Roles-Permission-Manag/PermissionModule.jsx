import React from 'react';
import { Box, Card, Typography, Checkbox, Table, TableBody, TableCell, TableHead, TableRow, Stack, Button } from '@mui/material';
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';

const getIcon = (iconName) => {
    switch (iconName) {
        case 'finance': return <AccountBalanceOutlinedIcon />;
        case 'fleet': return <LocalShippingOutlinedIcon />;
        default: return <AccountBalanceOutlinedIcon />;
    }
};

const PermissionModule = ({ module, onGrantAll, onRevokeAll, onCheckboxChange }) => {
    return (
        <Card sx={{ mb: 4, borderRadius: 2, border: '1px solid', borderColor: 'divider' }} elevation={0}>
            {/* Header */}
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{
                        p: 1,
                        borderRadius: 1,
                        bgcolor: module.color === 'green' ? 'success.lighter' : 'warning.lighter',
                        color: module.color === 'green' ? 'success.main' : 'warning.main',
                        display: 'flex'
                    }}>
                        {getIcon(module.icon)}
                    </Box>
                    <Typography variant="h6" fontWeight="bold">{module.name}</Typography>
                </Stack>
                <Stack direction="row" spacing={2}>
                    <Button size="small" sx={{ fontSize: '0.7rem' }} onClick={() => onGrantAll(module.id)}>GRANT ALL</Button>
                    <Button size="small" color="error" sx={{ fontSize: '0.7rem' }} onClick={() => onRevokeAll(module.id)}>REVOKE ALL</Button>
                </Stack>
            </Box>

            {/* Permissions Table */}
            <Table size="small">
                <TableHead>
                    <TableRow sx={{ bgcolor: 'background.default' }}>
                        <TableCell sx={{ color: 'text.secondary', fontWeight: 'bold', fontSize: '0.7rem', py: 1.5 }}>PERMISSION SCOPE</TableCell>
                        <TableCell align="center" sx={{ color: 'text.secondary', fontWeight: 'bold', fontSize: '0.7rem', width: 80 }}>VIEW</TableCell>
                        <TableCell align="center" sx={{ color: 'text.secondary', fontWeight: 'bold', fontSize: '0.7rem', width: 80 }}>CREATE</TableCell>
                        <TableCell align="center" sx={{ color: 'text.secondary', fontWeight: 'bold', fontSize: '0.7rem', width: 80 }}>EDIT</TableCell>
                        <TableCell align="center" sx={{ color: 'text.secondary', fontWeight: 'bold', fontSize: '0.7rem', width: 80 }}>DELETE</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {module.permissions.map((perm) => (
                        <TableRow key={perm.id} hover>
                            <TableCell sx={{ py: 2 }}>
                                <Typography variant="subtitle2" fontWeight="bold">{perm.title}</Typography>
                                <Typography variant="caption" color="textSecondary">{perm.description}</Typography>
                            </TableCell>
                            <TableCell align="center">
                                <Checkbox
                                    checked={perm.view}
                                    size="small"
                                    onChange={(e) => onCheckboxChange(module.id, perm.id, 'view', e.target.checked)}
                                />
                            </TableCell>
                            <TableCell align="center">
                                {perm.create !== null ? (
                                    <Checkbox
                                        checked={perm.create}
                                        size="small"
                                        onChange={(e) => onCheckboxChange(module.id, perm.id, 'create', e.target.checked)}
                                    />
                                ) : <Typography variant="caption" color="textDisabled">N/A</Typography>}
                            </TableCell>
                            <TableCell align="center">
                                {perm.edit !== null ? (
                                    <Checkbox
                                        checked={perm.edit}
                                        size="small"
                                        onChange={(e) => onCheckboxChange(module.id, perm.id, 'edit', e.target.checked)}
                                    />
                                ) : <Typography variant="caption" color="textDisabled">N/A</Typography>}
                            </TableCell>
                            <TableCell align="center">
                                {perm.delete !== null ? (
                                    <Checkbox
                                        checked={perm.delete}
                                        size="small"
                                        onChange={(e) => onCheckboxChange(module.id, perm.id, 'delete', e.target.checked)}
                                    />
                                ) : <Typography variant="caption" color="textDisabled">N/A</Typography>}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Card>
    );
};

export default PermissionModule;
