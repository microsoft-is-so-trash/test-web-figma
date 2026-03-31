import { Outlet, useLocation, useNavigate } from 'react-router';
import { Box, BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import ExploreIcon from '@mui/icons-material/Explore';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ChatIcon from '@mui/icons-material/Chat';
import PersonIcon from '@mui/icons-material/Person';
import PeopleIcon from '@mui/icons-material/People';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import { useAppStore } from '../store';
import { useEffect } from 'react';

export function AppShell() {
  const role = useAppStore(state => state.role);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!role && location.pathname !== '/login') {
      navigate('/login');
    }
  }, [role, location, navigate]);

  if (!role || location.pathname === '/login') {
    return <Outlet />;
  }

  const buyerNav = [
    { label: 'Khám Phá', icon: <ExploreIcon />, path: '/explore' },
    { label: 'Đơn Hàng', icon: <ShoppingCartIcon />, path: '/orders' },
    { label: 'Tin Nhắn', icon: <ChatIcon />, path: '/messages' },
    { label: 'Hồ Sơ', icon: <PersonIcon />, path: '/profile' },
  ];

  const farmerNav = [
    { label: 'Cộng Đồng', icon: <PeopleIcon />, path: '/community' },
    { label: 'Đơn Bán', icon: <LocalShippingIcon />, path: '/orders' },
    { label: 'Tin Nhắn', icon: <ChatIcon />, path: '/messages' },
    { label: 'Hồ Sơ', icon: <PersonIcon />, path: '/profile' },
  ];

  const currentNav = role === 'buyer' ? buyerNav : farmerNav;
  const currentPath = location.pathname.startsWith('/order-details') ? '/orders' : location.pathname;

  return (
    <Box sx={{
      height: '100dvh',
      display: 'flex',
      flexDirection: 'column',
      bgcolor: 'background.default',
      overflow: 'hidden',
    }}>
      <Box sx={{ flexGrow: 1, overflowY: 'auto', position: 'relative', display: 'flex', flexDirection: 'column' }}>
        <Outlet />
      </Box>

      <Paper
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1100,
          borderRadius: '16px 16px 0 0',
          overflow: 'hidden',
        }}
        elevation={8}
      >
        <BottomNavigation
          showLabels
          value={currentPath}
          onChange={(_, newValue) => navigate(newValue)}
          sx={{
            bgcolor: '#F0F3ED',
            height: 72,
            '& .Mui-selected': {
              color: '#1B5E20',
            },
            '& .MuiBottomNavigationAction-root': {
              minWidth: 'auto',
              py: 1,
            },
            '& .Mui-selected .MuiSvgIcon-root': {
              bgcolor: '#A5D6A7',
              borderRadius: 3,
              p: '4px 12px',
              transition: 'all 0.2s ease',
            },
          }}
        >
          {currentNav.map((item) => (
            <BottomNavigationAction
              key={item.path}
              label={item.label}
              icon={item.icon}
              value={item.path}
              sx={{
                fontSize: '0.65rem',
                '& .MuiBottomNavigationAction-label': {
                  fontSize: '0.65rem',
                  '&.Mui-selected': { fontSize: '0.65rem', fontWeight: 600 }
                }
              }}
            />
          ))}
        </BottomNavigation>
      </Paper>
    </Box>
  );
}
