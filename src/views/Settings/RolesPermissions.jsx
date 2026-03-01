import React, { useState } from 'react';
import { Box, Grid } from '@mui/material';

import RoleHeader from '../../components/Settings/Roles-Permission-Manag/RoleHeader';
import PermissionModule from '../../components/Settings/Roles-Permission-Manag/PermissionModule';

import { modulesData } from '../../components/Settings/Roles-Permission-Manag/data';

const RolesPermissions = () => {
    // State to hold permission data
    const [permissionsData, setPermissionsData] = useState(modulesData);
    // State for filtering tabs
    const [activeTab, setActiveTab] = useState(0);

    // Handle Checkbox Change
    const handleCheckboxChange = (moduleId, permId, field, checked) => {
        setPermissionsData(prevData => prevData.map(module => {
            if (module.id !== moduleId) return module;

            return {
                ...module,
                permissions: module.permissions.map(perm => {
                    if (perm.id !== permId) return perm;
                    return { ...perm, [field]: checked };
                })
            };
        }));
    };

    // Handle Grant All
    const handleGrantAll = (moduleId) => {
        setPermissionsData(prevData => prevData.map(module => {
            if (module.id !== moduleId) return module;

            return {
                ...module,
                permissions: module.permissions.map(perm => ({
                    ...perm,
                    view: true,
                    create: perm.create !== null ? true : null,
                    edit: perm.edit !== null ? true : null,
                    delete: perm.delete !== null ? true : null,
                }))
            };
        }));
    };

    // Handle Revoke All
    const handleRevokeAll = (moduleId) => {
        setPermissionsData(prevData => prevData.map(module => {
            if (module.id !== moduleId) return module;

            return {
                ...module,
                permissions: module.permissions.map(perm => ({
                    ...perm,
                    view: false,
                    create: perm.create !== null ? false : null,
                    edit: perm.edit !== null ? false : null,
                    delete: perm.delete !== null ? false : null,
                }))
            };
        }));
    };

    // Filter Logic
    const getFilteredModules = () => {
        switch (activeTab) {
            case 0: return permissionsData; // All
            case 1: return permissionsData.filter(m => m.id === 'finance'); // Finance
            case 2: return permissionsData.filter(m => m.id === 'fleet'); // Fleet
            case 3: return permissionsData.filter(m => m.id === 'hr'); // HR (Note: Mock data needs HR module to show anything here)
            default: return permissionsData;
        }
    };

    return (
        <Box sx={{ minHeight: '100vh', p: 0 }}>
            <Grid container spacing={3}>
                {/* Right Content - Permissions Config - Full Width now */}
                <Grid size={{ xs: 12, md: 12 }}>
                    <RoleHeader
                        activeTab={activeTab}
                        onTabChange={(e, val) => setActiveTab(val)}
                    />

                    {/* Permission Modules List */}
                    {getFilteredModules().map((module) => (
                        <PermissionModule
                            key={module.id}
                            module={module}
                            onCheckboxChange={handleCheckboxChange}
                            onGrantAll={handleGrantAll}
                            onRevokeAll={handleRevokeAll}
                        />
                    ))}

                    {getFilteredModules().length === 0 && (
                        <Box sx={{ p: 4, textAlign: 'center', color: 'text.secondary' }}>
                            No modules found for this category.
                        </Box>
                    )}
                </Grid>
            </Grid>
        </Box>
    );
};

export default RolesPermissions;
