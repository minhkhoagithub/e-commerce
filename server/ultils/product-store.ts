import type {Product} from '../../shared/types/product';
// import { initCustomFormatter } from 'vue';

export const initialProducts:Product[] = [
    {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 24990000,
    quantity: 10,
    category: 'Điện thoại',
    description:
      'iPhone 15 Pro sở hữu thiết kế titan, hiệu năng mạnh mẽ và hệ thống camera chuyên nghiệp.',
    image: 'https://fdn.gsmarena.com/imgroot/news/23/09/apple-iphone-15-series-camera-detail/-1039/gsmarena_001.jpg'
  },
  {
    id: 2,
    name: 'MacBook Air M3',
    price: 27990000,
    quantity: 5,
    category: 'Laptop',
    description:
      'MacBook Air M3 có thiết kế mỏng nhẹ, thời lượng pin dài và hiệu năng ổn định.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'AirPods Pro',
    price: 5490000,
    quantity: 20,
    category: 'Phụ kiện',
    description:
      'Tai nghe không dây hỗ trợ chống ồn chủ động và chế độ xuyên âm.',
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'Apple Watch Series 10',
    price: 10990000,
    quantity: 8,
    category: 'Đồng hồ thông minh',
    description:
      'Đồng hồ thông minh hỗ trợ theo dõi sức khỏe và hoạt động thể thao.',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 5,
    name: 'Samsung Galaxy S25',
    price: 22990000,
    quantity: 0,
    category: 'Điện thoại',
    description:
      'Điện thoại Samsung cao cấp với màn hình đẹp và hiệu năng mạnh mẽ.',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 6,
    name: 'Dell XPS 13',
    price: 31990000,
    quantity: 4,
    category: 'Laptop',
    description:
      'Laptop mỏng nhẹ phù hợp cho công việc, học tập và lập trình.',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=800&auto=format&fit=crop'
  }
]


export const productStore = {
    product: initialProducts,
    nextId:
        Math.max(
            0,
            ...initialProducts.map(x=> x.id),
        ) + 1
}
