// src/components/leaves-management/LeaveTableRow.jsx
import React from 'react';
import {
  TableRow,
  TableCell,
  Avatar,
  Box,
  Typography,
  Chip,
  Button,
  IconButton,
  Menu,
  MenuItem
} from '@mui/material';
import { MoreVertical, Eye, Check, X, Calendar, Clock } from 'lucide-react';
import { format } from 'date-fns';

const LeaveTableRow = ({ row }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const getStatusChip = (status) => {
    const statusConfig = {
      pending: { color: 'warning', label: 'Pending' },
      approved: { color: 'success', label: 'Approved' },
      denied: { color: 'error', label: 'Denied' }
    };

    const config = statusConfig[status] || { color: 'default', label: status };
    
    return (
      <Chip
        label={config.label}
        size="small"
        sx={{
          backgroundColor: `${config.color}.50`,
          color: `${config.color}.700`,
          fontWeight: 500,
          borderRadius: 1.5,
          border: `1px solid`,
          borderColor: `${config.color}.200`
        }}
      />
    );
  };

  const formatDateRange = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    
    if (startDate.getTime() === endDate.getTime()) {
      return format(startDate, 'MMM dd, yyyy');
    }
    
    const sameMonth = startDate.getMonth() === endDate.getMonth();
    const sameYear = startDate.getFullYear() === endDate.getFullYear();
    
    if (sameMonth && sameYear) {
      return `${format(startDate, 'MMM dd')} - ${format(endDate, 'dd, yyyy')}`;
    } else if (sameYear) {
      return `${format(startDate, 'MMM dd')} - ${format(endDate, 'MMM dd, yyyy')}`;
    } else {
      return `${format(startDate, 'MMM dd, yyyy')} - ${format(endDate, 'MMM dd, yyyy')}`;
    }
  };

  return (
    <TableRow hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
      {/* Employee Name */}
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar src={row.avatar} sx={{ width: 36, height: 36 }}>
            {row.employeeName.charAt(0)}
          </Avatar>
          <Box>
            <Typography variant="body2" fontWeight={600}>
              {row.employeeName}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {row.department}
            </Typography>
          </Box>
        </Box>
      </TableCell>

      {/* Leave Type */}
      <TableCell>
        <Chip
          label={row.leaveType}
          size="small"
          sx={{
            backgroundColor: 'primary.50',
            color: 'primary.700',
            fontWeight: 500,
            borderRadius: 1.5
          }}
        />
      </TableCell>

      {/* Dates */}
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Calendar size={16} color="#6B7280" />
          <Typography variant="body2">
            {formatDateRange(row.startDate, row.endDate)}
          </Typography>
        </Box>
      </TableCell>

      {/* Days */}
      <TableCell>
        <Typography variant="body2" fontWeight={600}>
          {row.days} day{row.days > 1 ? 's' : ''}
        </Typography>
      </TableCell>

      {/* Submitted */}
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Clock size={16} color="#6B7280" />
          <Typography variant="body2">
            {format(new Date(row.submittedDate), 'MMM dd, yyyy')}
          </Typography>
        </Box>
      </TableCell>

      {/* Status */}
      <TableCell>
        {getStatusChip(row.status)}
      </TableCell>

      {/* Actions */}
      <TableCell>
        <Box sx={{ display: 'flex', gap: 1 }}>
          {row.status === 'pending' ? (
            <>
              <Button
                variant="contained"
                size="small"
                startIcon={<Check size={16} />}
                sx={{ 
                  borderRadius: 2,
                  textTransform: 'none',
                  backgroundColor: 'success.main',
                  '&:hover': { backgroundColor: 'success.dark' }
                }}
                onClick={() => console.log('Approve', row.id)}
              >
                Approve
              </Button>
              <Button
                variant="outlined"
                size="small"
                startIcon={<X size={16} />}
                sx={{ 
                  borderRadius: 2,
                  textTransform: 'none',
                  borderColor: 'error.main',
                  color: 'error.main',
                  '&:hover': { 
                    borderColor: 'error.dark',
                    backgroundColor: 'error.50'
                  }
                }}
                onClick={() => console.log('Deny', row.id)}
              >
                Deny
              </Button>
            </>
          ) : (
            <Button
              variant="outlined"
              size="small"
              startIcon={<Eye size={16} />}
              sx={{ 
                borderRadius: 2,
                textTransform: 'none'
              }}
              onClick={() => console.log('View details', row.id)}
            >
              View Details
            </Button>
          )}
          
          <IconButton
            size="small"
            onClick={handleClick}
            sx={{ borderRadius: 1.5 }}
          >
            <MoreVertical size={18} />
          </IconButton>
          
          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <MenuItem onClick={handleClose}>View Full Details</MenuItem>
            <MenuItem onClick={handleClose}>Edit Request</MenuItem>
            <MenuItem onClick={handleClose}>Download Attachment</MenuItem>
            <MenuItem onClick={handleClose} sx={{ color: 'error.main' }}>
              Delete Request
            </MenuItem>
          </Menu>
        </Box>
      </TableCell>
    </TableRow>
  );
};

export default LeaveTableRow;