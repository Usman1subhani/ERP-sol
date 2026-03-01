
import React from 'react';
import {
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Box,
    Typography,
    Avatar
} from '@mui/material';
import { format, startOfWeek, addDays, getDaysInMonth, startOfMonth, isSameDay, parseISO } from 'date-fns';
import EMPLOYEES from '../../../data/employees';

const ShiftCalendar = ({ viewMode, currentDate, shifts }) => {
    // Generate date columns based on view mode
    const getColumns = () => {
        let columns = [];
        if (viewMode === 'day') {
            columns = [currentDate];
        } else if (viewMode === 'week') {
            const start = startOfWeek(currentDate, { weekStartsOn: 1 });
            for (let i = 0; i < 7; i++) {
                columns.push(addDays(start, i));
            }
        } else if (viewMode === 'month') {
            const start = startOfMonth(currentDate);
            const days = getDaysInMonth(currentDate);
            for (let i = 0; i < days; i++) {
                columns.push(addDays(start, i));
            }
        }
        return columns;
    };

    const columns = getColumns();

    const getShiftForCell = (employeeId, date) => {
        return shifts.filter(s =>
            s.employeeId === employeeId &&
            isSameDay(parseISO(s.date), date)
        );
    };

    return (
        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2 }}>
            <Table sx={{ tableLayout: 'fixed', minWidth: viewMode === 'month' ? 3000 : '100%' }}>
                <TableHead sx={{ bgcolor: 'grey.50' }}>
                    <TableRow>
                        <TableCell sx={{ width: 250, borderRight: '1px solid', borderColor: 'divider', position: 'sticky', left: 0, bgcolor: 'grey.50', zIndex: 10 }}>
                            EMPLOYEE
                        </TableCell>
                        {columns.map((date, index) => (
                            <TableCell key={index} align="center" sx={{ borderRight: '1px solid', borderColor: 'divider', minWidth: 150 }}>
                                <Typography variant="subtitle2" sx={{ fontWeight: 700, textTransform: 'uppercase' }}>
                                    {format(date, 'EEE, dd')}
                                </Typography>
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {EMPLOYEES.map((employee) => (
                        <TableRow key={employee.id}>
                            {/* Employee ID / Info */}
                            <TableCell sx={{ borderRight: '1px solid', borderColor: 'divider', position: 'sticky', left: 0, bgcolor: 'background.paper', zIndex: 10 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Avatar src={employee.img} sx={{ width: 32, height: 32 }}>{employee.name.charAt(0)}</Avatar>
                                    <Box>
                                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{employee.name}</Typography>
                                        <Typography variant="caption" color="text.secondary">{employee.role}</Typography>
                                    </Box>
                                </Box>
                            </TableCell>

                            {/* Date Cells */}
                            {columns.map((date, index) => {
                                const dayShifts = getShiftForCell(employee.id, date);
                                return (
                                    <TableCell key={index} sx={{ borderRight: '1px solid', borderColor: 'divider', p: 1, verticalAlign: 'top', height: 100 }}>
                                        {dayShifts.map((shift) => (
                                            <Box
                                                key={shift.id}
                                                sx={{
                                                    p: 1,
                                                    mb: 1,
                                                    borderRadius: 1,
                                                    bgcolor: `${shift.color}20`, // 20% opacity using hex
                                                    borderLeft: `4px solid ${shift.color}`,
                                                    cursor: 'pointer',
                                                    '&:hover': { opacity: 0.9 }
                                                }}
                                            >
                                                <Typography variant="caption" display="block" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                                    {shift.startTime} - {shift.endTime}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {shift.type === 'opening' ? 'Opening Shift' : shift.type === 'closing' ? 'Closing Shift' : 'Shift'}
                                                </Typography>
                                            </Box>
                                        ))}
                                    </TableCell>
                                );
                            })}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default ShiftCalendar;
