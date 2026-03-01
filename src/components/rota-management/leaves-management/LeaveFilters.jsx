// src/components/rota-management/leaves-management/LeaveFilters.jsx
import React, { useState } from 'react';
import {
  Box,
  TextField,
  InputAdornment,
  Select,
  MenuItem,
  Button,
  Stack,
  IconButton
} from '@mui/material';
import { Search, Filter, Download, SlidersHorizontal } from 'lucide-react';

const LeaveFilters = () => {
  // Ideally prompts parent for state updates, keeping local for UI structure demo now
  const [leaveType, setLeaveType] = useState('all');
  const [status, setStatus] = useState('all');

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
      {/* Left: Search */}
      <Box sx={{ width: { xs: '100%', md: 400 } }}>
        <TextField
          fullWidth
          placeholder="Search employees..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search size={20} className="text-gray-400" />
              </InputAdornment>
            ),
            sx: { borderRadius: 2, bgcolor: '#F9FAFB', '& fieldset': { border: 'none' } } // Light grey background, no border
          }}
          size="small"
        />
      </Box>

      {/* Right: Filters & Actions */}
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>

        {/* Dropdowns */}
        <Select
          value={leaveType}
          onChange={(e) => setLeaveType(e.target.value)}
          displayEmpty
          size="small"
          sx={{ minWidth: 140, borderRadius: 2, bgcolor: '#fff', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#E5E7EB' } }}
        >
          <MenuItem value="all">All Types</MenuItem>
          <MenuItem value="annual">Annual</MenuItem>
          <MenuItem value="sick">Sick</MenuItem>
          <MenuItem value="unpaid">Unpaid</MenuItem>
        </Select>

        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          displayEmpty
          size="small"
          sx={{ minWidth: 140, borderRadius: 2, bgcolor: '#fff', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#E5E7EB' } }}
        >
          <MenuItem value="all">All Status</MenuItem>
          <MenuItem value="pending">Pending</MenuItem>
          <MenuItem value="approved">Approved</MenuItem>
          <MenuItem value="denied">Denied</MenuItem>
        </Select>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            sx={{
              borderRadius: 2,
              minWidth: 40,
              p: 1,
              borderColor: '#E5E7EB',
              color: '#374151',
              '&:hover': { bgcolor: '#F9FAFB', borderColor: '#D1D5DB' }
            }}
          >
            <SlidersHorizontal size={20} />
          </Button>

          <Button
            variant="outlined"
            sx={{
              borderRadius: 2,
              minWidth: 40,
              p: 1,
              borderColor: '#E5E7EB',
              color: '#374151',
              '&:hover': { bgcolor: '#F9FAFB', borderColor: '#D1D5DB' }
            }}
          >
            <Download size={20} />
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default LeaveFilters;