import { useState, useMemo } from 'react';

// material-ui
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import { useTheme } from '@mui/material/styles';

// project imports
import EmployeeFilterBar from 'components/HR & Administration/EmployeeManagement/EmployeeFilterBar';
import EmployeeProfilePanel from 'components/HR & Administration/EmployeeManagement/EmployeeProfilePanel';
import EmployeeTable from 'components/HR & Administration/EmployeeManagement/EmployeeTable';
import EmployeeModal from 'components/HR & Administration/EmployeeManagement/EmployeeModal';
import { GRID_SPACING } from 'config';

// data
import EMPLOYEES from 'data/employees';

// ==============================|| EMPLOYEE MANAGEMENT ||============================== //

const EmployeeManagement = () => {
    const theme = useTheme();
    const [employeesList, setEmployeesList] = useState(EMPLOYEES);
    const [selectedEmployee, setSelectedEmployee] = useState(null);

    // Modal State
    const [modalOpen, setModalOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState(null); // null means adding

    // Filter States
    const [searchQuery, setSearchQuery] = useState('');
    const [departmentFilter, setDepartmentFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [roleFilter, setRoleFilter] = useState('All');

    const handleEmployeeSelect = (employee) => {
        setSelectedEmployee(employee);
    };

    const handleOpenModal = (employee = null) => {
        setEditingEmployee(employee);
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        setModalOpen(false);
        setEditingEmployee(null);
    };

    const handleSaveEmployee = (employeeData) => {
        if (editingEmployee) {
            // Update
            const updatedList = employeesList.map(emp => emp.id === employeeData.id ? employeeData : emp);
            setEmployeesList(updatedList);
            if (selectedEmployee?.id === employeeData.id) {
                setSelectedEmployee(employeeData);
            }
        } else {
            // Add
            setEmployeesList([employeeData, ...employeesList]);
        }
    };

    // Filter Logic
    const filteredEmployees = useMemo(() => {
        return employeesList.filter(emp => {
            const matchesSearch =
                emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                emp.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                emp.role.toLowerCase().includes(searchQuery.toLowerCase());

            const matchesDept = departmentFilter === 'All' || emp.department === departmentFilter;
            const matchesStatus = statusFilter === 'All' || emp.status === statusFilter;
            const matchesRole = roleFilter === 'All' || emp.role.includes(roleFilter); // Loose match for role (e.g. 'Senior Developer' matches 'Developer')

            return matchesSearch && matchesDept && matchesStatus && matchesRole;
        });
    }, [searchQuery, departmentFilter, statusFilter, roleFilter]);


    return (
        <Grid container spacing={GRID_SPACING}>
            <Grid size={{ xs: 12 }}>
                <EmployeeFilterBar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    department={departmentFilter}
                    onDepartmentChange={setDepartmentFilter}
                    status={statusFilter}
                    onStatusChange={setStatusFilter}
                    role={roleFilter}
                    onRoleChange={setRoleFilter}
                    onAddEmployee={() => handleOpenModal()}
                />
            </Grid>
            <Grid size={{ xs: 12 }}>
                <Grid container spacing={GRID_SPACING}>
                    {/* Table Section */}
                    {/* 
                        Per requirements: 
                        "number 1 that table will have 12 col space... 
                        but when we click on any item ... that table will take 8 col ... 
                        so the remaining space 4 col will be taken by that new section"
                    */}
                    <Grid size={{ xs: 12, md: selectedEmployee ? 8 : 12 }} sx={{ transition: 'all 0.3s ease' }}>
                        <Paper sx={{ width: '100%', mb: 2 }}>
                            <EmployeeTable
                                employees={filteredEmployees}
                                onSelectEmployee={handleEmployeeSelect}
                                selectedEmployeeId={selectedEmployee?.id}
                            />
                        </Paper>
                    </Grid>

                    {/* Profile Panel Section */}
                    {selectedEmployee && (
                        <Grid size={{ xs: 12, md: 4 }} sx={{ animation: 'slideInRight 0.3s ease' }}>
                            <EmployeeProfilePanel
                                employee={selectedEmployee}
                                onUpdate={() => handleOpenModal(selectedEmployee)}
                            />
                        </Grid>
                    )}
                </Grid>
            </Grid>

            <EmployeeModal
                open={modalOpen}
                handleClose={handleCloseModal}
                employee={editingEmployee}
                onSave={handleSaveEmployee}
            />
        </Grid>
    );
};

export default EmployeeManagement;
