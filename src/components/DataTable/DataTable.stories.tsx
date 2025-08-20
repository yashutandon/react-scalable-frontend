import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from './DataTable';
import { mockUsers, mockProducts, User, Product } from '@/data/mockdata';
import { Column } from '@/types/table';
import { StatusBadge } from '../ui/status-badge';

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'A flexible and accessible data table component with sorting, selection, and loading states.',
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof DataTable>;

// -------------------- User Columns --------------------
const userColumns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'role', title: 'Role', dataIndex: 'role', sortable: true },
  { key: 'department', title: 'Department', dataIndex: 'department', sortable: true },
  {
    key: 'status',
    title: 'Status',
    dataIndex: 'status',
    sortable: true,
    render: (status: string) => <StatusBadge status={status} />,
  },
  {
    key: 'joinDate',
    title: 'Join Date',
    dataIndex: 'joinDate',
    sortable: true,
    render: (date: string) => new Date(date).toLocaleDateString(),
  },
];

// -------------------- Product Columns --------------------
const productColumns: Column<Product>[] = [
  { key: 'name', title: 'Product', dataIndex: 'name', sortable: true },
  { key: 'category', title: 'Category', dataIndex: 'category', sortable: true },
  {
    key: 'price',
    title: 'Price',
    dataIndex: 'price',
    sortable: true,
    render: (price: number) => `$${price.toFixed(2)}`,
  },
  { key: 'stock', title: 'Stock', dataIndex: 'stock', sortable: true },
  {
    key: 'status',
    title: 'Status',
    dataIndex: 'status',
    sortable: true,
    render: (status: string) => <StatusBadge status={status} />,
  },
  {
    key: 'rating',
    title: 'Rating',
    dataIndex: 'rating',
    sortable: true,
    render: (rating: number) => (
      <div className="flex items-center space-x-1">
        <span>⭐</span>
        <span>{rating.toFixed(1)}</span>
      </div>
    ),
  },
];

// -------------------- Stories --------------------
export const Default: Story = {
  render: () => <DataTable<User> data={mockUsers} columns={userColumns} loading={false} selectable={false} />,
};

export const WithSelection: Story = {
  render: () => <DataTable<User> data={mockUsers} columns={userColumns} loading={false} selectable multiSelect />,
};

export const SingleSelection: Story = {
  render: () => <DataTable<User> data={mockUsers} columns={userColumns} loading={false} selectable multiSelect={false} />,
};

export const Loading: Story = {
  render: () => <DataTable<User> data={[]} columns={userColumns} loading selectable={false} />,
};

export const Empty: Story = {
  render: () => <DataTable<User> data={[]} columns={userColumns} loading={false} selectable={false} />,
};

export const ProductTable: Story = {
  render: () => <DataTable<Product> data={mockProducts} columns={productColumns} loading={false} selectable multiSelect />,
};

export const CustomStyling: Story = {
  render: () => (
    <DataTable<User>
      data={mockUsers.slice(0, 3)}
      columns={userColumns}
      loading={false}
      selectable
      multiSelect
      className="max-w-4xl mx-auto"
    />
  ),
};

export const MinimalColumns: Story = {
  render: () => (
    <DataTable<User>
      data={mockUsers}
      loading={false}
      selectable
      columns={[
        { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
        { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
        {
          key: 'status',
          title: 'Status',
          dataIndex: 'status',
          sortable: true,
          render: (status: string) => <StatusBadge status={status} />,
        },
      ]}
    />
  ),
};
