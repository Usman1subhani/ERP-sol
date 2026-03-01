// src/components/rota-management/leaves-management/LeaveStats.jsx
import React from 'react';
import { Grid, Paper, Typography, Box } from '@mui/material';
import { CheckCircle, Clock, XCircle } from 'lucide-react';
import { FaUmbrellaBeach } from 'react-icons/fa'; // Using FontAwesome for beach/umbrella if available, or fallback

const StatCard = ({ title, value, icon, color, subText, subTextColor }) => {
  return (
    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 4,
          // border: '1px solid',
          // borderColor: 'divider',
          height: '100%',
          width: '260px',
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          // transition: 'all 0.2s',
          // '&:hover': {
          //   transform: 'translateY(-2px)',
          //   boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
          // }
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 500 }}>
            {title}
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
            {value}
          </Typography>
          {subText && (
            <Typography variant="caption" sx={{
              bgcolor: `${subTextColor || 'warning'}.50`,
              color: `${subTextColor || 'warning'}.main`,
              px: 1,
              py: 0.5,
              borderRadius: 1,
              fontWeight: 600,
              display: 'inline-block'
            }}>
              {subText}
            </Typography>
          )}
        </Box>

        {/* Background Icon */}
        <Box
          sx={{
            position: 'absolute',
            right: 0,
            top: 0,
            color: `${color}.main`,
            opacity: 0.10,
            transform: 'rotate(-10deg)',
            zIndex: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {/* Clone element to adjust size if it's a React Element, or render if Component */}
          {React.cloneElement(icon, { size: 100 })}
        </Box>
      </Paper>
    </Grid>
  );
};

const LeaveStats = ({ stats }) => {
  return (
    <>
      <StatCard
        title="Pending Approval"
        value={stats.pending}
        icon={<Clock />}
        color="warning" // Orange
        subText="! Requires attention"
        subTextColor="warning"
      />
      <StatCard
        title="Approved This Month"
        value={stats.approved}
        icon={<CheckCircle />}
        color="success" // Green
        subText="+2 from last month"
        subTextColor="success"
      />
      <StatCard
        title="Currently On Leave"
        value={stats.onLeave}
        icon={<FaUmbrellaBeach />} // Make sure react-icons is installed or use fallback
        color="info" // Blue
        subText="Today" // Icon calendar fallback
        subTextColor="info"
      />
      <StatCard
        title="Rejected"
        value={stats.rejected}
        icon={<XCircle />}
        color="error"
        subText="Total"
        subTextColor="error"
      />
    </>
  );
};

export default LeaveStats;