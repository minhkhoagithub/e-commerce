import type {Product} from '#shared/types/product';
import { initCustomFormatter } from 'vue';

export const initialProducts:Product[] = [
    {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 24990000,
    quantity: 10,
    category: 'Điện thoại',
    description:
      'iPhone 15 Pro sở hữu thiết kế titan, hiệu năng mạnh mẽ và hệ thống camera chuyên nghiệp.',
    image: 'https://placehold.co/600x400?text=iPhone+15+Pro'
  },
  {
    id: 2,
    name: 'MacBook Air M3',
    price: 27990000,
    quantity: 5,
    category: 'Laptop',
    description:
      'MacBook Air M3 có thiết kế mỏng nhẹ, thời lượng pin dài và hiệu năng ổn định.',
    image: 'https://placehold.co/600x400?text=MacBook+Air+M3'
  },
  {
    id: 3,
    name: 'AirPods Pro',
    price: 5490000,
    quantity: 20,
    category: 'Phụ kiện',
    description:
      'Tai nghe không dây hỗ trợ chống ồn chủ động và chế độ xuyên âm.',
    image: 'https://placehold.co/600x400?text=AirPods+Pro'
  },
  {
    id: 4,
    name: 'Apple Watch Series 10',
    price: 10990000,
    quantity: 8,
    category: 'Đồng hồ thông minh',
    description:
      'Đồng hồ thông minh hỗ trợ theo dõi sức khỏe và hoạt động thể thao.',
    image: 'https://placehold.co/600x400?text=Apple+Watch'
  },
  {
    id: 5,
    name: 'Samsung Galaxy S25',
    price: 22990000,
    quantity: 0,
    category: 'Điện thoại',
    description:
      'Điện thoại Samsung cao cấp với màn hình đẹp và hiệu năng mạnh mẽ.',
    image: 'https://placehold.co/600x400?text=Galaxy+S25'
  },
  {
    id: 6,
    name: 'Dell XPS 13',
    price: 31990000,
    quantity: 4,
    category: 'Laptop',
    description:
      'Laptop mỏng nhẹ phù hợp cho công việc, học tập và lập trình.',
    image: 'https://placehold.co/600x400?text=Dell+XPS+13'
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
