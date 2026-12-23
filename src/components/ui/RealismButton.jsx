/*
 * From Uiverse.io by Spacious74 - https://uiverse.io/Spacious74/helpless-tiger-55
 * MIT License, Copyright (c) Spacious74 (VishalS)
 */

export function RealismButton({
  as = 'button',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  const Component = as;
  const sizeClass =
    size === 'sm'
      ? 'uiverse-realism-btn--sm'
      : size === 'lg'
        ? 'uiverse-realism-btn--lg'
        : 'uiverse-realism-btn--md';

  return (
    <Component className={`uiverse-realism-btn ${sizeClass} ${className}`} {...props}>
      <span aria-hidden="true" className="uiverse-realism-blob1" />
      <span aria-hidden="true" className="uiverse-realism-blob2" />
      <span className="uiverse-realism-inner">{children}</span>
    </Component>
  );
}
