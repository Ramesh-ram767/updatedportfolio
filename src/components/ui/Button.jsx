export function Button({
  as = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const Component = as;

  const base =
    'theme-surface inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-transform duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap';

  const variants = {
    primary:
      'bg-[var(--accent-primary)] text-white shadow-[var(--shadow-button)] hover:brightness-110',
    secondary:
      'border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--border-accent)] hover:text-[var(--accent-primary)]',
    ghost:
      'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]',
  };

  const sizes = {
    sm: 'px-3.5 py-2 text-sm',
    md: 'px-5 py-2.5 text-sm sm:text-base',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <Component className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </Component>
  );
}
