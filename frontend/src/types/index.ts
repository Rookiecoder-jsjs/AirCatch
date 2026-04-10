// Flight data from Fliggy API
export interface Flight {
  flight_no: string;
  airline: string;
  aircraft: string;
  dep_time: string;
  arr_time: string;
  dep_airport: string;
  arr_airport: string;
  price: number;
  punctuality: string;
  duration: string;
  discount: string;
  seats_left: string;
  is_shared: boolean;
}

export interface FlightSearchResult {
  code: number;
  message: string;
  data: {
    depCity: string;
    arrCity: string;
    depDate: string;
    total: number;
    flights: Flight[];
  };
}

// Platform price comparison
export interface PlatformPrice {
  platform: string;
  platformCode: string;
  price: number;
  currency: string;
  cabin: string;
  available: boolean;
  url: string;
  tag?: string;
}

// Refund/change rules
export interface RefundRule {
  type: '不可退' | '免费退' | '扣手续费退';
  refundFee?: number;
  changeFee?: number;
  conditions: string[];
}

// Additional fees
export interface FeeItem {
  name: string;
  description: string;
  amount?: number;
}

// Price history
export interface PricePoint {
  date: string;
  price: number;
  avgPrice?: number;
}

// Deal flight (special price)
export interface DealFlight extends Omit<Flight, 'discount'> {
  dealPrice: number;
  originalPrice: number;
  discountPercent: number;
  expireTime: string;
  tag: string;
}

// Monitor item
export interface MonitorItem {
  id: string;
  from: string;
  to: string;
  date?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  priceThreshold: number;
  enableNotification: boolean;
  notifyType: 'email' | 'browser';
  createdAt: string;
  status: 'active' | 'paused' | 'triggered';
}

// Community post
export interface Post {
  id: string;
  author: {
    name: string;
    avatar: string;
    level: number;
  };
  title: string;
  content: string;
  images?: string[];
  route?: {
    from: string;
    to: string;
  };
  rating: number;
  likes: number;
  comments: number;
  createdAt: string;
  tags: string[];
}

// Comment
export interface Comment {
  id: string;
  postId: string;
  author: {
    name: string;
    avatar: string;
  };
  content: string;
  likes: number;
  createdAt: string;
  replies?: Comment[];
}

// City/Airport
export interface City {
  code: string;
  name: string;
  nameEn: string;
  pinyin: string;
  shortPinyin: string;
  country: string;
  countryCode: string;
  airport?: string;
  popular?: boolean;
}

// Search form
export interface SearchFormData {
  from: string;
  to: string;
  date: string;
}

// Navigation tab
export interface NavTab {
  id: string;
  label: string;
  path: string;
  icon: string;
}
