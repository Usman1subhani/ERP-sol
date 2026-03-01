// src/components/rota-management/leaves-management/LeaveTable.jsx
import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Box,
  Typography,
  Avatar,
  Chip,
  IconButton,
  Stack,
  Tooltip
} from '@mui/material';
import {
  CheckCircle,
  X,
  FileText,
  Eye,
  Trash,
  RotateCw as ArrowClockwise // Lucide 'RotateCw' is close to ArrowClockwise
} from 'lucide-react';

const LeaveTable = ({ data, onUpdateStatus, onDelete }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const paginatedData = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  const handleAction = (type, row) => {
    if (type === 'approve') {
      onUpdateStatus(row.id, 'approved');
    } else if (type === 'decline') {
      // User said "if he cancel that then it will be denied / rejected"
      onUpdateStatus(row.id, 'denied');
    } else if (type === 'delete') {
      onDelete(row.id);
    }
    // Other actions not wired to state in this demo
    console.log('Action:', type, row);
  };

  return (
    <>
      <TableContainer>
        <Table sx={{ minWidth: 1000 }}>
          <TableHead sx={{ backgroundColor: 'grey.50' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '0.75rem', textAlign: 'center' }}>EMPLOYEE</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '0.75rem' }}>LEAVE TYPE</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '0.75rem' }}>DURATION</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '0.75rem' }}>TOTAL DAYS</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '0.75rem' }}>SUBMITTED</TableCell>
              <TableCell sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '0.75rem', }}>STATUS</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600, color: 'text.secondary', fontSize: '0.75rem', textAlign: 'center' }}>ACTIONS</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map((row) => {
              const isApproved = row.status === 'approved';

              return (
                <TableRow key={row.id} hover sx={{ '& td': { borderBottom: '1px solid #f0f0f0' } }}>
                  {/* Employee */}
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar
                        src={row.avatar}
                        alt={row.employeeName}
                        sx={{ bgcolor: '#eff6ff', color: 'primary.main', fontSize: 14, fontWeight: 600 }}
                      >
                        {row.employeeName.charAt(0)}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600}>{row.employeeName}</Typography>
                        <Typography variant="caption" color="text.secondary">{row.role || 'Designation'}</Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  {/* Leave Type */}
                  <TableCell>
                    <Chip
                      label={row.leaveType}
                      size="small"
                      sx={{
                        bgcolor: row.leaveType === 'Sick Leave' ? '#fee2e2' : '#f3e8ff', // Pink/Purple mock logic
                        color: row.leaveType === 'Sick Leave' ? '#ef4444' : '#9333ea',
                        borderRadius: 1,
                        fontWeight: 300
                      }}
                    />
                  </TableCell>

                  {/* Duration */}
                  <TableCell>
                    <Typography variant="body2" fontWeight={200}>{row.startDate} -</Typography>
                    <Typography variant="body2" fontWeight={200}>{row.endDate}</Typography>
                  </TableCell>

                  {/* Total Days */}
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">{row.days} Days</Typography>
                  </TableCell>

                  {/* Submitted */}
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">{row.submittedDate}</Typography>
                  </TableCell>

                  {/* Status */}
                  <TableCell>
                    <Chip
                      label={row.status.charAt(0).toUpperCase() + row.status.slice(1)}
                      size="small"
                      sx={{
                        minWidth: 80,
                        bgcolor: row.status === 'approved' ? '#ecfdf5' : row.status === 'denied' ? '#fef2f2' : '#fffbeb',
                        color: row.status === 'approved' ? '#059669' : row.status === 'denied' ? '#ef4444' : '#d97706',
                        borderRadius: 4,
                        fontWeight: 400,
                        '& .MuiChip-label': { px: 2 }
                      }}
                      icon={row.status === 'approved' ?
                        <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'currentColor', ml: 1 }} />
                        : <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'currentColor', ml: 1 }} />
                      }
                    />
                  </TableCell>

                  {/* Actions */}
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <Tooltip title={isApproved ? 'Cancel Approval' : 'Approve'}>
                        <IconButton
                          sx={{
                            backgroundColor: isApproved ? '#E0E0E0' : '#E6F9F1',
                            color: isApproved ? '#757575' : 'green',
                            '&:hover': {
                              backgroundColor: isApproved ? '#E0E0E0' : '#C0E8D6',
                            },
                            borderRadius: 1.5,
                            p: 1,
                          }}
                          onClick={() => handleAction(isApproved ? 'decline' : 'approve', row)}
                        >
                          {isApproved ? <X size={18} /> : <CheckCircle size={15} />}
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="View ID Card">
                        <IconButton
                          sx={{
                            backgroundColor: '#E8EFFC',
                            color: '#377DFFFF',
                            '&:hover': {
                              backgroundColor: '#C1D6F0',
                            },
                            borderRadius: 1.5,
                            p: 1,
                          }}
                          onClick={() => handleAction('viewIDCard', row)}
                        >
                          <FileText size={15} />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          onClick={() => handleAction('delete', row)}
                          sx={{
                            backgroundColor: 'rgba(255, 234, 234, 1)',
                            color: 'red',
                            '&:hover': {
                              backgroundColor: 'rgba(255, 210, 210, 1)',
                            },
                            borderRadius: 1.5,
                            p: 1,
                          }}
                        >
                          <Trash size={15} />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        p: 2,
        borderTop: '1px solid',
        borderColor: 'divider'
      }}>
        <Typography variant="body2" color="text.secondary">
          Showing {page * rowsPerPage + 1} to {Math.min((page + 1) * rowsPerPage, data.length)} of {data.length} entries
        </Typography>
        <TablePagination
          component="div"
          count={data.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50]}
          sx={{ border: 'none' }}
        />
      </Box>
    </>
  );
};

export default LeaveTable;