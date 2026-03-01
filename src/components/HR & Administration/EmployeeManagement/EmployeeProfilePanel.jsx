import PropTypes from 'prop-types';
import { useState } from 'react';

// material-ui
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

// icons
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
import BlockTwoToneIcon from '@mui/icons-material/BlockTwoTone';
import EmailTwoToneIcon from '@mui/icons-material/EmailTwoTone';
import PhoneTwoToneIcon from '@mui/icons-material/PhoneTwoTone';
import BusinessTwoToneIcon from '@mui/icons-material/BusinessTwoTone';
import LocationOnTwoToneIcon from '@mui/icons-material/LocationOnTwoTone';

function TabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`profile-tabpanel-${index}`}
            aria-labelledby={`profile-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box sx={{ p: 2 }}>
                    {children}
                </Box>
            )}
        </div>
    );
}

TabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired
};

function a11yProps(index) {
    return {
        id: `profile-tab-${index}`,
        'aria-controls': `profile-tabpanel-${index}`
    };
}

const EmployeeProfilePanel = ({ employee, onUpdate }) => {
    const theme = useTheme();
    const [value, setValue] = useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    if (!employee) return null;

    return (
        <Card sx={{ border: '1px solid', borderColor: theme.palette.divider, height: '100%' }}>
            {/* Header Section with Blue Background */}
            <Box sx={{
                height: 100,
                background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                position: 'relative'
            }} />

            <CardContent sx={{ pt: 0 }}>
                <Grid container spacing={2}>
                    <Grid size xs={12}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <Avatar
                                src={employee.img}
                                alt={employee.name}
                                sx={{
                                    width: 100,
                                    height: 100,
                                    border: '4px solid #fff',
                                    marginTop: -6,
                                    bgcolor: theme.palette.primary.main
                                }}
                            />
                            <Box sx={{ mt: 1 }}>
                                <IconButton
                                    size="small"
                                    sx={{ bgcolor: theme.palette.grey[100], mr: 1 }}
                                    onClick={onUpdate}
                                >
                                    <EditTwoToneIcon fontSize="small" />
                                </IconButton>
                                <IconButton size="small" sx={{ bgcolor: theme.palette.grey[100] }}>
                                    <BlockTwoToneIcon fontSize="small" />
                                </IconButton>
                            </Box>
                        </Box>

                        <Box sx={{ mt: 2 }}>
                            <Typography variant="h4">{employee.name}</Typography>
                            <Typography variant="body1" color="textSecondary" sx={{ mb: 1 }}>{employee.role}</Typography>
                            <Stack direction="row" spacing={1}>
                                <Chip
                                    icon={<BusinessTwoToneIcon fontSize="small" />}
                                    label={employee.jobType}
                                    size="medium"
                                    variant="outlined"
                                    color="primary"
                                />
                                <Chip
                                    icon={<LocationOnTwoToneIcon fontSize="small" />}
                                    label={employee.location}
                                    size="medium"
                                    variant="outlined"
                                />
                            </Stack>
                        </Box>
                    </Grid>

                    <Grid item xs={12}>
                        <Tabs value={value} onChange={handleChange} aria-label="profile tabs">
                            <Tab label="Personal" {...a11yProps(0)} />
                            <Tab label="Employment" {...a11yProps(1)} />
                            <Tab label="Docs" {...a11yProps(2)} />
                        </Tabs>
                    </Grid>
                </Grid>

                {/* <Divider sx={{ my: 1 }} /> */}

                <TabPanel value={value} index={0}>
                    <Typography variant="h5" sx={{ mb: 2 }}>CONTACT INFORMATION</Typography>

                    <Card sx={{ mb: 3 }}>
                        <CardContent>
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <Stack
                                        direction="row"
                                        spacing={2}
                                        alignItems="center"
                                        onClick={onUpdate}
                                        sx={{ cursor: 'pointer', '&:hover': { opacity: 0.7 } }}
                                    >
                                        <Avatar sx={{ bgcolor: theme.palette.primary.light, color: theme.palette.primary.main }}>
                                            <EmailTwoToneIcon />
                                        </Avatar>
                                        <Box>
                                            <Typography variant="caption" color="textSecondary">Email Address</Typography>
                                            <Typography variant="body2" sx={{ fontWeight: 500 }}>{employee.email}</Typography>
                                        </Box>
                                    </Stack>
                                </Grid>
                                <Grid item xs={12}>
                                    <Stack
                                        direction="row"
                                        spacing={2}
                                        alignItems="center"
                                        onClick={onUpdate}
                                        sx={{ cursor: 'pointer', '&:hover': { opacity: 0.7 } }}
                                    >
                                        <Avatar sx={{ bgcolor: theme.palette.primary.light, color: theme.palette.primary.main }}>
                                            <PhoneTwoToneIcon />
                                        </Avatar>
                                        <Box>
                                            <Typography variant="caption" color="textSecondary">Phone Number</Typography>
                                            <Typography variant="body2" sx={{ fontWeight: 500 }}>{employee.phone}</Typography>
                                        </Box>
                                    </Stack>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>

                    <Typography variant="h5" sx={{ mb: 2 }}>EMPLOYMENT DETAILS</Typography>
                    <Card sx={{ mb: 3 }}>
                        <CardContent>
                            <Grid container spacing={2}>
                                <Grid size={{ xs: 12, sm: 6, lg: 6 }} onClick={onUpdate} sx={{ cursor: 'pointer', '&:hover': { opacity: 0.7 } }}>
                                    <Typography variant="caption" color="textSecondary">Employee ID</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: 500 }}>{employee.id}</Typography>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6, lg: 6 }} onClick={onUpdate} sx={{ cursor: 'pointer', '&:hover': { opacity: 0.7 } }}>
                                    <Typography variant="caption" color="textSecondary">Joining Date</Typography>
                                    <Typography variant="body1" sx={{ fontWeight: 500 }}>{employee.joiningDate}</Typography>
                                </Grid>
                                <Grid size={{ xs: 12 }} onClick={onUpdate} sx={{ cursor: 'pointer', '&:hover': { opacity: 0.7 } }}>
                                    <Typography variant="caption" color="textSecondary">Reports To</Typography>
                                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                                        <Avatar src="" sx={{ width: 24, height: 24 }} />
                                        <Typography variant="body2">{employee.reportsTo}</Typography>
                                    </Stack>
                                </Grid>
                            </Grid>
                        </CardContent>
                    </Card>

                    <Typography variant="h5" sx={{ mb: 2 }}>LEAVE BALANCE</Typography>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                            <Card variant="outlined" sx={{ textAlign: 'center', py: 1 }}>
                                <Typography variant="h4" color="primary">{employee.leaves?.annual || 0}</Typography>
                                <Typography variant="caption" color="textSecondary">ANNUAL</Typography>
                            </Card>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                            <Card variant="outlined" sx={{ textAlign: 'center', py: 1 }}>
                                <Typography variant="h4" color="warning.main">{employee.leaves?.sick || 0}</Typography>
                                <Typography variant="caption" color="textSecondary">SICK</Typography>
                            </Card>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
                            <Card variant="outlined" sx={{ textAlign: 'center', py: 1 }}>
                                <Typography variant="h4" color="info.main">{employee.leaves?.casual || 0}</Typography>
                                <Typography variant="caption" color="textSecondary">CASUAL</Typography>
                            </Card>
                        </Grid>
                    </Grid>
                </TabPanel>

                <TabPanel value={value} index={1}>
                    <Typography variant="body1">Employment details go here...</Typography>
                </TabPanel>

                <TabPanel value={value} index={2}>
                    <Typography variant="body1">Documents go here...</Typography>
                </TabPanel>
            </CardContent>
        </Card >
    );
};

EmployeeProfilePanel.propTypes = {
    employee: PropTypes.object,
    onUpdate: PropTypes.func
};

export default EmployeeProfilePanel;
