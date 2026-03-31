import { Box, Typography, Button, Divider, Chip } from '@mui/material';
import { useAppStore } from '../store';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';

export function Login() {
  const setRole = useAppStore(state => state.setRole);
  const navigate = useNavigate();

  const handleRoleSelect = (role: 'farmer' | 'buyer') => {
    setRole(role);
    if (role === 'farmer') navigate('/community');
    else navigate('/explore');
  };

  return (
    <Box
      sx={{
        height: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(160deg, #1B5E20 0%, #2E7D32 40%, #388E3C 70%, #43A047 100%)',
        color: 'white',
        p: 3,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decorative circles */}
      <Box sx={{ position: 'absolute', top: -80, right: -80, width: 240, height: 240, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.06)' }} />
      <Box sx={{ position: 'absolute', bottom: -60, left: -60, width: 180, height: 180, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.05)' }} />
      <Box sx={{ position: 'absolute', top: '30%', left: -40, width: 120, height: 120, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.04)' }} />

      {/* Logo Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        style={{ textAlign: 'center', marginBottom: 48 }}
      >
        <Box sx={{ fontSize: 72, mb: 1, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }}>
          🌱
        </Box>
        <Typography
          sx={{
            fontSize: '2rem',
            fontWeight: 700,
            letterSpacing: '-0.5px',
            textShadow: '0 2px 8px rgba(0,0,0,0.3)',
            mb: 0.5,
          }}
        >
          KẾT NỐI XANH
        </Typography>
        <Typography
          sx={{
            fontSize: '1rem',
            opacity: 0.85,
            fontStyle: 'italic',
            textShadow: '0 1px 4px rgba(0,0,0,0.2)',
          }}
        >
          Nông sản Thật · Giá trị Thật
        </Typography>
      </motion.div>

      {/* Role Selection Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
        style={{ width: '100%', maxWidth: 400 }}
      >
        <Box
          sx={{
            bgcolor: 'rgba(255,255,255,0.12)',
            backdropFilter: 'blur(20px)',
            borderRadius: 4,
            p: 3,
            border: '1px solid rgba(255,255,255,0.2)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
          }}
        >
          <Typography sx={{ textAlign: 'center', mb: 2.5, opacity: 0.9, fontWeight: 500, fontSize: '0.95rem' }}>
            Bạn là ai?
          </Typography>

          {/* Farmer Button */}
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={() => handleRoleSelect('farmer')}
            sx={{
              mb: 2,
              py: 2,
              borderRadius: 3,
              bgcolor: 'white',
              color: '#1B5E20',
              '&:hover': { bgcolor: '#F1F8E9' },
              boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
              transition: 'all 0.2s ease',
              '&:active': { transform: 'scale(0.98)' },
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <span style={{ fontSize: 24 }}>👨‍🌾</span>
                <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: '#1B5E20' }}>
                  TÔI LÀ NÔNG DÂN
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '0.78rem', color: '#388E3C', opacity: 0.85 }}>
                Bán hàng & Hỏi đáp kỹ thuật
              </Typography>
            </Box>
          </Button>

          {/* Buyer Button */}
          <Button
            fullWidth
            variant="outlined"
            size="large"
            onClick={() => handleRoleSelect('buyer')}
            sx={{
              py: 2,
              borderRadius: 3,
              borderColor: 'rgba(255,255,255,0.6)',
              color: 'white',
              '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' },
              transition: 'all 0.2s ease',
              '&:active': { transform: 'scale(0.98)' },
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <span style={{ fontSize: 24 }}>🛒</span>
                <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: 'white' }}>
                  TÔI LÀ NGƯỜI MUA
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '0.78rem', opacity: 0.75 }}>
                Tìm nông sản tươi quanh đây
              </Typography>
            </Box>
          </Button>

          <Divider sx={{ my: 2.5, borderColor: 'rgba(255,255,255,0.25)', '&::before, &::after': { borderColor: 'rgba(255,255,255,0.25)' } }}>
            <Typography sx={{ fontSize: '0.75rem', opacity: 0.6, px: 1 }}>hoặc</Typography>
          </Divider>

          {/* Zalo Fake OAuth Button */}
          <Button
            fullWidth
            sx={{
              py: 1.5,
              borderRadius: 3,
              bgcolor: '#0068FF',
              color: 'white',
              fontSize: '0.875rem',
              fontWeight: 600,
              '&:hover': { bgcolor: '#0052CC' },
              display: 'flex',
              gap: 1,
            }}
          >
            <Box sx={{
              width: 24, height: 24, borderRadius: '50%',
              bgcolor: 'white', color: '#0068FF',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 900, fontSize: '0.75rem',
            }}>Z</Box>
            Đăng nhập bằng Zalo
          </Button>
        </Box>
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <Typography sx={{ mt: 4, fontSize: '0.75rem', opacity: 0.5, textAlign: 'center' }}>
          Kết Nối Xanh · Hackathon 2026 · Nông nghiệp số
        </Typography>
      </motion.div>
    </Box>
  );
}
