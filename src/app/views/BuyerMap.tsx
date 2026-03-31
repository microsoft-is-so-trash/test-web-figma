import { useState, useEffect, useCallback } from 'react';
import {
  Box, Paper, Typography, InputBase, IconButton, Button,
  SwipeableDrawer, Chip, Avatar, Skeleton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import FilterListIcon from '@mui/icons-material/FilterList';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import confetti from 'canvas-confetti';
import dayjs from 'dayjs';
import { useAppStore } from '../store';
import { useNavigate } from 'react-router';

// Haversine distance calculation
function haversine(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return Math.round((R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))) * 10) / 10;
}

// User mock location (Hồ Chí Minh)
const USER_LAT = 10.78;
const USER_LNG = 106.70;

const createCustomIcon = (emoji: string, bgColor: string) =>
  L.divIcon({
    className: '',
    html: `<div style="
      background:${bgColor};
      width:38px;height:38px;
      border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      border:3px solid white;
      box-shadow:0 3px 8px rgba(0,0,0,0.35);
      display:flex;align-items:center;justify-content:center;
    ">
      <span style="transform:rotate(45deg);font-size:18px;line-height:1;">${emoji}</span>
    </div>`,
    iconSize: [38, 38],
    iconAnchor: [19, 38],
  });

const fruitIcon = createCustomIcon('🍍', '#FFB300');
const vegIcon = createCustomIcon('🥬', '#43A047');
const coffeeIcon = createCustomIcon('☕', '#5D4037');

interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  unit: string;
  seller: string;
  lat: number;
  lng: number;
  type: 'fruit' | 'veg' | 'coffee';
  image: string;
  aiVerified: boolean;
  description: string;
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Sầu Riêng Ri6 rụng bói',
    price: 60000,
    quantity: 500,
    unit: 'kg',
    seller: 'Bác Bảy Đắk Lắk',
    lat: 12.66,
    lng: 108.03,
    type: 'fruit',
    image: 'https://images.unsplash.com/photo-1772626187710-a838272bcb2d?w=600&h=400&fit=crop',
    aiVerified: true,
    description: 'Sầu riêng Ri6 chín tự nhiên, rụng bói đầu mùa. Vị ngọt thanh, cơm dày, hạt lép.',
  },
  {
    id: 'p2',
    name: 'Cà chua Đà Lạt',
    price: 15000,
    quantity: 200,
    unit: 'kg',
    seller: 'Cô Lan Đà Lạt',
    lat: 11.94,
    lng: 108.45,
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1724128239194-4bde5d240555?w=600&h=400&fit=crop',
    aiVerified: true,
    description: 'Cà chua cherry Đà Lạt trồng nhà kính theo tiêu chuẩn VietGAP, không thuốc trừ sâu.',
  },
  {
    id: 'p3',
    name: 'Cà phê Robusta Buôn Ma Thuột',
    price: 35000,
    quantity: 300,
    unit: 'kg',
    seller: 'Anh Minh BMT',
    lat: 12.68,
    lng: 108.05,
    type: 'coffee',
    image: 'https://images.unsplash.com/photo-1702045505246-75070db6dc4e?w=600&h=400&fit=crop',
    aiVerified: false,
    description: 'Cà phê Robusta hái chín đỏ, phơi sân, rang xay tại nhà. Vị đậm, hậu ngọt đặc trưng BMT.',
  },
  {
    id: 'p4',
    name: 'Bơ sáp Đắk Lắk',
    price: 40000,
    quantity: 150,
    unit: 'kg',
    seller: 'Chú Tám DL',
    lat: 12.50,
    lng: 107.90,
    type: 'fruit',
    image: 'https://images.unsplash.com/photo-1760108273034-f8f7e2889913?w=600&h=400&fit=crop',
    aiVerified: true,
    description: 'Bơ sáp booth vàng, trái to đều, cơm vàng sáp dày. Thu hoạch thủ công tại vườn.',
  },
  {
    id: 'p5',
    name: 'Dưa hấu Long An',
    price: 8000,
    quantity: 2000,
    unit: 'kg',
    seller: 'Chú Năm Long An',
    lat: 10.54,
    lng: 106.41,
    type: 'fruit',
    image: 'https://images.unsplash.com/photo-1771575519627-b9d2c9836692?w=600&h=400&fit=crop',
    aiVerified: true,
    description: 'Dưa hấu Long An ruột đỏ, ngọt lịm, không hạt. Vỏ mỏng, trái 5-7kg/trái đều đẹp.',
  },
  {
    id: 'p6',
    name: 'Rau cải xanh Đà Lạt',
    price: 12000,
    quantity: 500,
    unit: 'kg',
    seller: 'Cô Tư Đà Lạt',
    lat: 11.97,
    lng: 108.48,
    type: 'veg',
    image: 'https://images.unsplash.com/photo-1768113802440-cb8b176a591c?w=600&h=400&fit=crop',
    aiVerified: false,
    description: 'Rau cải xanh trồng thuỷ canh sạch tại Đà Lạt, thu hoạch mỗi sáng, đảm bảo tươi nguyên.',
  },
];

const MapBounds = () => {
  const map = useMap();
  useEffect(() => {
    const bounds = L.latLngBounds(L.latLng(8.0, 102.0), L.latLng(24.0, 110.0));
    map.setMaxBounds(bounds);
    map.on('drag', () => map.panInsideBounds(bounds, { animate: false }));
  }, [map]);
  return null;
};

type FilterType = 'all' | 'fruit' | 'veg' | 'coffee';

export function BuyerMap() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [buying, setBuying] = useState(false);
  const addOrder = useAppStore(state => state.addOrder);
  const navigate = useNavigate();

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchFilter = filter === 'all' || p.type === filter;
    const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.seller.toLowerCase().includes(searchQuery.toLowerCase());
    return matchFilter && matchSearch;
  });

  const getIcon = (type: Product['type']) => {
    if (type === 'fruit') return fruitIcon;
    if (type === 'veg') return vegIcon;
    return coffeeIcon;
  };

  const handleBuy = () => {
    if (!selectedProduct || buying) return;
    setBuying(true);

    confetti({
      particleCount: 200,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#2E7D32', '#81C784', '#FFD54F', '#FFFFFF', '#A5D6A7'],
    });

    const orderId = `KNX-${Math.floor(1000 + Math.random() * 9000)}`;
    addOrder({
      id: orderId,
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      quantity: selectedProduct.quantity,
      unit: selectedProduct.unit,
      pricePerUnit: selectedProduct.price,
      totalPrice: selectedProduct.price * selectedProduct.quantity,
      seller: selectedProduct.seller,
      status: 'paid',
      timestamp: new Date().toISOString(),
      lat: selectedProduct.lat,
      lng: selectedProduct.lng,
    });

    setTimeout(() => {
      setBuying(false);
      setSelectedProduct(null);
      navigate(`/order-details/${orderId}`);
    }, 1800);
  };

  const filterOptions: { key: FilterType; label: string; emoji: string }[] = [
    { key: 'all', label: 'Tất cả', emoji: '🌿' },
    { key: 'fruit', label: 'Trái cây', emoji: '🍍' },
    { key: 'veg', label: 'Rau củ', emoji: '🥬' },
    { key: 'coffee', label: 'Cà phê', emoji: '☕' },
  ];

  const distance = selectedProduct
    ? haversine(USER_LAT, USER_LNG, selectedProduct.lat, selectedProduct.lng)
    : 0;

  return (
    <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', position: 'relative', height: 'calc(100dvh - 72px)' }}>
      {/* Floating Search Bar */}
      <Paper
        sx={{
          display: 'flex',
          alignItems: 'center',
          position: 'absolute',
          top: 12,
          left: 12,
          right: 12,
          zIndex: 1000,
          borderRadius: 4,
          boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
          px: 1,
          py: 0.5,
          bgcolor: 'white',
        }}
        elevation={0}
      >
        <SearchIcon sx={{ color: 'text.secondary', mx: 1 }} />
        <InputBase
          sx={{ flex: 1, fontSize: '0.9rem' }}
          placeholder="Tìm Sầu riêng, Cà phê, Rau cải..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <IconButton size="small" onClick={() => setSearchQuery('')}>
            <CloseIcon fontSize="small" />
          </IconButton>
        )}
      </Paper>

      {/* Filter Chips */}
      <Box sx={{
        position: 'absolute',
        top: 68,
        left: 12,
        right: 12,
        zIndex: 1000,
        display: 'flex',
        gap: 1,
        overflowX: 'auto',
        pb: 0.5,
        '&::-webkit-scrollbar': { display: 'none' },
      }}>
        {filterOptions.map(({ key, label, emoji }) => (
          <Chip
            key={key}
            label={`${emoji} ${label}`}
            onClick={() => setFilter(key)}
            sx={{
              borderRadius: 4,
              fontWeight: filter === key ? 700 : 400,
              bgcolor: filter === key ? '#2E7D32' : 'rgba(255,255,255,0.92)',
              color: filter === key ? 'white' : '#333',
              border: filter === key ? 'none' : '1px solid rgba(0,0,0,0.12)',
              backdropFilter: 'blur(8px)',
              boxShadow: filter === key ? '0 2px 8px rgba(46,125,50,0.4)' : '0 1px 4px rgba(0,0,0,0.1)',
              flexShrink: 0,
              transition: 'all 0.2s ease',
              '&:hover': { opacity: 0.9 },
            }}
          />
        ))}
        <Chip
          label={`🔍 ${filteredProducts.length} điểm`}
          sx={{
            borderRadius: 4,
            bgcolor: 'rgba(255,255,255,0.92)',
            border: '1px solid rgba(0,0,0,0.12)',
            backdropFilter: 'blur(8px)',
            flexShrink: 0,
            fontSize: '0.75rem',
          }}
        />
      </Box>

      {/* Map */}
      <Box sx={{ position: 'absolute', inset: 0 }}>
        <MapContainer
          center={[12.5, 108.0]}
          zoom={7}
          style={{ width: '100%', height: '100%' }}
          zoomControl={false}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
          <MapBounds />
          {filteredProducts.map(product => (
            <Marker
              key={product.id}
              position={[product.lat, product.lng]}
              icon={getIcon(product.type)}
              eventHandlers={{ click: () => setSelectedProduct(product) }}
            />
          ))}
        </MapContainer>
      </Box>

      {/* Bottom Sheet - Product Detail */}
      <SwipeableDrawer
        anchor="bottom"
        open={Boolean(selectedProduct)}
        onClose={() => !buying && setSelectedProduct(null)}
        onOpen={() => {}}
        disableSwipeToOpen
        PaperProps={{
          sx: {
            borderTopLeftRadius: 24,
            borderTopRightRadius: 24,
            pb: 10,
            maxHeight: '88vh',
            overflow: 'hidden',
          }
        }}
      >
        {selectedProduct && (
          <Box sx={{ overflowY: 'auto', maxHeight: '88vh' }}>
            {/* Drag Handle */}
            <Box sx={{ display: 'flex', justifyContent: 'center', pt: 1.5, pb: 0.5 }}>
              <Box sx={{ width: 40, height: 4, borderRadius: 2, bgcolor: '#E0E0E0' }} />
            </Box>

            {/* Close button + Image */}
            <Box sx={{ position: 'relative' }}>
              <Box sx={{ position: 'relative', height: 220, overflow: 'hidden' }}>
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                {/* Canvas-style Watermark Overlay */}
                <Box sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                  p: 1.5,
                  pt: 3,
                }}>
                  <Box sx={{ display: 'inline-flex', flexDirection: 'column', gap: 0.25 }}>
                    <Typography sx={{ color: 'white', fontSize: '0.75rem', fontFamily: 'monospace', textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>
                      ⏱️ {dayjs().format('HH:mm DD/MM/YYYY')} (UTC+7)
                    </Typography>
                    <Typography sx={{ color: 'white', fontSize: '0.75rem', fontFamily: 'monospace', textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>
                      📍 Lat: {selectedProduct.lat} · Lng: {selectedProduct.lng}
                    </Typography>
                  </Box>
                </Box>
                {/* Close button */}
                <IconButton
                  onClick={() => setSelectedProduct(null)}
                  sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    bgcolor: 'rgba(0,0,0,0.5)',
                    color: 'white',
                    '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' },
                  }}
                  size="small"
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>

            <Box sx={{ p: 2 }}>
              {/* Product Name */}
              <Typography sx={{ fontWeight: 700, fontSize: '1.2rem', mb: 1 }}>
                🏷️ {selectedProduct.name}
              </Typography>

              {/* Price & Quantity */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                <Typography sx={{ fontWeight: 800, fontSize: '1.3rem', color: '#E65100' }}>
                  💰 {selectedProduct.price.toLocaleString('vi-VN')}đ/{selectedProduct.unit}
                </Typography>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography sx={{ fontSize: '0.85rem', color: 'text.secondary' }}>Còn lại</Typography>
                  <Typography sx={{ fontWeight: 700, color: '#2E7D32' }}>
                    📦 {selectedProduct.quantity.toLocaleString()} {selectedProduct.unit}
                  </Typography>
                </Box>
              </Box>

              {/* Description */}
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, lineHeight: 1.6 }}>
                {selectedProduct.description}
              </Typography>

              {/* AI Verification Badge */}
              {selectedProduct.aiVerified && (
                <Paper
                  sx={{
                    p: 1.5,
                    mb: 1.5,
                    bgcolor: '#F0FDF4',
                    border: '1px solid #86EFAC',
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                  }}
                  elevation={0}
                >
                  <WorkspacePremiumIcon sx={{ color: '#F59E0B', fontSize: 20 }} />
                  <Box>
                    <Typography sx={{ fontWeight: 700, color: '#16A34A', fontSize: '0.85rem' }}>
                      ✨ AI GEMINI KIỂM ĐỊNH: ĐẠT CHUẨN
                    </Typography>
                    <Typography sx={{ fontSize: '0.72rem', color: '#15803D' }}>
                      Chất lượng xác thực bởi AI Vision · Tin cậy 98%
                    </Typography>
                  </Box>
                </Paper>
              )}

              {/* Seller & Distance */}
              <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <LocationOnIcon fontSize="small" sx={{ color: '#E53935' }} />
                  <Typography variant="body2" color="text.secondary">
                    Cách bạn: <strong>{distance} km</strong>
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <Avatar sx={{ width: 22, height: 22, fontSize: '0.7rem', bgcolor: '#2E7D32' }}>
                    {selectedProduct.seller[0]}
                  </Avatar>
                  <Typography variant="body2" color="text.secondary">
                    {selectedProduct.seller}
                  </Typography>
                </Box>
              </Box>

              {/* Total value indicator */}
              <Box sx={{ bgcolor: '#FFF8E1', borderRadius: 2, p: 1.5, mb: 2, border: '1px solid #FFE082' }}>
                <Typography sx={{ fontSize: '0.8rem', color: '#795548', fontWeight: 500 }}>
                  💵 Tổng giá trị lô hàng: <strong style={{ color: '#E65100', fontSize: '1rem' }}>
                    {(selectedProduct.price * selectedProduct.quantity).toLocaleString('vi-VN')}đ
                  </strong>
                </Typography>
              </Box>

              {/* Buy Button */}
              <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={handleBuy}
                disabled={buying}
                sx={{
                  py: 1.8,
                  fontSize: '1rem',
                  fontWeight: 700,
                  borderRadius: 3,
                  background: buying
                    ? '#A5D6A7'
                    : 'linear-gradient(135deg, #2E7D32 0%, #43A047 100%)',
                  boxShadow: '0 4px 16px rgba(46,125,50,0.4)',
                  transition: 'all 0.3s ease',
                  '&:active': { transform: 'scale(0.98)' },
                }}
              >
                {buying ? '🎉 Đang xử lý...' : '🛒 THU MUA NGAY'}
              </Button>
            </Box>
          </Box>
        )}
      </SwipeableDrawer>
    </Box>
  );
}
