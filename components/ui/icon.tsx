import * as React from 'react';

export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  name: string;
  size?: number | string;
}

const Icon = React.forwardRef<HTMLSpanElement, IconProps>(
  ({ className, name, size = 18, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={`material-symbols-outlined ${className || ''}`.trim()}
        style={{ fontSize: typeof size === 'number' ? `${size}px` : size }}
        {...props}
      >
        {name}
      </span>
    );
  },
);

Icon.displayName = 'Icon';

export { Icon };
