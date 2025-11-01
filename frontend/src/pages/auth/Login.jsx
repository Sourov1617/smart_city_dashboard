import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  InputAdornment,
  IconButton,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  Divider,
  Chip,
  alpha,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Login as LoginIcon,
  LocationCity,
  Security,
  Speed,
  Cloud,
  TrendingUp,
} from '@mui/icons-material';
import { login, reset } from '../../store/slices/authSlice';
import { useSnackbar } from 'notistack';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isError) {
      enqueueSnackbar(message, { variant: 'error' });
    }

    if (isSuccess || user) {
      navigate('/dashboard');
    }

    dispatch(reset());
  }, [user, isError, isSuccess, message, navigate, dispatch, enqueueSnackbar]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login(formData));
  };

  const features = [
    { icon: <Speed />, title: 'Real-time Monitoring', desc: 'Live city data' },
    { icon: <Security />, title: 'Secure Access', desc: 'Role-based auth' },
    { icon: <Cloud />, title: 'Cloud Based', desc: 'Access anywhere' },
    { icon: <TrendingUp />, title: 'Analytics', desc: 'Smart insights' },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, py: 4 }}>
        <Grid container spacing={4} alignItems="center" minHeight="100vh">
          {/* Left Side - Branding */}
          <Grid item xs={12} md={6} sx={{ display: { xs: 'none', md: 'block' } }}>
            <Box sx={{ color: 'white', pr: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <LocationCity sx={{ fontSize: 60, mr: 2 }} />
                <Box>
                  <Typography variant="h3" fontWeight={800} gutterBottom>
                    Smart City
                  </Typography>
                  <Typography variant="h3" fontWeight={800} sx={{ mt: -1 }}>
                    Dashboard
                  </Typography>
                </Box>
              </Box>
              
              <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
                Transforming urban living through intelligent data analytics and real-time monitoring
              </Typography>

              <Grid container spacing={2}>
                {features.map((feature, index) => (
                  <Grid item xs={6} key={index}>
                    <Card
                      sx={{
                        background: alpha('#ffffff', 0.15),
                        backdropFilter: 'blur(10px)',
                        color: 'white',
                        border: '1px solid rgba(255,255,255,0.2)',
                        transition: 'transform 0.3s',
                        '&:hover': {
                          transform: 'translateY(-5px)',
                          background: alpha('#ffffff', 0.2),
                        },
                      }}
                    >
                      <CardContent>
                        <Box sx={{ color: 'white', mb: 1 }}>
                          {feature.icon}
                        </Box>
                        <Typography variant="subtitle1" fontWeight={700}>
                          {feature.title}
                        </Typography>
                        <Typography variant="caption" sx={{ opacity: 0.8 }}>
                          {feature.desc}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>

              <Box sx={{ mt: 4, p: 3, background: alpha('#ffffff', 0.1), borderRadius: 2, border: '1px solid rgba(255,255,255,0.2)' }}>
                <Typography variant="body2" sx={{ opacity: 0.9 }}>
                  "The smart city dashboard has revolutionized how we monitor and manage our urban infrastructure. Real-time insights enable faster decision-making."
                </Typography>
                <Typography variant="caption" sx={{ mt: 1, display: 'block', fontWeight: 600 }}>
                  - City Operations Manager
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Right Side - Login Form */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={24}
              sx={{
                p: 4,
                borderRadius: 4,
                background: 'rgba(255, 255, 255, 0.98)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
              }}
            >
              <Box sx={{ textAlign: 'center', mb: 4 }}>
                <Chip
                  label="Secure Login"
                  color="primary"
                  size="small"
                  icon={<Security />}
                  sx={{ mb: 2 }}
                />
                <Typography variant="h4" fontWeight={800} gutterBottom color="primary.main">
                  Welcome Back
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Sign in to access your smart city dashboard
                </Typography>
              </Box>

              <Box component="form" onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  margin="normal"
                  required
                  autoFocus
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: 'primary.main',
                      },
                    },
                  }}
                />

                <TextField
                  fullWidth
                  label="Password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  margin="normal"
                  required
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      '&:hover fieldset': {
                        borderColor: 'primary.main',
                      },
                    },
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  size="large"
                  disabled={isLoading}
                  startIcon={isLoading ? <CircularProgress size={20} /> : <LoginIcon />}
                  sx={{
                    mt: 3,
                    mb: 2,
                    py: 1.5,
                    borderRadius: 2,
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                    '&:hover': {
                      boxShadow: '0 6px 20px rgba(102, 126, 234, 0.6)',
                      transform: 'translateY(-2px)',
                    },
                    transition: 'all 0.3s',
                  }}
                >
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </Button>

                <Divider sx={{ my: 3 }}>
                  <Chip label="Demo Accounts" size="small" />
                </Divider>

                <Box
                  sx={{
                    p: 2.5,
                    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
                    borderRadius: 2,
                    border: '2px dashed',
                    borderColor: 'primary.main',
                  }}
                >
                  <Typography variant="subtitle2" fontWeight={700} gutterBottom color="primary.main">
                    🔑 Quick Access Credentials
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    <Typography variant="caption" display="block" sx={{ fontFamily: 'monospace', bgcolor: 'white', p: 0.5, borderRadius: 1 }}>
                      <strong>Admin:</strong> admin@smartcity.com / password123
                    </Typography>
                    <Typography variant="caption" display="block" sx={{ fontFamily: 'monospace', bgcolor: 'white', p: 0.5, borderRadius: 1 }}>
                      <strong>Officer:</strong> officer@smartcity.com / password123
                    </Typography>
                    <Typography variant="caption" display="block" sx={{ fontFamily: 'monospace', bgcolor: 'white', p: 0.5, borderRadius: 1 }}>
                      <strong>Citizen:</strong> citizen@smartcity.com / password123
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ mt: 3, textAlign: 'center' }}>
                  <Typography variant="body2">
                    Don't have an account?{' '}
                    <Link
                      to="/register"
                      style={{
                        textDecoration: 'none',
                        color: '#667eea',
                        fontWeight: 700,
                      }}
                    >
                      Register here →
                    </Link>
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Login;
