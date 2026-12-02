interface Props {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZES = { sm: 'h-10 w-10 p-1.5', md: 'h-12 w-12 p-2', lg: 'h-16 w-16 p-2.5' };

/**
 * Official logos always sit on a white tile so their original colours and
 * proportions stay intact in both light and dark themes.
 */
export default function LogoBadge({ src, alt, size = 'md', className = '' }: Props) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-black/5 shadow-[0_1px_2px_rgb(0_0_0/0.06)] dark:ring-white/10 ${SIZES[size]} ${className}`}
    >
      <img src={src} alt={alt} loading="lazy" decoding="async" className="max-h-full max-w-full object-contain" />
    </span>
  );
}
