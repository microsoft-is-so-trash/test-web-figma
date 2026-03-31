import { useState, useEffect } from 'react';
import {
  Box, Typography, Paper, Avatar, IconButton, Fab,
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Switch, FormControlLabel, CircularProgress,
  Chip, Collapse, InputAdornment,
} from '@mui/material';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import CloudIcon from '@mui/icons-material/Cloud';
import AddIcon from '@mui/icons-material/Add';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SendIcon from '@mui/icons-material/Send';
import ImageIcon from '@mui/icons-material/Image';
import CloseIcon from '@mui/icons-material/Close';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/vi';
import { useAppStore, Post, Comment } from '../store';

dayjs.extend(relativeTime);
dayjs.locale('vi');

// ─── Weather Banner ───────────────────────────────────────────────────────────
interface WeatherInfo {
  warning: boolean;
  message: string;
  icon: 'rain' | 'sun' | 'cloud';
  temp: number;
}

function useWeather(): WeatherInfo | null {
  const [weather, setWeather] = useState<WeatherInfo | null>(null);

  useEffect(() => {
    const cached = sessionStorage.getItem('knx_weather');
    if (cached) {
      try { setWeather(JSON.parse(cached)); return; } catch {}
    }

    fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=12.66&longitude=108.03&daily=precipitation_sum,weather_code&current=temperature_2m&timezone=Asia%2FBangkok&forecast_days=3'
    )
      .then(r => r.json())
      .then(data => {
        const precip0 = data.daily?.precipitation_sum?.[0] ?? 0;
        const precip1 = data.daily?.precipitation_sum?.[1] ?? 0;
        const code = data.daily?.weather_code?.[0] ?? 0;
        const temp = Math.round(data.current?.temperature_2m ?? 28);
        const isRainy = precip0 > 5 || precip1 > 5 || (code >= 51 && code <= 99);
        const isThunder = code >= 95;

        let info: WeatherInfo;
        if (isThunder) {
          info = { warning: true, icon: 'rain', temp, message: `⚡ CẢNH BÁO: Dông sét tại Đắk Lắk — Hạn chế ra đồng trong 2 ngày tới! (${temp}°C)` };
        } else if (isRainy) {
          const mm = Math.max(precip0, precip1).toFixed(1);
          info = { warning: true, icon: 'rain', temp, message: `🌧️ CẢNH BÁO: Mưa lớn Đắk Lắk (${mm}mm) — Chú ý thoát nước vườn! (${temp}°C)` };
        } else if (code >= 1 && code <= 3) {
          info = { warning: false, icon: 'cloud', temp, message: `⛅ Thời tiết nhiều mây, ít mưa tại Đắk Lắk. Tốt cho phun thuốc. (${temp}°C)` };
        } else {
          info = { warning: false, icon: 'sun', temp, message: `☀️ Thời tiết nắng đẹp tại Đắk Lắk — Thuận lợi chăm sóc nông nghiệp. (${temp}°C)` };
        }
        setWeather(info);
        sessionStorage.setItem('knx_weather', JSON.stringify(info));
      })
      .catch(() => {
        // Fallback mock
        const fallback: WeatherInfo = {
          warning: true,
          icon: 'rain',
          temp: 26,
          message: '🌧️ CẢNH BÁO: Mưa lớn Đắk Lắk (2 ngày tới) — Chú ý thoát nước vườn!',
        };
        setWeather(fallback);
      });
  }, []);

  return weather;
}

// ─── AI Reply Simulator ───────────────────────────────────────────────────────
const AI_RESPONSES: Record<string, string> = {
  default: 'Chào bà con! Tôi là Kỹ sư AI của Kết Nối Xanh. Tôi đã xem xét vấn đề của bạn. Để được tư vấn chi tiết hơn, bạn có thể cho tôi biết thêm về điều kiện đất và nguồn nước tưới không? 🌱',
  'sâu': 'Về vấn đề sâu bệnh, bạn hãy kiểm tra mặt dưới lá để phát hiện trứng và sâu non. Phun Abamectin hoặc Emamectin benzoate theo liều khuyến cáo. Nên phun vào buổi sáng sớm hoặc chiều mát để tránh bay hơi. 🌿',
  'nước': 'Về quản lý nước tưới: cây ăn trái cần tưới đủ ẩm nhưng tránh úng. Kiểm tra độ ẩm đất bằng cách cắm ngón tay sâu 5cm — nếu đất khô thì tưới. Lắp hệ thống nhỏ giọt tiết kiệm 40-60% nước! 💧',
  'phân': 'Về bón phân: Giai đoạn nuôi trái cần tăng cường Kali (K) và Canxi-Bo. Bón phân NPK cân đối (16-16-16) kết hợp phun Canxi Bo qua lá 2 tuần/lần. Tránh bón đạm quá nhiều sẽ làm mềm quả. 🌾',
};

function getAIResponse(content: string): string {
  const lower = content.toLowerCase();
  for (const [key, resp] of Object.entries(AI_RESPONSES)) {
    if (key !== 'default' && lower.includes(key)) return resp;
  }
  return AI_RESPONSES.default;
}

// ─── Post Card ─────────────────────────────────────────────────────────────────
function PostCard({ post }: { post: Post }) {
  const likePost = useAppStore(s => s.likePost);
  const addComment = useAppStore(s => s.addComment);
  const [commentInput, setCommentInput] = useState('');
  const [aiReplying, setAiReplying] = useState(false);
  const [showComments, setShowComments] = useState(false);

  const timeAgo = dayjs(post.timestamp).fromNow();

  const handleComment = async () => {
    if (!commentInput.trim()) return;
    const myComment: Omit<Comment, 'id'> = {
      author: 'Bạn',
      avatarColor: '#1976D2',
      avatarLetter: 'B',
      content: commentInput,
      timestamp: new Date().toISOString(),
    };
    addComment(post.id, myComment);
    const query = commentInput;
    setCommentInput('');
    setShowComments(true);

    // AI auto-reply after 1.5s
    setAiReplying(true);
    await new Promise(r => setTimeout(r, 1500 + Math.random() * 1000));
    const aiReply: Omit<Comment, 'id'> = {
      author: 'Kỹ sư Kết Nối Xanh',
      avatarColor: '#81C784',
      avatarLetter: '🤖',
      content: getAIResponse(query + ' ' + post.content),
      timestamp: new Date().toISOString(),
      isAI: true,
    };
    addComment(post.id, aiReply);
    setAiReplying(false);
  };

  return (
    <Box sx={{ bgcolor: 'white', borderRadius: 3, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
      {/* Header */}
      <Box sx={{ display: 'flex', gap: 1.5, p: 2, pb: 1 }}>
        <Avatar sx={{ bgcolor: post.avatarColor, width: 42, height: 42, fontWeight: 700 }}>
          {post.avatarLetter}
        </Avatar>
        <Box sx={{ flex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography sx={{ fontWeight: 700, fontSize: '0.95rem' }}>{post.author}</Typography>
            {post.isSellMode && (
              <Chip label="🏪 Bán" size="small" sx={{ height: 20, fontSize: '0.65rem', bgcolor: '#E8F5E9', color: '#2E7D32', fontWeight: 700 }} />
            )}
          </Box>
          <Typography variant="caption" color="text.secondary">{timeAgo}</Typography>
        </Box>
      </Box>

      {/* Content */}
      <Box sx={{ px: 2, pb: 1.5 }}>
        <Typography variant="body1" sx={{ lineHeight: 1.65, color: '#212121', mb: 1.5 }}>
          {post.content}
        </Typography>

        {/* Image with watermark */}
        {post.image && (
          <Box sx={{ position: 'relative', borderRadius: 2, overflow: 'hidden', mb: 1.5 }}>
            <img src={post.image} alt="post" style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }} />
            <Box sx={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              background: 'linear-gradient(transparent, rgba(0,0,0,0.65))',
              p: 1,
            }}>
              <Typography sx={{ color: 'white', fontSize: '0.72rem', fontFamily: 'monospace' }}>
                ⏱️ {dayjs(post.timestamp).format('HH:mm DD/MM')} · 📍 {post.author.includes('Tây') ? 'Nghệ An' : 'Đắk Lắk'}
              </Typography>
            </Box>
          </Box>
        )}

        {/* Sell info */}
        {post.isSellMode && post.price && (
          <Box sx={{
            display: 'flex', gap: 2, mb: 1.5, p: 1.5,
            bgcolor: '#F1F8E9', borderRadius: 2,
            border: '1px solid #C8E6C9',
          }}>
            <Typography sx={{ fontWeight: 700, color: '#2E7D32', fontSize: '0.95rem' }}>
              💰 {post.price.toLocaleString('vi-VN')}đ/{post.priceUnit}
            </Typography>
            {post.stockAmount && (
              <Typography sx={{ fontWeight: 700, color: '#388E3C', fontSize: '0.95rem' }}>
                📦 Còn: {post.stockAmount >= 1000 ? `${post.stockAmount / 1000} tấn` : `${post.stockAmount} ${post.stockUnit}`}
              </Typography>
            )}
          </Box>
        )}

        {/* Reaction Bar */}
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Box
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer', color: post.liked ? '#E53935' : 'text.secondary' }}
            onClick={() => likePost(post.id)}
          >
            {post.liked
              ? <FavoriteIcon fontSize="small" sx={{ color: '#E53935' }} />
              : <FavoriteBorderIcon fontSize="small" />
            }
            <Typography variant="caption" sx={{ fontWeight: post.liked ? 700 : 400 }}>{post.likes}</Typography>
          </Box>
          <Box
            sx={{ display: 'flex', alignItems: 'center', gap: 0.5, cursor: 'pointer', color: 'text.secondary' }}
            onClick={() => setShowComments(!showComments)}
          >
            <ChatBubbleOutlineIcon fontSize="small" />
            <Typography variant="caption">{post.comments.length}</Typography>
          </Box>
        </Box>
      </Box>

      {/* Comments Section */}
      <Collapse in={showComments}>
        <Box sx={{ bgcolor: '#FAFAFA', borderTop: '1px solid #F0F0F0', px: 2, py: 1.5 }}>
          {post.comments.map(comment => (
            <Box key={comment.id} sx={{ display: 'flex', gap: 1, mb: 1.5, ml: comment.isAI ? 0 : 2 }}>
              <Avatar sx={{
                width: 28, height: 28,
                bgcolor: comment.avatarColor,
                fontSize: comment.isAI ? '0.75rem' : '0.7rem',
                flexShrink: 0,
                border: comment.isAI ? '2px solid #81C784' : 'none',
              }}>
                {comment.avatarLetter}
              </Avatar>
              <Box sx={{
                flex: 1,
                bgcolor: comment.isAI ? '#F1F8E9' : 'white',
                borderRadius: 2,
                p: 1.25,
                border: comment.isAI ? '1px solid #C8E6C9' : '1px solid #F0F0F0',
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: '0.8rem', color: comment.isAI ? '#2E7D32' : 'text.primary' }}>
                    {comment.author}
                  </Typography>
                  {comment.isAI && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
                      <AutoAwesomeIcon sx={{ fontSize: 13, color: '#FBC02D' }} />
                      <Typography sx={{ fontSize: '0.65rem', color: '#F59E0B', fontWeight: 700 }}>AI</Typography>
                    </Box>
                  )}
                </Box>
                <Typography sx={{ fontSize: '0.85rem', lineHeight: 1.55, color: '#333' }}>
                  {comment.content}
                </Typography>
              </Box>
            </Box>
          ))}

          {/* AI typing indicator */}
          {aiReplying && (
            <Box sx={{ display: 'flex', gap: 1, mb: 1.5, alignItems: 'center' }}>
              <Avatar sx={{ width: 28, height: 28, bgcolor: '#81C784', fontSize: '0.75rem', border: '2px solid #81C784' }}>🤖</Avatar>
              <Box sx={{ bgcolor: '#F1F8E9', borderRadius: 2, p: 1.25, border: '1px solid #C8E6C9', display: 'flex', gap: 1, alignItems: 'center' }}>
                <CircularProgress size={14} sx={{ color: '#2E7D32' }} />
                <Typography sx={{ fontSize: '0.8rem', color: '#2E7D32', fontStyle: 'italic' }}>Kỹ sư AI đang trả lời...</Typography>
              </Box>
            </Box>
          )}

          {/* Comment Input */}
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            <Avatar sx={{ width: 28, height: 28, bgcolor: '#1976D2', fontSize: '0.7rem', flexShrink: 0 }}>B</Avatar>
            <TextField
              size="small"
              fullWidth
              variant="outlined"
              placeholder="Viết bình luận... (AI sẽ trả lời!)"
              value={commentInput}
              onChange={e => setCommentInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleComment())}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton size="small" onClick={handleComment} disabled={!commentInput.trim()}>
                      <SendIcon fontSize="small" sx={{ color: commentInput.trim() ? '#2E7D32' : undefined }} />
                    </IconButton>
                  </InputAdornment>
                ),
                sx: { borderRadius: 3, fontSize: '0.85rem', bgcolor: 'white' }
              }}
            />
          </Box>
        </Box>
      </Collapse>
    </Box>
  );
}

// ─── Create Post Dialog ────────────────────────────────────────────────────────
function CreatePostDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const addPost = useAppStore(s => s.addPost);
  const [content, setContent] = useState('');
  const [isSellMode, setIsSellMode] = useState(false);
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = () => {
    if (!content.trim()) return;
    addPost({
      author: 'Bạn (Nông Dân)',
      avatarColor: '#2E7D32',
      avatarLetter: 'B',
      content,
      timestamp: new Date().toISOString(),
      isSellMode,
      ...(isSellMode && price ? { price: Number(price) * 1000, priceUnit: 'kg', stockAmount: Number(stock), stockUnit: 'kg' } : {}),
      ...(imageUrl ? { image: imageUrl } : {}),
    });
    setContent('');
    setIsSellMode(false);
    setPrice('');
    setStock('');
    setImageUrl('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm" PaperProps={{ sx: { borderRadius: 4, m: 2 } }}>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1 }}>
        <Typography sx={{ fontWeight: 700, fontSize: '1.1rem' }}>✍️ Tạo bài đăng mới</Typography>
        <IconButton size="small" onClick={onClose}><CloseIcon /></IconButton>
      </DialogTitle>
      <DialogContent sx={{ pt: 1 }}>
        <Box sx={{ display: 'flex', gap: 1.5, mb: 2, alignItems: 'flex-start' }}>
          <Avatar sx={{ bgcolor: '#2E7D32', mt: 0.5 }}>B</Avatar>
          <TextField
            fullWidth
            multiline
            rows={4}
            variant="outlined"
            placeholder="Bà con chia sẻ kinh nghiệm, hỏi kỹ thuật, hoặc đăng bán nông sản nhé! 🌱"
            value={content}
            onChange={e => setContent(e.target.value)}
            InputProps={{ sx: { borderRadius: 2, fontSize: '0.95rem' } }}
          />
        </Box>

        <FormControlLabel
          control={
            <Switch
              checked={isSellMode}
              onChange={e => setIsSellMode(e.target.checked)}
              color="success"
            />
          }
          label={
            <Box>
              <Typography sx={{ fontSize: '0.9rem', fontWeight: 600 }}>🏪 Bật chế độ Bán hàng</Typography>
              <Typography variant="caption" color="text.secondary">Thêm giá và số lượng để bán nông sản</Typography>
            </Box>
          }
          sx={{ mb: 1 }}
        />

        <Collapse in={isSellMode}>
          <Box sx={{ display: 'flex', gap: 1.5, mb: 1.5 }}>
            <TextField
              label="Giá (nghìn đ/kg)"
              type="number"
              value={price}
              onChange={e => setPrice(e.target.value)}
              size="small"
              sx={{ flex: 1 }}
              InputProps={{ sx: { borderRadius: 2 } }}
            />
            <TextField
              label="Số lượng (kg)"
              type="number"
              value={stock}
              onChange={e => setStock(e.target.value)}
              size="small"
              sx={{ flex: 1 }}
              InputProps={{ sx: { borderRadius: 2 } }}
            />
          </Box>
        </Collapse>

        <TextField
          fullWidth
          size="small"
          variant="outlined"
          placeholder="🖼️ URL ảnh nông sản (không bắt buộc)"
          value={imageUrl}
          onChange={e => setImageUrl(e.target.value)}
          InputProps={{
            startAdornment: <InputAdornment position="start"><ImageIcon fontSize="small" sx={{ color: 'text.secondary' }} /></InputAdornment>,
            sx: { borderRadius: 2 }
          }}
        />
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
        <Button onClick={onClose} variant="outlined" sx={{ borderRadius: 3 }}>Huỷ</Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={!content.trim()}
          sx={{ borderRadius: 3, background: 'linear-gradient(135deg, #2E7D32, #43A047)' }}
        >
          Đăng bài
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// ─── Weather Banner ────────────────────────────────────────────────────────────
function WeatherBanner() {
  const weather = useWeather();

  if (!weather) {
    return (
      <Box sx={{ p: 1.5, bgcolor: '#E8F5E9', display: 'flex', alignItems: 'center', gap: 1 }}>
        <CircularProgress size={16} sx={{ color: '#2E7D32' }} />
        <Typography variant="caption" color="text.secondary">Đang tải thời tiết Đắk Lắk...</Typography>
      </Box>
    );
  }

  const bgColor = weather.warning ? '#FFF3E0' : '#E8F5E9';
  const textColor = weather.warning ? '#E65100' : '#2E7D32';
  const IconComp = weather.icon === 'rain' ? ThunderstormIcon : weather.icon === 'cloud' ? CloudIcon : WbSunnyIcon;
  const iconColor = weather.icon === 'rain' ? '#0288D1' : weather.icon === 'cloud' ? '#607D8B' : '#FFB300';

  return (
    <Paper
      elevation={0}
      sx={{ p: 1.5, bgcolor: bgColor, borderRadius: 0, display: 'flex', alignItems: 'center', gap: 1.5, borderBottom: `2px solid ${weather.warning ? '#FFCC80' : '#A5D6A7'}` }}
    >
      <IconComp sx={{ color: iconColor, fontSize: 22, flexShrink: 0 }} />
      <Typography variant="body2" fontWeight={weather.warning ? 700 : 500} color={textColor} sx={{ flex: 1 }}>
        {weather.message}
      </Typography>
    </Paper>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export function FarmerCommunity() {
  const posts = useAppStore(s => s.posts);
  const [createOpen, setCreateOpen] = useState(false);

  return (
    <Box sx={{ pb: 10, bgcolor: '#F5F7F2', minHeight: '100%' }}>
      {/* Header */}
      <Box sx={{
        bgcolor: '#2E7D32',
        color: 'white',
        px: 2,
        py: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <Box>
          <Typography sx={{ fontWeight: 800, fontSize: '1.1rem' }}>🌿 Cộng Đồng Nông Dân</Typography>
          <Typography sx={{ fontSize: '0.75rem', opacity: 0.8 }}>Hỏi đáp · Chia sẻ · Mua bán</Typography>
        </Box>
        <Chip
          label={`${posts.length} bài`}
          sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white', fontWeight: 600, fontSize: '0.75rem' }}
        />
      </Box>

      {/* Weather Banner */}
      <WeatherBanner />

      {/* Posts Feed */}
      <Box sx={{ p: 1.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </Box>

      {/* FAB */}
      <Fab
        color="primary"
        onClick={() => setCreateOpen(true)}
        sx={{
          position: 'fixed',
          bottom: 88,
          right: 20,
          background: 'linear-gradient(135deg, #2E7D32, #43A047)',
          boxShadow: '0 4px 16px rgba(46,125,50,0.5)',
          '&:hover': { background: 'linear-gradient(135deg, #1B5E20, #2E7D32)' },
        }}
      >
        <AddIcon />
      </Fab>

      <CreatePostDialog open={createOpen} onClose={() => setCreateOpen(false)} />
    </Box>
  );
}