export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'active' | 'inactive' | 'pending';
  joinDate: string;
  lastLogin: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  status: 'in-stock' | 'out-of-stock' | 'low-stock';
  rating: number;
}

export const mockUsers: User[] = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice.johnson@company.com',
    role: 'Senior Developer',
    department: 'Engineering',
    status: 'active',
    joinDate: '2022-03-15',
    lastLogin: '2024-01-15',
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob.smith@company.com',
    role: 'Product Manager',
    department: 'Product',
    status: 'active',
    joinDate: '2021-08-22',
    lastLogin: '2024-01-14',
  },
  {
    id: 3,
    name: 'Carol Williams',
    email: 'carol.williams@company.com',
    role: 'UX Designer',
    department: 'Design',
    status: 'inactive',
    joinDate: '2023-01-10',
    lastLogin: '2024-01-10',
  },
  {
    id: 4,
    name: 'David Brown',
    email: 'david.brown@company.com',
    role: 'DevOps Engineer',
    department: 'Engineering',
    status: 'active',
    joinDate: '2022-11-03',
    lastLogin: '2024-01-15',
  },
  {
    id: 5,
    name: 'Eva Davis',
    email: 'eva.davis@company.com',
    role: 'Marketing Manager',
    department: 'Marketing',
    status: 'pending',
    joinDate: '2024-01-01',
    lastLogin: '2024-01-12',
  },
  {
    id: 6,
    name: 'Frank Miller',
    email: 'frank.miller@company.com',
    role: 'Sales Representative',
    department: 'Sales',
    status: 'active',
    joinDate: '2023-06-18',
    lastLogin: '2024-01-13',
  },
];

export const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 199.99,
    stock: 45,
    status: 'in-stock',
    rating: 4.5,
  },
  {
    id: 2,
    name: 'Gaming Mouse',
    category: 'Electronics',
    price: 79.99,
    stock: 0,
    status: 'out-of-stock',
    rating: 4.8,
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    category: 'Electronics',
    price: 149.99,
    stock: 8,
    status: 'low-stock',
    rating: 4.6,
  },
  {
    id: 4,
    name: 'Monitor Stand',
    category: 'Accessories',
    price: 49.99,
    stock: 23,
    status: 'in-stock',
    rating: 4.2,
  },
  {
    id: 5,
    name: 'USB-C Hub',
    category: 'Accessories',
    price: 89.99,
    stock: 5,
    status: 'low-stock',
    rating: 4.3,
  },
  {
    id: 6,
    name: 'Laptop Sleeve',
    category: 'Accessories',
    price: 29.99,
    stock: 67,
    status: 'in-stock',
    rating: 4.0,
  },
];