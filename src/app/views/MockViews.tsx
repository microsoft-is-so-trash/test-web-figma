import {
  Box, Typography, Avatar, Button, Paper, Divider,
  List, ListItem, ListItemAvatar, ListItemText, Badge, Chip,
  Switch, FormControlLabel,
} from '@mui/material';
import { useAppStore } from '../store';
import { useNavigate } from 'react-router';
import LogoutIcon from '@mui/icons-material/Logout';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SecurityIcon from '@mui/icons-material/Security';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import StarIcon from '@mui/icons-material/Star';
import VerifiedIcon from '@mui/icons-material/Verified';
import dayjs from 'dayjs';

// ─── Messages ────────────────────────────────────────────────────────────────
interface MockConversation {
  id: string;
  name: string;
  avatarColor: string;
  avatarLetter: string;
  lastMessage: string;
  time: string;
  unread: number;
  isOnline: boolean;
}

const CONVERSATIONS: MockConversation[] = [
  { id: '1', name: 'Bác Bảy Đắk Lắk', avatarColor: '#2E7D32', avatarLetter: 'B', lastMessage: 'Lô sầu riêng đã sẵn sàng, bác ship được thứ 2 nhé!', time: '14:30', unread: 2, isOnline: true },
  { id: '2', name: 'Cô Ba Miền Tây', avatarColor: '#E65100', avatarLetter: 'C', lastMessage: 'Cam VinhVinh đợt này ngọt lắm, bạn thử 10kg không?', time: '11:20', unread: 0, isOnline: false },
  { id: '3', name: 'Kỹ sư Kết Nối Xanh 🤖', avatarColor: '#81C784', avatarLetter: '🤖', lastMessage: 'Bạn có câu hỏi nào về nông nghiệp không? Tôi sẵn sàng tư vấn!', time: 'Hôm qua', unread: 0, isOnline: true },
  { id: '4', name: 'Anh Tuấn (Shipper)', avatarColor: '#1976D2', avatarLetter: 'T', lastMessage: 'Đơn #KNX-9981 sẽ được giao lúc 9h sáng mai ạ', time: 'Hôm qua', unread: 1, isOnline: false },
];

export function Messages() {
  return (
    <Box sx={{ minHeight: '100%', bgcolor: '#F5F7F2' }}>
      {/* Header */}
      <Box sx={{ bgcolor: '#2E7D32', color: 'white', px: 2, py: 2 }}>
        <Typography sx={{ fontWeight: 800, fontSize: '1.1rem' }}>💬 Tin Nhắn</Typography>
        <Typography sx={{ fontSize: '0.75rem', opacity: 0.8 }}>
          {CONVERSATIONS.filter(c => c.unread > 0).length} tin nhắn chưa đọc
        </Typography>
      </Box>

      <List sx={{ p: 1 }}>
        {CONVERSATIONS.map((conv, idx) => (
          <Box key={conv.id}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 3, mb: 0.5, overflow: 'hidden',
                '&:hover': { bgcolor: '#E8F5E9' },
                cursor: 'pointer', transition: 'background 0.2s',
                bgcolor: 'white',
              }}
            >
              <ListItem sx={{ py: 1.5, px: 2 }}>
                <ListItemAvatar>
                  <Badge
                    overlap="circular"
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                    variant="dot"
                    sx={{
                      '& .MuiBadge-badge': {
                        bgcolor: conv.isOnline ? '#4CAF50' : 'transparent',
                        border: '2px solid white',
                        width: 12, height: 12, borderRadius: '50%',
                      }
                    }}
                  >
                    <Avatar sx={{ bgcolor: conv.avatarColor, width: 48, height: 48, fontWeight: 700 }}>
                      {conv.avatarLetter}
                    </Avatar>
                  </Badge>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography sx={{ fontWeight: conv.unread > 0 ? 800 : 600, fontSize: '0.95rem' }}>
                        {conv.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">{conv.time}</Typography>
                    </Box>
                  }
                  secondary={
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 0.25 }}>
                      <Typography
                        variant="caption"
                        sx={{
                          color: conv.unread > 0 ? 'text.primary' : 'text.secondary',
                          fontWeight: conv.unread > 0 ? 600 : 400,
                          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                          maxWidth: '75%', display: 'block',
                        }}
                      >
                        {conv.lastMessage}
                      </Typography>
                      {conv.unread > 0 && (
                        <Box sx={{
                          width: 20, height: 20, borderRadius: '50%',
                          bgcolor: '#2E7D32', color: 'white',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.7rem', fontWeight: 800, flexShrink: 0,
                        }}>
                          {conv.unread}
                        </Box>
                      )}
                    </Box>
                  }
                />
              </ListItem>
            </Paper>
          </Box>
        ))}
      </List>

      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="caption" color="text.disabled">
          💬 Tính năng nhắn tin trực tiếp đang phát triển...
        </Typography>
      </Box>
    </Box>
  );
}

// ─── Profile ─────────────────────────────────────────────────────────────────
export function Profile() {
  const role = useAppStore(state => state.role);
  const orders = useAppStore(state => state.orders);
  const setRole = useAppStore(state => state.setRole);
  const navigate = useNavigate();

  const isFarmer = role === 'farmer';
  const completedOrders = orders.filter(o => o.status === 'completed').length;

  const handleLogout = () => {
    setRole(null);
    navigate('/login');
  };

  return (
    <Box sx={{ minHeight: '100%', bgcolor: '#F5F7F2', pb: 10 }}>
      {/* Profile Hero */}
      <Box sx={{
        background: 'linear-gradient(160deg, #1B5E20, #2E7D32, #43A047)',
        color: 'white',
        pt: 4, pb: 6,
        px: 2,
        textAlign: 'center',
        position: 'relative',
      }}>
        <Box sx={{ position: 'relative', display: 'inline-block', mb: 1.5 }}>
          <Avatar sx={{
            width: 80, height: 80, fontSize: '2rem',
            bgcolor: 'rgba(255,255,255,0.2)',
            border: '3px solid rgba(255,255,255,0.5)',
            fontWeight: 800,
          }}>
            {isFarmer ? '👨‍🌾' : '🛒'}
          </Avatar>
          <Box sx={{
            position: 'absolute', bottom: 0, right: -4,
            bgcolor: '#FFD54F', borderRadius: '50%',
            width: 26, height: 26,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '2px solid white',
          }}>
            <VerifiedIcon sx={{ fontSize: 14, color: '#1B5E20' }} />
          </Box>
        </Box>

        <Typography sx={{ fontWeight: 800, fontSize: '1.2rem', mb: 0.25 }}>
          {isFarmer ? 'Bác Bảy Đắk Lắk' : 'Người Mua Thông Thái'}
        </Typography>
        <Typography sx={{ fontSize: '0.8rem', opacity: 0.85, mb: 1.5 }}>
          {isFarmer ? '📍 Đắk Lắk · Nông dân 15 năm kinh nghiệm' : '📍 TP. Hồ Chí Minh · Thành viên từ 2024'}
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
          <Chip
            label={isFarmer ? '🌾 Nông Dân' : '🛒 Người Mua'}
            sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 700, border: '1px solid rgba(255,255,255,0.4)' }}
          />
          <Chip
            icon={<StarIcon sx={{ color: '#FFD54F !important', fontSize: '14px !important' }} />}
            label="4.9 ⭐"
            sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 700, border: '1px solid rgba(255,255,255,0.4)' }}
          />
        </Box>
      </Box>

      {/* Stats Row */}
      <Box sx={{ mx: 2, mt: -3, mb: 2 }}>
        <Paper elevation={2} sx={{ borderRadius: 3, p: 2, display: 'flex', bgcolor: 'white' }}>
          {[
            { label: isFarmer ? 'Lô đã bán' : 'Đơn đã mua', value: orders.length },
            { label: 'Hoàn thành', value: completedOrders },
            { label: isFarmer ? 'Đánh giá' : 'Tiết kiệm', value: isFarmer ? '4.9★' : '23%' },
          ].map((stat, i) => (
            <Box key={i} sx={{ flex: 1, textAlign: 'center', borderRight: i < 2 ? '1px solid #F0F0F0' : 'none' }}>
              <Typography sx={{ fontWeight: 800, fontSize: '1.3rem', color: '#2E7D32' }}>{stat.value}</Typography>
              <Typography variant="caption" color="text.secondary">{stat.label}</Typography>
            </Box>
          ))}
        </Paper>
      </Box>

      {/* Settings */}
      <Box sx={{ mx: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Paper elevation={0} sx={{ borderRadius: 3, bgcolor: 'white', border: '1px solid #E8EAE3', overflow: 'hidden' }}>
          {[
            { icon: <NotificationsIcon sx={{ color: '#FF6F00' }} />, label: 'Thông báo đơn hàng', hasSwitch: true },
            { icon: <SecurityIcon sx={{ color: '#1976D2' }} />, label: 'Bảo mật tài khoản', hasSwitch: false },
            { icon: <HelpOutlineIcon sx={{ color: '#7B1FA2' }} />, label: 'Trợ giúp & Hỗ trợ', hasSwitch: false },
          ].map((item, idx, arr) => (
            <Box key={idx}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1.75 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  {item.icon}
                  <Typography sx={{ fontSize: '0.95rem', fontWeight: 500 }}>{item.label}</Typography>
                </Box>
                {item.hasSwitch ? (
                  <Switch defaultChecked color="success" size="small" />
                ) : (
                  <Box sx={{ color: 'text.disabled', fontSize: '0.75rem' }}>›</Box>
                )}
              </Box>
              {idx < arr.length - 1 && <Divider sx={{ ml: 7 }} />}
            </Box>
          ))}
        </Paper>

        {/* App Info */}
        <Paper elevation={0} sx={{ borderRadius: 3, p: 2, bgcolor: '#E8F5E9', border: '1px solid #C8E6C9' }}>
          <Typography sx={{ fontWeight: 700, color: '#2E7D32', mb: 0.5, fontSize: '0.9rem' }}>🌱 Kết Nối Xanh</Typography>
          <Typography variant="caption" color="text.secondary">
            Phiên bản 1.0.0 · Hackathon 2026 · Nông nghiệp số Việt Nam
          </Typography>
        </Paper>

        {/* Logout */}
        <Button
          fullWidth
          variant="outlined"
          color="error"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{ borderRadius: 3, py: 1.5, fontWeight: 700, borderWidth: 1.5 }}
        >
          Đăng xuất
        </Button>
      </Box>
    </Box>
  );
}
