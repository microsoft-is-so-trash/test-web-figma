import { Box, Typography, Paper, Chip, Button, Avatar } from '@mui/material';
import { useAppStore, Order } from '../store';
import { useNavigate } from 'react-router';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import InventoryIcon from '@mui/icons-material/Inventory';
import PaymentIcon from '@mui/icons-material/Payment';

dayjs.locale('vi');

const STATUS_CONFIG: Record<Order['status'], { label: string; color: string; bgcolor: string; icon: React.ReactNode }> = {
  paid: {
    label: 'Đã thanh toán',
    color: '#1B5E20',
    bgcolor: '#E8F5E9',
    icon: <PaymentIcon sx={{ fontSize: 16 }} />,
  },
  confirmed: {
    label: 'Đã xác nhận',
    color: '#0277BD',
    bgcolor: '#E1F5FE',
    icon: <CheckCircleIcon sx={{ fontSize: 16 }} />,
  },
  packing: {
    label: 'Đang đóng gói',
    color: '#E65100',
    bgcolor: '#FFF3E0',
    icon: <InventoryIcon sx={{ fontSize: 16 }} />,
  },
  shipping: {
    label: 'Đang giao hàng',
    color: '#4A148C',
    bgcolor: '#F3E5F5',
    icon: <LocalShippingIcon sx={{ fontSize: 16 }} />,
  },
  completed: {
    label: 'Hoàn thành',
    color: '#1B5E20',
    bgcolor: '#E8F5E9',
    icon: <CheckCircleIcon sx={{ fontSize: 16 }} />,
  },
};

const STATUS_PROGRESS: Record<Order['status'], number> = {
  paid: 20,
  confirmed: 40,
  packing: 60,
  shipping: 80,
  completed: 100,
};

function OrderCard({ order }: { order: Order }) {
  const navigate = useNavigate();
  const config = STATUS_CONFIG[order.status] || STATUS_CONFIG.paid;
  const progress = STATUS_PROGRESS[order.status] || 0;

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 3,
        overflow: 'hidden',
        border: '1px solid #E8EAE3',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        '&:hover': { boxShadow: '0 4px 16px rgba(0,0,0,0.1)', transform: 'translateY(-1px)' },
        '&:active': { transform: 'scale(0.99)' },
        bgcolor: 'white',
      }}
      onClick={() => navigate(`/order-details/${order.id}`)}
    >
      {/* Status color bar */}
      <Box sx={{ height: 4, bgcolor: '#E8EAE3', position: 'relative' }}>
        <Box sx={{
          position: 'absolute', left: 0, top: 0, height: '100%',
          width: `${progress}%`,
          bgcolor: config.color,
          transition: 'width 0.5s ease',
          borderRadius: '0 2px 2px 0',
        }} />
      </Box>

      <Box sx={{ p: 2 }}>
        {/* Header row */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', color: '#2E7D32' }}>
              #{order.id}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {dayjs(order.timestamp).format('HH:mm · DD/MM/YYYY')}
            </Typography>
          </Box>
          <Box sx={{
            display: 'flex', alignItems: 'center', gap: 0.5,
            bgcolor: config.bgcolor, px: 1.25, py: 0.5, borderRadius: 3,
          }}>
            <Box sx={{ color: config.color, display: 'flex', alignItems: 'center' }}>{config.icon}</Box>
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 700, color: config.color }}>
              {config.label}
            </Typography>
          </Box>
        </Box>

        {/* Product info */}
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', mb: 1.5 }}>
          <Avatar sx={{ bgcolor: '#E8F5E9', width: 40, height: 40 }}>
            <ShoppingBagIcon sx={{ color: '#2E7D32', fontSize: 22 }} />
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: '0.95rem', lineHeight: 1.3 }}>
              {order.productName}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {order.quantity?.toLocaleString()} {order.unit} · {order.seller || 'Nông dân'}
            </Typography>
          </Box>
          <ArrowForwardIosIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
        </Box>

        {/* Price & CTA */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="caption" color="text.secondary">Tổng tiền</Typography>
            <Typography sx={{ fontWeight: 800, fontSize: '1.1rem', color: '#E65100' }}>
              {order.totalPrice.toLocaleString('vi-VN')}đ
            </Typography>
          </Box>
          <Button
            variant="outlined"
            size="small"
            sx={{ borderRadius: 3, fontSize: '0.8rem', borderColor: '#2E7D32', color: '#2E7D32' }}
          >
            Xem chi tiết
          </Button>
        </Box>
      </Box>
    </Paper>
  );
}

export function Orders() {
  const orders = useAppStore(state => state.orders);
  const role = useAppStore(state => state.role);

  return (
    <Box sx={{ minHeight: '100%', bgcolor: '#F5F7F2' }}>
      {/* Header */}
      <Box sx={{
        bgcolor: '#2E7D32',
        color: 'white',
        px: 2,
        py: 2.5,
      }}>
        <Typography sx={{ fontWeight: 800, fontSize: '1.15rem' }}>
          {role === 'farmer' ? '📦 Đơn Bán Của Tôi' : '🛒 Lịch Sử Mua Hàng'}
        </Typography>
        <Typography sx={{ fontSize: '0.8rem', opacity: 0.8, mt: 0.25 }}>
          {orders.length} đơn hàng · Cập nhật tự động
        </Typography>
      </Box>

      <Box sx={{ p: 1.5 }}>
        {orders.length === 0 ? (
          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            py: 10,
            gap: 2,
          }}>
            <Box sx={{ fontSize: 64 }}>🛒</Box>
            <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600 }}>
              Chưa có đơn hàng nào
            </Typography>
            <Typography variant="body2" color="text.disabled" sx={{ textAlign: 'center' }}>
              {role === 'buyer'
                ? 'Khám phá bản đồ để tìm nông sản tươi gần bạn!'
                : 'Đăng bài bán hàng trong Cộng Đồng để nhận đơn!'}
            </Typography>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}
