import PropTypes from 'prop-types';
import { useState } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import { Box, Typography, Stack, Grid, CardActionArea } from '@mui/material';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';

// project imports
import MainCard from 'components/cards/MainCard';
import ApplyLeaveModal from './ApplyLeaveModal';
import RequestOvertimeModal from './RequestOvertimeModal';

// ==============================|| QUICK ACTIONS ||============================== //

const ActionButton = ({ icon: Icon, label, onClick }) => {
    const theme = useTheme();
    return (
        <MainCard content={false} sx={{ height: '100%', textAlign: 'center' }}>
            <CardActionArea onClick={onClick} sx={{ height: '100%', py: 2, px: 4 }}>
                <Stack alignItems="center" spacing={2}>
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: 45,
                            height: 45,
                            borderRadius: '50%',
                            bgcolor: theme.palette.primary.light,
                            color: theme.palette.primary.dark
                        }}
                    >
                        <Icon fontSize="medium" />
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {label}
                    </Typography>
                </Stack>
            </CardActionArea>
        </MainCard>
    );
};

ActionButton.propTypes = {
    icon: PropTypes.elementType,
    label: PropTypes.string,
    onClick: PropTypes.func
};

export default function QuickActions() {
    const [openLeaveModal, setOpenLeaveModal] = useState(false);
    const [openOvertimeModal, setOpenOvertimeModal] = useState(false);

    const actions = [
        { label: 'Apply Leave', icon: FlightTakeoffIcon, action: () => setOpenLeaveModal(true) },
        { label: 'Request Overtime', icon: ReceiptLongIcon, action: () => setOpenOvertimeModal(true) }
        // { label: 'Expenses', icon: ReceiptLongIcon }
    ];

    return (
        <Box>
            <Grid container spacing={3}>
                {actions.map((action, index) => (
                    <Grid size={{ xs: 12, sm: 6, lg: 6 }} key={index}>
                        <ActionButton icon={action.icon} label={action.label} onClick={action.action} />
                    </Grid>
                ))}
            </Grid>

            {/* Modals */}
            <ApplyLeaveModal open={openLeaveModal} onClose={() => setOpenLeaveModal(false)} />
            <RequestOvertimeModal open={openOvertimeModal} onClose={() => setOpenOvertimeModal(false)} />
        </Box>
    );
}
