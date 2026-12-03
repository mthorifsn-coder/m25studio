import { Link as RouterLink, type To } from 'react-router-dom';
import { motion } from 'motion/react';
import { forwardRef, type AnchorHTMLAttributes } from 'react';

interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href?: string;
  to?: To;
  underline?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(
  (
    {
      href,
      to,
      underline = true,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const isExternal = href && (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:'));
    const isInternal = !to && !isExternal;

    const baseClasses = `
      relative inline-flex items-center gap-1.5
      transition-colors duration-300 ease-out
      focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ink focus-visible:ring-offset-1
    `;

    // Use native anchor for external links and when neither href nor to provided
    if (isExternal || (!to && !href)) {
      return (
        <a
          ref={ref}
          href={href || '#'}
          className={`${baseClasses} ${className}`}
          {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          {...props}
        >
          {children}
          {underline && (
            <motion.span
              className="absolute bottom-[-2px] left-0 w-full h-[1px] bg-current origin-right scale-x-0 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1, originX: 'left' }}
            />
          )}
        </a>
      );
    }

    // Use RouterLink for internal navigation
    return (
      <RouterLink
        ref={ref}
        to={to || href || '/'}
        className={`${baseClasses} ${className}`}
        {...props}
      >
        {children}
        {underline && (
          <motion.span
            className="absolute bottom-[-2px] left-0 w-full h-[1px] bg-current origin-right scale-x-0 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1, originX: 'left' }}
          />
        )}
      </RouterLink>
    );
  }
);

Link.displayName = 'Link';