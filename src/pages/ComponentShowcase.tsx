import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { InputField } from '@/components/InputField/InputField';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components';
import { StatusBadge } from '@/components/ui/status-badge';
import { Column } from '@/types/table';
import { mockProducts, mockUsers, Product, User } from '@/data/mockdata';

const ComponentShowcase = () => {
  const [basicValue, setBasicValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [emailValue, setEmailValue] = useState('user@example.com');

    const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingProducts, setLoadingProducts] = useState(false);

  // User table columns
  const userColumns: Column<User>[] = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      sortable: true,
    },
    {
      key: 'email',
      title: 'Email',
      dataIndex: 'email',
      sortable: true,
    },
    {
      key: 'role',
      title: 'Role',
      dataIndex: 'role',
      sortable: true,
    },
    {
      key: 'department',
      title: 'Department',
      dataIndex: 'department',
      sortable: true,
    },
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

  // Product table columns
  const productColumns: Column<Product>[] = [
    {
      key: 'name',
      title: 'Product',
      dataIndex: 'name',
      sortable: true,
    },
    {
      key: 'category',
      title: 'Category',
      dataIndex: 'category',
      sortable: true,
    },
    {
      key: 'price',
      title: 'Price',
      dataIndex: 'price',
      sortable: true,
      render: (price: number) => `$${price.toFixed(2)}`,
    },
    {
      key: 'stock',
      title: 'Stock',
      dataIndex: 'stock',
      sortable: true,
    },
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

  const simulateLoading = (setter: (loading: boolean) => void) => {
    setter(true);
    setTimeout(() => setter(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-12 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
           React Component Development Assignment
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Beautiful, accessible, and customizable React components built with TypeScript and Tailwind CSS
          </p>
        </div>

        {/* InputField Component Showcase */}
        <section className="space-y-8">
           <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground">InputField Components</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A flexible input component with validation states, multiple variants, and built-in accessibility.
          </p>
        </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Basic Examples */}
            <Card className="p-6 space-y-6">
              <h3 className="text-xl font-semibold">Basic Examples</h3>
              
              <InputField
                label="Standard Input"
                placeholder="Enter your text here..."
                value={basicValue}
                onChange={(e) => setBasicValue(e.target.value)}
                helperText="This is a helper text message"
              />

              <InputField
                label="Email Address"
                type="email"
                placeholder="user@example.com"
                value={emailValue}
                onChange={(e) => setEmailValue(e.target.value)}
              />

              <InputField
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={passwordValue}
                onChange={(e) => setPasswordValue(e.target.value)}
                helperText="Password must be at least 8 characters"
              />
            </Card>

            {/* Variants */}
            <Card className="p-6 space-y-6">
              <h3 className="text-xl font-semibold">Variants</h3>
              
              <InputField
                label="Outlined (Default)"
                variant="outlined"
                placeholder="Outlined variant"
                helperText="Clean borders with focus states"
              />

              <InputField
                label="Filled"
                variant="filled"
                placeholder="Filled variant"
                helperText="Subtle background with borders"
              />

              <InputField
                label="Ghost"
                variant="ghost"
                placeholder="Ghost variant"
                helperText="Minimal style that appears on hover/focus"
              />
            </Card>

            {/* Sizes */}
            <Card className="p-6 space-y-6">
              <h3 className="text-xl font-semibold">Sizes</h3>
              
              <InputField
                label="Small"
                size="sm"
                placeholder="Small input"
              />

              <InputField
                label="Medium (Default)"
                size="md"
                placeholder="Medium input"
              />

              <InputField
                label="Large"
                size="lg"
                placeholder="Large input"
              />
            </Card>

            {/* States */}
            <Card className="p-6 space-y-6">
              <h3 className="text-xl font-semibold">States</h3>
              
              <InputField
                label="Error State"
                placeholder="This field has an error"
                invalid={true}
                errorMessage="This field is required"
              />

              <InputField
                label="Disabled"
                placeholder="This input is disabled"
                disabled={true}
                value="Disabled value"
              />

              <InputField
                label="Loading"
                placeholder="Loading state"
                loading={true}
                value="Processing..."
              />
            </Card>

            {/* Advanced Features */}
            <Card className="p-6 space-y-6 lg:col-span-2">
              <h3 className="text-xl font-semibold">Advanced Features</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField
                  label="With Clear Button"
                  placeholder="Type something..."
                  showClearButton={true}
                  helperText="Clear button appears when there's content"
                />

                <InputField
                  label="Password Toggle"
                  type="password"
                  placeholder="Password with toggle"
                  helperText="Click the eye icon to toggle visibility"
                />

                <InputField
                  label="No Clear Button"
                  placeholder="No clear button"
                  showClearButton={false}
                  value="Some content"
                />

                <InputField
                  label="Custom Styling"
                  placeholder="Custom styled input"
                  className="border-primary focus:border-primary-light"
                  helperText="You can override styles with className"
                />
              </div>
            </Card>
          </div>
        </section>
 <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-foreground"> DataTable Component</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive data table component with sorting, selection, loading states, and responsive design.
            Built with React, TypeScript, and Tailwind CSS.
          </p>
        </div>

        {/* Users Table */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">Team Members</h2>
              <p className="text-muted-foreground">Manage your team with sortable columns and multi-selection</p>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={() => simulateLoading(setLoadingUsers)}
                disabled={loadingUsers}
                className='text-foreground'
              >
                Refresh Data
              </Button>
              {selectedUsers.length > 0 && (
                <Button variant="default" className='text-foreground'>
                  Actions ({selectedUsers.length})
                </Button>
              )}
            </div>
          </div>
          
          <DataTable
            data={mockUsers}
            columns={userColumns}
            loading={loadingUsers}
            selectable={true}
            multiSelect={true}
            onRowSelect={setSelectedUsers}
            className="animate-slide-in"
          />
        </section>

        {/* Products Table */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">Product Inventory</h2>
              <p className="text-muted-foreground">Track your products with status indicators and custom renderers</p>
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={() => simulateLoading(setLoadingProducts)}
                disabled={loadingProducts}
                className='text-foreground'
              >
                Refresh Inventory
              </Button>
              {selectedProducts.length > 0 && (
                <Button variant="default">
                  Bulk Actions ({selectedProducts.length})
                </Button>
              )}
            </div>
          </div>
          
          <DataTable
            data={mockProducts}
            columns={productColumns}
            loading={loadingProducts}
            selectable={true}
            multiSelect={true}
            onRowSelect={setSelectedProducts}
            className="animate-slide-in"
          />
        </section>
      </div>
    </div>

        {/* Technical Details */}
        <section className="text-center space-y-4">
          <h3 className="text-2xl font-semibold text-foreground">Technical Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="p-4 rounded-lg bg-card">
              <h4 className="font-medium mb-2 text-muted-foreground">TypeScript Support</h4>
              <p className="text-sm text-muted-foreground">
                Full TypeScript support with proper prop types and intellisense
              </p>
            </div>
            <div className="p-4 rounded-lg bg-card">
              <h4 className="font-medium mb-2 text-muted-foreground">Accessibility</h4>
              <p className="text-sm text-muted-foreground">
                ARIA labels, keyboard navigation, and focus management built-in
              </p>
            </div>
            <div className="p-4 rounded-lg bg-card">
              <h4 className="font-medium mb-2 text-muted-foreground">Design System</h4>
              <p className="text-sm text-muted-foreground">
                Consistent theming with CSS variables and semantic tokens
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ComponentShowcase;