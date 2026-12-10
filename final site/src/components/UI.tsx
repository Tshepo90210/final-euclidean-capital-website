import React from 'react';
import { Link } from 'react-router-dom';

export function ArrowGlyph({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`h-3.5 w-3.5 shrink-0 ${className}`}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path className="ec-arrow-stem" d="M1 6h9" />
      <path className="ec-arrow-head" d="M6.5 2.5 10 6l-3.5 3.5" />
    </svg>
  );
}

interface ActionButtonProps {
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'light';
  withArrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

export function ActionButton({
  to,
  href,
  onClick,
  type = 'button',
  variant = 'light',
  withArrow = false,
  className = '',
  children,
}: ActionButtonProps) {
  const base =
    'ec-arrow-btn inline-flex items-center justify-center gap-3 h-12 px-7 rounded-[2px] border text-[13px] font-medium tracking-[0.08em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap';
  const styles =
    variant === 'primary'
      ? 'bg-[#12182B] text-white border-white/25 hover:bg-[#0c111f] hover:border-[#749DCB]'
      : 'bg-white text-[#12182B] border-transparent hover:bg-[#749DCB] hover:text-[#12182B]';

  const content = (
    <>
      <span>{children}</span>
      {withArrow && <ArrowGlyph />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`${base} ${styles} ${className}`}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={`${base} ${styles} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${base} ${styles} ${className}`}>
      {content}
    </button>
  );
}

interface SectionHeaderProps {
  id?: string;
  eyebrow?: string;
  title: string;
  lede?: string;
  align?: 'center' | 'left';
  withRule?: boolean;
  as?: 'h1' | 'h2';
  className?: string;
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  lede,
  align = 'left',
  withRule = false,
  as = 'h2',
  className = '',
}: SectionHeaderProps) {
  const isCenter = align === 'center';
  const Tag = as;
  const headingSize =
    as === 'h1'
      ? 'text-[clamp(2.25rem,4vw,3.75rem)] leading-[1.06]'
      : 'text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.12]';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? 'items-center text-center mx-auto max-w-3xl' : 'items-start text-left max-w-3xl'
      } ${withRule ? 'pb-5 relative' : ''} ${className}`}
    >
      {eyebrow && (
        <span className="text-[12px] font-medium tracking-[0.18em] uppercase text-[#749DCB]">
          {eyebrow}
        </span>
      )}
      <Tag id={id} className={`font-display font-normal text-white ${headingSize}`}>
        {title}
      </Tag>
      {lede && (
        <p className="text-[clamp(1rem,1.15vw,1.1875rem)] leading-[1.62] text-[#D5DEE8]">
          {lede}
        </p>
      )}
      {withRule && (
        <span
          aria-hidden="true"
          className={`block h-px w-[120px] bg-white/25 ${
            isCenter ? 'mt-1 mx-auto' : 'mt-1'
          }`}
        />
      )}
    </div>
  );
}
