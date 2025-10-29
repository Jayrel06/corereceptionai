interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'bordered' | 'elevated';
  className?: string;
}

export default function Card({ children, variant = 'default', className = '' }: CardProps) {
  const baseStyles = 'rounded-lg p-6 transition-all';
  
  const variantStyles = {
    default: 'bg-white',
    bordered: 'bg-white border border-gray-200',
    elevated: 'bg-white shadow-lg hover:shadow-xl',
  };

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`;

  return <div className={combinedClassName}>{children}</div>;
}
