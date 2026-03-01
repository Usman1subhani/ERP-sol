import React from 'react';
import { Box, Typography, Stack, Avatar, List, ListItem, ListItemAvatar, ListItemText, Link } from '@mui/material';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined';
import EditNotificationsOutlinedIcon from '@mui/icons-material/EditNotificationsOutlined';
import { useTheme } from '@mui/material/styles';

const AlertItem = ({ title, subtitle, icon: Icon, color, bgcolor }) => {
    const theme = useTheme();
    return (
        <ListItem alignItems="flex-start" sx={{ px: 0, py: 1.5 }}>
            <ListItemAvatar>
                <Avatar variant="rounded" sx={{ bgcolor: bgcolor, color: color }}>
                    <Icon fontSize="small" />
                </Avatar>
            </ListItemAvatar>
            <ListItemText
                primary={<Typography variant="subtitle2" fontWeight={600}>{title}</Typography>}
                secondary={
                    <Typography variant="caption" color="text.secondary">
                        {subtitle}
                    </Typography>
                }
            />
        </ListItem>
    );
}


const AlertsReminders = () => {
    const theme = useTheme();

    return (
        <Box>
            <List sx={{ p: 0 }}>
                <AlertItem
                    title="Contract Renewal"
                    subtitle="Sarah Jenkins - Ends in 5 days"
                    icon={DescriptionOutlinedIcon}
                    color={theme.palette.warning.dark}
                    bgcolor={theme.palette.warning.light}
                />
                <AlertItem
                    title="Visa Expiry Alert"
                    subtitle="David Chen - Expires tomorrow"
                    icon={ErrorOutlineOutlinedIcon}
                    color={theme.palette.error.dark}
                    bgcolor={theme.palette.error.light}
                />
                <AlertItem
                    title="Probation Ending"
                    subtitle="Mark Smith - Review needed"
                    icon={EditNotificationsOutlinedIcon}
                    color={theme.palette.primary.dark}
                    bgcolor={theme.palette.primary.light}
                />
            </List>
            <Box sx={{ mt: 2, textAlign: 'center' }}>
                <Link href="#" underline="hover" sx={{ fontSize: '0.875rem' }}>
                    View All Notifications
                </Link>
            </Box>
        </Box>
    );
};

export default AlertsReminders;
