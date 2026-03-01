import PropTypes from 'prop-types';
import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';

// material-ui
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputAdornment from '@mui/material/InputAdornment';
import InputLabel from '@mui/material/InputLabel';
import Link from '@mui/material/Link';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';

// third party
import { useForm, Controller } from 'react-hook-form';

// project imports
// import { emailSchema, passwordSchema } from 'utils/validationSchema';

// assets
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

// ==============================|| AUTH - LOGIN ||============================== //

export default function AuthLogin({ inputSx }) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const navigate = useNavigate();

  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors }
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
      module: 'all'
    }
  });

  const onSubmit = (data) => {
    if (data.email === 'ADMIN' && data.password === 'admin') {
      localStorage.setItem('userModule', data.module);
      localStorage.setItem('userName', data.email);
      localStorage.setItem('isLoggedIn', 'true');

      const moduleRedirects = {
        all: '/dashboard/employee',
        'emp-dashboard': '/dashboard/employee',
        'hr-administration': '/hr/dashboard',
        'htst-operations': '/htst/dashboard',
        rota: '/rota/report-analysis',
        'fleet-management': '/fleet/dashboard',
        'vehicle-management': '/vehicle/dashboard',
        'finance-payroll': '/finance/hoursNcost',
        hirings: '/hirings/jobs-management',
        Settings: '/settings/general-settings',
        help: '/help/faqs'
      };

      navigate(moduleRedirects[data.module] || '/dashboard/employee');
    } else {
      setError('email', { type: 'manual', message: 'Invalid credentials' });
      setError('password', { type: 'manual', message: 'Invalid credentials' });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack sx={{ gap: 3 }}>
        <Box>
          <TextField
            id="outlined-basic"
            variant="outlined"
            {...register('email', { required: 'Username is required' })}
            placeholder="ADMIN"
            fullWidth
            label="Username"
            error={Boolean(errors.email)}
            sx={inputSx}
          />
          {errors.email?.message && <FormHelperText error>{errors.email.message}</FormHelperText>}
        </Box>

        <Box>
          <FormControl fullWidth error={Boolean(errors.password)}>
            <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
            <OutlinedInput
              {...register('password', { required: 'Password is required' })}
              id="outlined-adornment-password"
              type={isPasswordVisible ? 'text' : 'password'}
              name="password"
              label="Password"
              placeholder="admin"
              endAdornment={
                <InputAdornment position="end" sx={{ cursor: 'pointer' }} onClick={() => setIsPasswordVisible(!isPasswordVisible)}>
                  {isPasswordVisible ? <Visibility /> : <VisibilityOff />}
                </InputAdornment>
              }
              sx={inputSx}
            />
          </FormControl>
          <Stack
            direction="row"
            sx={{ alignItems: 'flex-start', justifyContent: errors.password ? 'space-between' : 'flex-end', width: 1, gap: 1 }}
          >
            {errors.password?.message && <FormHelperText error>{errors.password.message}</FormHelperText>}
            <Link
              component={RouterLink}
              underline="hover"
              variant="subtitle2"
              to="#"
              textAlign="right"
              sx={{ '&:hover': { color: 'primary.dark' }, mt: 0.375, whiteSpace: 'nowrap' }}
            >
              Forgot Password?
            </Link>
          </Stack>
        </Box>

        <Box>
          <FormControl fullWidth error={Boolean(errors.module)}>
            <InputLabel id="module-select-label">Select Module</InputLabel>
            <Controller
              name="module"
              control={control}
              render={({ field }) => (
                <Select
                  labelId="module-select-label"
                  id="module-select"
                  {...field}
                  label="Select Module"
                  sx={inputSx}
                >
                  <MenuItem value="emp-dashboard">Employee Dashboard</MenuItem>
                  <MenuItem value="hr-administration">HR & Administration</MenuItem>
                  <MenuItem value="htst-operations">HTST Operations</MenuItem>
                  <MenuItem value="rota">Rota Management</MenuItem>
                  <MenuItem value="fleet-management">Fleet Management</MenuItem>
                  <MenuItem value="vehicle-management">Vehicle Management</MenuItem>
                  <MenuItem value="finance-payroll">Finance & Payroll</MenuItem>
                  <MenuItem value="hirings">Hirings</MenuItem>
                  <MenuItem value="Settings">Settings</MenuItem>
                  <MenuItem value="help">Help</MenuItem>
                  <MenuItem value="all">All Modules</MenuItem>
                </Select>
              )}
            />
          </FormControl>
        </Box>
      </Stack>

      <Button type="submit" variant="contained" fullWidth sx={{ minWidth: 120, mt: { xs: 2, sm: 3 }, '& .MuiButton-endIcon': { ml: 1 } }}>
        Sign In
      </Button>
    </form>
  );
}

AuthLogin.propTypes = { inputSx: PropTypes.any };
