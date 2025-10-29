import Link from 'next/link';

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({
  href,
  onClick,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseStyles = 'font-semibold rounded-lg transition-all inline-flex items-center justify-center gap-2';
  
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantStyles = {
    primary: 'text-white hover:shadow-lg',
    secondary: 'bg-gray-200 hover:bg-gray-300',
    outline: 'border-2 bg-transparent hover:shadow-md',
  };

  const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  const getVariantStyle = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: 'var(--blue-accent)',
          boxShadow: '0 2px 8px rgba(49, 130, 206, 0.25)',
        };
      case 'secondary':
        return {
          backgroundColor: 'var(--gray-medium)',
          color: 'var(--gray-dark)',
        };
      case 'outline':
        return {
          borderColor: 'var(--blue-accent)',
          color: 'var(--blue-accent)',
        };
      default:
        return {};
    }
  };

  if (href) {
    return (
      <Link href={href} className={combinedClassName} style={getVariantStyle()}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClassName} style={getVariantStyle()}>
      {children}
    </button>
  );
}
