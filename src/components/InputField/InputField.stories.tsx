import type { Meta, StoryObj } from '@storybook/react';
import { InputField } from './InputField';
import { useState } from 'react';

const meta = {
  title: 'Components/InputField',
  component: InputField,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible input component with validation states, multiple variants, and built-in accessibility features.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['filled', 'outlined', 'ghost'],
      description: 'Visual style variant of the input',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the input field',
    },
    type: {
      control: 'select',
      options: ['text', 'password', 'email', 'number'],
      description: 'HTML input type',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled',
    },
    invalid: {
      control: 'boolean',
      description: 'Whether the input is in an invalid state',
    },
    loading: {
      control: 'boolean',
      description: 'Whether the input is in a loading state',
    },
    showClearButton: {
      control: 'boolean',
      description: 'Whether to show the clear button when there is content',
    },
  },
} satisfies Meta<typeof InputField>;

export default meta;
type Story = StoryObj<typeof meta>;

// Wrapper component for stateful stories
const InputWrapper = (args: any) => {
  const [value, setValue] = useState(args.value || '');
  
  return (
    <div style={{ width: '300px' }}>
      <InputField
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </div>
  );
};

export const Default: Story = {
  render: InputWrapper,
  args: {
    label: 'Default Input',
    placeholder: 'Enter text here...',
    helperText: 'This is a helper text',
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '300px' }}>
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
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '300px' }}>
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
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '300px' }}>
      <InputField
        label="Normal State"
        placeholder="Normal input"
        helperText="Everything looks good"
      />
      <InputField
        label="Error State"
        placeholder="This field has an error"
        invalid={true}
        errorMessage="This field is required"
      />
      <InputField
        label="Disabled State"
        placeholder="This input is disabled"
        disabled={true}
        value="Disabled value"
      />
      <InputField
        label="Loading State"
        placeholder="Loading state"
        loading={true}
        value="Processing..."
      />
    </div>
  ),
};

export const PasswordField: Story = {
  render: InputWrapper,
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    helperText: 'Password must be at least 8 characters',
  },
};

export const WithClearButton: Story = {
  render: InputWrapper,
  args: {
    label: 'Input with Clear Button',
    placeholder: 'Type something to see clear button',
    showClearButton: true,
    helperText: 'Clear button appears when there is content',
  },
};

export const EmailField: Story = {
  render: InputWrapper,
  args: {
    label: 'Email Address',
    type: 'email',
    placeholder: 'user@example.com',
    helperText: 'Enter a valid email address',
  },
};

export const AllFeatures: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '300px' }}>
      <InputField
        label="Email with all features"
        type="email"
        placeholder="user@example.com"
        helperText="Enter your email address"
        showClearButton={true}
        size="lg"
        variant="outlined"
      />
      <InputField
        label="Password with toggle"
        type="password"
        placeholder="Enter password"
        helperText="Click the eye icon to toggle visibility"
        size="md"
        variant="filled"
      />
    </div>
  ),
};