import { create } from 'zustand';

export interface Order {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  totalPrice: number;
  seller: string;
  status: 'paid' | 'confirmed' | 'packing' | 'shipping' | 'completed';
  timestamp: string;
  lat: number;
  lng: number;
}

export interface Comment {
  id: string;
  author: string;
  avatarColor: string;
  avatarLetter: string;
  content: string;
  timestamp: string;
  isAI?: boolean;
}

export interface Post {
  id: string;
  author: string;
  avatarColor: string;
  avatarLetter: string;
  content: string;
  timestamp: string;
  likes: number;
  liked: boolean;
  comments: Comment[];
  isSellMode: boolean;
  price?: number;
  priceUnit?: string;
  stockAmount?: number;
  stockUnit?: string;
  image?: string;
}

function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem('knx_orders');
    if (raw) return JSON.parse(raw);
  } catch {}
  return [
    {
      id: 'KNX-9981',
      productId: 'p1',
      productName: 'Sầu Riêng Ri6',
      quantity: 500,
      unit: 'kg',
      pricePerUnit: 60000,
      totalPrice: 30000000,
      seller: 'Bác Bảy Đắk Lắk',
      status: 'paid',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      lat: 12.66,
      lng: 108.03,
    }
  ];
}

function loadPosts(): Post[] {
  try {
    const raw = localStorage.getItem('knx_posts');
    if (raw) return JSON.parse(raw);
  } catch {}
  return INITIAL_POSTS;
}

const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    author: 'Bác Bảy Đắk Lắk',
    avatarColor: '#2E7D32',
    avatarLetter: 'B',
    content: 'Sầu riêng rụng trái non nhiều quá, bà con có cách nào cứu không? Mưa lớn mấy hôm nay làm tôi lo quá, vườn 3 ha mà rụng hết thì lỗ nặng lắm.',
    timestamp: new Date(Date.now() - 600000).toISOString(),
    likes: 12,
    liked: false,
    comments: [
      {
        id: 'c-1-ai',
        author: 'Kỹ sư Kết Nối Xanh',
        avatarColor: '#81C784',
        avatarLetter: '🤖',
        content: 'Chào Bác, hiện tượng sầu riêng rụng trái non thường do: (1) Sốc nhiệt khi thay đổi nhiệt độ đột ngột, (2) Thiếu hụt Canxi - Bo giai đoạn nuôi trái, (3) Tấn công của nấm Phytophthora. Bác thử phun Canxi Bo kết hợp tưới giữ ẩm đất đều đặn, và phun thuốc Metalaxyl phòng nấm nhé. Nếu tình trạng nặng, hãy liên hệ cán bộ nông nghiệp địa phương để được hỗ trợ trực tiếp! 🌱',
        timestamp: new Date(Date.now() - 480000).toISOString(),
        isAI: true,
      }
    ],
    isSellMode: false,
  },
  {
    id: 'post-2',
    author: 'Cô Ba Miền Tây',
    avatarColor: '#E65100',
    avatarLetter: 'C',
    content: 'Cam Vinh cắt tại vườn, mọng nước, bao ngọt. Trồng theo hướng VietGAP, không thuốc trừ sâu. Bà con cần liên hệ mình nhé!',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    likes: 45,
    liked: false,
    comments: [
      {
        id: 'c-2-1',
        author: 'Anh Tuấn Hà Nội',
        avatarColor: '#1976D2',
        avatarLetter: 'T',
        content: 'Cô ơi, cho em đặt 50kg nhé! Ship ra Hà Nội được không cô?',
        timestamp: new Date(Date.now() - 1800000).toISOString(),
      },
      {
        id: 'c-2-2',
        author: 'Chị Hương TP.HCM',
        avatarColor: '#7B1FA2',
        avatarLetter: 'H',
        content: 'Gia đình em dùng cam cô từ 2 năm rồi, ngon lắm bà con ơi! Recommend 100%',
        timestamp: new Date(Date.now() - 1200000).toISOString(),
      }
    ],
    isSellMode: true,
    price: 25000,
    priceUnit: 'kg',
    stockAmount: 1000,
    stockUnit: 'kg',
    image: 'https://images.unsplash.com/photo-1588134653304-e6ce0337808f?w=400&h=300&fit=crop',
  },
  {
    id: 'post-3',
    author: 'Chú Tám Lâm Đồng',
    avatarColor: '#00796B',
    avatarLetter: 'T',
    content: 'Hỏi bà con: Cây cà phê Robusta nhà mình lá bắt đầu vàng từng đám, đây có phải bệnh gì không? Đất đỏ bazan mà cũng bị vậy thì lạ. Mưa nhiều quá làm đất úng nước không thoát được.',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    likes: 8,
    liked: false,
    comments: [
      {
        id: 'c-3-ai',
        author: 'Kỹ sư Kết Nối Xanh',
        avatarColor: '#81C784',
        avatarLetter: '🤖',
        content: 'Chào Chú! Lá cà phê vàng từng đám thường do thiếu Magie (Mg) hoặc bệnh gỉ sắt (Hemileia vastatrix). Thời tiết mưa nhiều tạo điều kiện cho nấm phát triển. Bác hãy: (1) Kiểm tra pH đất, (2) Bón thêm MgSO4, (3) Phun thuốc gốc đồng (Copper Oxychloride) phòng gỉ sắt. Đừng quên làm rãnh thoát nước trong vườn nhé! 💚',
        timestamp: new Date(Date.now() - 6900000).toISOString(),
        isAI: true,
      }
    ],
    isSellMode: false,
  },
];

interface AppState {
  role: 'farmer' | 'buyer' | null;
  setRole: (role: 'farmer' | 'buyer' | null) => void;
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  posts: Post[];
  addPost: (post: Omit<Post, 'id' | 'likes' | 'liked' | 'comments'>) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, comment: Omit<Comment, 'id'>) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  role: (localStorage.getItem('role') as any) || null,
  setRole: (role) => {
    if (role) localStorage.setItem('role', role);
    else localStorage.removeItem('role');
    set({ role });
  },

  orders: loadOrders(),
  addOrder: (order) => {
    set((state) => {
      const orders = [order, ...state.orders];
      localStorage.setItem('knx_orders', JSON.stringify(orders));
      return { orders };
    });
  },
  updateOrderStatus: (id, status) => {
    set((state) => {
      const orders = state.orders.map(o => o.id === id ? { ...o, status } : o);
      localStorage.setItem('knx_orders', JSON.stringify(orders));
      return { orders };
    });
  },

  posts: loadPosts(),
  addPost: (postData) => {
    const post: Post = {
      ...postData,
      id: `post-${Date.now()}`,
      likes: 0,
      liked: false,
      comments: [],
    };
    set((state) => {
      const posts = [post, ...state.posts];
      localStorage.setItem('knx_posts', JSON.stringify(posts));
      return { posts };
    });
  },
  likePost: (postId) => {
    set((state) => {
      const posts = state.posts.map(p =>
        p.id === postId
          ? { ...p, likes: p.liked ? p.likes - 1 : p.likes + 1, liked: !p.liked }
          : p
      );
      localStorage.setItem('knx_posts', JSON.stringify(posts));
      return { posts };
    });
  },
  addComment: (postId, commentData) => {
    const comment: Comment = { ...commentData, id: `c-${Date.now()}` };
    set((state) => {
      const posts = state.posts.map(p =>
        p.id === postId ? { ...p, comments: [...p.comments, comment] } : p
      );
      localStorage.setItem('knx_posts', JSON.stringify(posts));
      return { posts };
    });
  },
}));