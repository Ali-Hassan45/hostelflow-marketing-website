import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/site';

interface AppRedirectLinkProps {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

/**
 * Redirects users to the centralized HostelFlow SaaS login/signup application.
 */
export function AppRedirectLink({ children, className = '', ariaLabel }: AppRedirectLinkProps) {
  return (
    <a
      href={siteConfig.appUrl}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </a>
  );
}

interface InternalButtonLinkProps {
  to: string;
  children: ReactNode;
  className?: string;
}

export function InternalButtonLink({ to, children, className = '' }: InternalButtonLinkProps) {
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}
