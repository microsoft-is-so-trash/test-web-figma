import { Box, Typography, Paper, IconButton, Button, Chip } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import StorefrontIcon from '@mui/icons-material/Storefront';
import InventoryIcon from '@mui/icons-material/Inventory';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import PaymentIcon from '@mui/icons-material/Payment';
import { useAppStore, Order } from '../store';
import { useParams, useNavigate } from 'react-router';
import { useEffect } from 'react';
import dayjs from 'dayjs';
import confetti from 'canvas-confetti';

const STATUS_STAGES: Order['status'][] = ['paid', 'confirmed', 'packing', 'shipping', 'completed'];

interface StageConfig {
  key: Order['status'];
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  time: string;
}

const STAGE_CONFIGS: StageConfig[] = [
  { key: 'paid', label: 'Đã thanh toán thành công', sublabel: 'Giao dịch được mã hoá và bảo mật', icon: <PaymentIcon />, time: '14:40' },
  { key: 'confirmed', label: 'Nông dân đã xác nhận đơn', sublabel: 'Đơn hàng được chấp nhận', icon: <StorefrontIcon />, time: '15:00' },
  { key: 'packing', label: 'Đang đóng gói lên xe', sublabel: 'Nông sản đang được chuẩn bị', icon: <InventoryIcon />, time: '' },
  { key: 'shipping', label: 'Đang giao hàng', sublabel: 'Xe vận chuyển đang trên đường', icon: <LocalShippingIcon />, time: '' },
  { key: 'completed', label: 'Hoàn thành', sublabel: 'Giao hàng thành công!', icon: <EmojiEventsIcon />, time: '' },
];

export function OrderDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const order = useAppStore(state => state.orders.find(o => o.id === id));
  const updateOrderStatus = useAppStore(state => state.updateOrderStatus);

  const currentStageIndex = order ? STATUS_STAGES.indexOf(order.status) : 0;

  // F5 keyboard shortcut to advance status (demo)
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'F5' && order) {
        e.preventDefault();
        const nextIndex = currentStageIndex + 1;
        if (nextIndex < STATUS_STAGES.length) {
          updateOrderStatus(order.id, STATUS_STAGES[nextIndex]);
          if (STATUS_STAGES[nextIndex] === 'completed') {
            confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#2E7D32', '#81C784', '#FFD54F'] });
          }
        }
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [order, currentStageIndex, updateOrderStatus]);

  const handleAdvanceStatus = () => {
    if (!order) return;
    const nextIndex = currentStageIndex + 1;
    if (nextIndex < STATUS_STAGES.length) {
      updateOrderStatus(order.id, STATUS_STAGES[nextIndex]);
      if (STATUS_STAGES[nextIndex] === 'completed') {
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#2E7D32', '#81C784', '#FFD54F'] });
      }
    }
  };

  if (!order) {
    return (
      <Box sx={{ p: 2, pt: 8, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">Không tìm thấy đơn hàng 😢</Typography>
        <Button onClick={() => navigate('/orders')} sx={{ mt: 2 }}>Quay lại danh sách</Button>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100%', bgcolor: '#F5F7F2', pb: 10 }}>
      {/* Header */}
      <Paper
        elevation={0}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          p: 1.5,
          pl: 1,
          position: 'sticky',
          top: 0,
          zIndex: 100,
          bgcolor: '#2E7D32',
          borderRadius: 0,
        }}
      >
        <IconButton onClick={() => navigate(-1)} sx={{ color: 'white' }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: 'white' }}>
          CHI TIẾT ĐƠN HÀNG
        </Typography>
      </Paper>

      <Box sx={{ p: 2 }}>
        {/* Order Summary Card */}
        <Paper
          elevation={0}
          sx={{
            p: 2.5,
            mb: 2,
            borderRadius: 3,
            bgcolor: 'white',
            border: '1px solid #E8EAE3',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box>
              <Typography variant="caption" color="text.secondary">Mã đơn hàng</Typography>
              <Typography sx={{ fontWeight: 800, fontSize: '1.1rem', color: '#2E7D32' }}>
                #{order.id}
              </Typography>
            </Box>
            <Chip
              label={dayjs(order.timestamp).format('DD/MM/YYYY')}
              size="small"
              sx={{ bgcolor: '#E8F5E9', color: '#2E7D32', fontWeight: 600 }}
            />
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Sản phẩm</Typography>
              <Typography variant="body2" fontWeight={600} sx={{ textAlign: 'right', maxWidth: '60%' }}>
                {order.productName}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Số lượng</Typography>
              <Typography variant="body2" fontWeight={600}>
                {order.quantity?.toLocaleString()} {order.unit}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Đơn giá</Typography>
              <Typography variant="body2" fontWeight={600}>
                {order.pricePerUnit?.toLocaleString('vi-VN')}đ/{order.unit}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="body2" color="text.secondary">Người bán</Typography>
              <Typography variant="body2" fontWeight={600}>{order.seller || 'Nông dân'}</Typography>
            </Box>
            <Box sx={{ height: 1, bgcolor: '#F0F0F0', my: 0.5 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography sx={{ fontWeight: 700 }}>Tổng tiền</Typography>
              <Typography sx={{ fontWeight: 900, fontSize: '1.3rem', color: '#E65100' }}>
                {order.totalPrice.toLocaleString('vi-VN')}đ
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Shipping Timeline */}
        <Paper elevation={0} sx={{ p: 2.5, mb: 2, borderRadius: 3, bgcolor: 'white', border: '1px solid #E8EAE3' }}>
          <Typography sx={{ fontWeight: 800, mb: 2.5, fontSize: '0.95rem', color: '#333', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            🚚 Trạng thái vận chuyển
          </Typography>

          {STAGE_CONFIGS.map((stage, index) => {
            const isCompleted = currentStageIndex > index;
            const isCurrent = currentStageIndex === index;
            const isPending = currentStageIndex < index;
            const isLast = index === STAGE_CONFIGS.length - 1;

            return (
              <Box key={stage.key} sx={{ display: 'flex', gap: 2, position: 'relative', pb: isLast ? 0 : 3 }}>
                {/* Connector line */}
                {!isLast && (
                  <Box sx={{
                    position: 'absolute',
                    left: 19,
                    top: 36,
                    bottom: 0,
                    width: 2,
                    bgcolor: isCompleted ? '#2E7D32' : '#E0E0E0',
                    transition: 'background-color 0.5s ease',
                  }} />
                )}

                {/* Status icon */}
                <Box sx={{
                  width: 40, height: 40,
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                  zIndex: 1,
                  bgcolor: isCompleted ? '#2E7D32' : isCurrent ? '#E8F5E9' : '#F5F5F5',
                  border: isCurrent ? '2px solid #2E7D32' : '2px solid transparent',
                  transition: 'all 0.5s ease',
                  color: isCompleted ? 'white' : isCurrent ? '#2E7D32' : '#BDBDBD',
                }}>
                  {isCompleted ? (
                    <CheckCircleIcon sx={{ fontSize: 22, color: 'white' }} />
                  ) : isCurrent ? (
                    <Box sx={{ color: '#2E7D32', display: 'flex' }}>{stage.icon}</Box>
                  ) : (
                    <RadioButtonUncheckedIcon sx={{ fontSize: 20, color: '#BDBDBD' }} />
                  )}
                </Box>

                {/* Text */}
                <Box sx={{ pt: 0.5, flex: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                    <Typography sx={{
                      fontWeight: isCurrent ? 800 : isCompleted ? 600 : 400,
                      fontSize: '0.9rem',
                      color: isPending ? '#BDBDBD' : '#212121',
                    }}>
                      {stage.label}
                    </Typography>
                    {isCurrent && currentStageIndex < 2 && (
                      <Chip label="Đang chờ" size="small" sx={{ height: 18, fontSize: '0.65rem', bgcolor: '#E3F2FD', color: '#0277BD' }} />
                    )}
                    {stage.time && isCompleted && (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
                        <AccessTimeIcon sx={{ fontSize: 12, color: 'text.disabled' }} />
                        <Typography variant="caption" color="text.disabled">{stage.time}</Typography>
                      </Box>
                    )}
                  </Box>
                  <Typography variant="caption" sx={{ color: isPending ? '#E0E0E0' : 'text.secondary' }}>
                    {stage.sublabel}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Paper>

        {/* Demo Controls */}
        {order.status !== 'completed' && (
          <Paper elevation={0} sx={{ p: 2, borderRadius: 3, bgcolor: '#FFF8E1', border: '1px dashed #FFD54F' }}>
            <Typography variant="caption" sx={{ color: '#795548', display: 'block', mb: 1.5, fontWeight: 600 }}>
              🎮 Chế độ Demo — Giả lập cập nhật trạng thái
            </Typography>
            <Button
              fullWidth
              variant="contained"
              onClick={handleAdvanceStatus}
              sx={{
                borderRadius: 3,
                bgcolor: '#FF6F00',
                '&:hover': { bgcolor: '#E65100' },
                fontWeight: 700,
              }}
            >
              ⚡ Cập nhật trạng thái tiếp theo
            </Button>
            <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mt: 1, textAlign: 'center' }}>
              hoặc nhấn phím F5 để tự động tiến
            </Typography>
          </Paper>
        )}

        {/* Completed state */}
        {order.status === 'completed' && (
          <Paper elevation={0} sx={{ p: 3, borderRadius: 3, bgcolor: '#E8F5E9', border: '1px solid #A5D6A7', textAlign: 'center' }}>
            <Box sx={{ fontSize: 48, mb: 1 }}>🎉</Box>
            <Typography sx={{ fontWeight: 800, color: '#1B5E20', fontSize: '1.1rem', mb: 0.5 }}>
              Giao hàng thành công!
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Cảm ơn bạn đã sử dụng Kết Nối Xanh. Hãy để lại đánh giá cho nông dân nhé!
            </Typography>
          </Paper>
        )}
      </Box>
    </Box>
  );
}
