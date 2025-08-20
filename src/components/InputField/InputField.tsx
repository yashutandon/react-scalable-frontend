import React, { useState, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Eye, EyeOff, X, Loader2 } from 'lucide-react';

export interface InputFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  showClearButton?: boolean;
  type?: 'text' | 'password' | 'email' | 'number';
  onClear?: () => void;
}

// Define variant styles using our design system
const getVariantStyles = (variant: 'filled' | 'outlined' | 'ghost', invalid: boolean, disabled: boolean) => {
  const baseStyles = 'input-transition focus-visible border';
  
  if (disabled) {
    return cn(baseStyles, 'bg-muted border-muted text-muted-foreground cursor-not-allowed opacity-60');
  }

  switch (variant) {
    case 'filled':
      return cn(
        baseStyles,
        'bg-input-bg border-input-border text-input-text placeholder:text-input-placeholder',
        'hover:border-input-border-hover focus:border-input-border-focus focus:shadow-focus',
        invalid && 'border-input-border-error focus:border-input-border-error focus:shadow-error'
      );
    
    case 'outlined':
      return cn(
        baseStyles,
        'bg-background border-input-border text-foreground placeholder:text-input-placeholder',
        'hover:border-input-border-hover focus:border-input-border-focus focus:shadow-focus',
        invalid && 'border-input-border-error focus:border-input-border-error focus:shadow-error'
      );
    
    case 'ghost':
      return cn(
        baseStyles,
        'bg-transparent border-transparent text-foreground placeholder:text-input-placeholder',
        'hover:bg-input-bg hover:border-input-border focus:bg-input-bg focus:border-input-border-focus focus:shadow-focus',
        invalid && 'focus:border-input-border-error focus:shadow-error'
      );
    
    default:
      return baseStyles;
  }
};

const getSizeStyles = (size: 'sm' | 'md' | 'lg') => {
  switch (size) {
    case 'sm':
      return 'h-8 px-3 text-sm rounded-sm';
    case 'md':
      return 'h-10 px-3 text-sm rounded';
    case 'lg':
      return 'h-12 px-4 text-base rounded-md';
    default:
      return 'h-10 px-3 text-sm rounded';
  }
};

const getLabelStyles = (size: 'sm' | 'md' | 'lg', invalid: boolean) => {
  const baseStyles = 'block font-medium mb-1.5';
  const sizeStyles = size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm';
  const invalidStyles = invalid ? 'text-destructive' : 'text-foreground';
  
  return cn(baseStyles, sizeStyles, invalidStyles);
};

const getHelperTextStyles = (invalid: boolean) => {
  return cn(
    'text-xs mt-1.5 animate-fade-in',
    invalid ? 'text-destructive' : 'text-muted-foreground'
  );
};

export const InputField = forwardRef<HTMLInputElement, InputFieldProps>(
  ({
    className,
    value,
    onChange,
    label,
    placeholder,
    helperText,
    errorMessage,
    disabled = false,
    invalid = false,
    loading = false,
    variant = 'outlined',
    size = 'md',
    showClearButton = true,
    type = 'text',
    onClear,
    ...props
  }, ref) => {
    const [showPassword, setShowPassword] = useState(false);
    const [internalValue, setInternalValue] = useState(value || '');
    
    const isPasswordType = type === 'password';
    const inputType = isPasswordType && showPassword ? 'text' : type;
    const hasValue = (value !== undefined ? value : internalValue).length > 0;
    const showClear = showClearButton && hasValue && !disabled && !loading;
    const showPasswordToggle = isPasswordType && !disabled;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      if (value === undefined) {
        setInternalValue(newValue);
      }
      onChange?.(e);
    };

    const handleClear = () => {
      const syntheticEvent = {
        target: { value: '' },
        currentTarget: { value: '' }
      } as React.ChangeEvent<HTMLInputElement>;
      
      if (value === undefined) {
        setInternalValue('');
      }
      
      onClear?.();
      onChange?.(syntheticEvent);
    };

    const currentValue = value !== undefined ? value : internalValue;
    const displayError = invalid && errorMessage;
    const displayHelper = !displayError && helperText;

    return (
      <div className="w-full">
        {label && (
          <label className={getLabelStyles(size, invalid)}>
            {label}
          </label>
        )}
        
        <div className="relative">
          <input
            ref={ref}
            type={inputType}
            value={currentValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled || loading}
            className={cn(
              getVariantStyles(variant, invalid, disabled || loading),
              getSizeStyles(size),
              'w-full outline-none',
              (showClear || showPasswordToggle || loading) && 'pr-10',
              className
            )}
            {...props}
          />
          
          {loading && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
            </div>
          )}
          
          {!loading && (showClear || showPasswordToggle) && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {showClear && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="text-muted-foreground hover:text-foreground input-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm p-0.5"
                  tabIndex={-1}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              
              {showPasswordToggle && (
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-muted-foreground hover:text-foreground input-transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm p-0.5"
                  tabIndex={-1}
                >
                  {showPassword ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                </button>
              )}
            </div>
          )}
        </div>
        
        {(displayError || displayHelper) && (
          <div className={getHelperTextStyles(!!displayError)}>
            {displayError || displayHelper}
          </div>
        )}
      </div>
    );
  }
);

InputField.displayName = 'InputField';