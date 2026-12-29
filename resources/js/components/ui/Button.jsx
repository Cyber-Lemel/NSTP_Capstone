const VARIANT_CLASSES = {
  primary: 'clsu-btn-primary',
  secondary:
    'border border-[#e3e9e5] bg-white text-[#1c2b23] hover:border-[#b7cdc0] hover:bg-[#f5faf7]',
  subtle:
    'border border-[#0a6b3c]/25 bg-[#eaf4ee] text-[#04301c] hover:border-[#0a6b3c]/50 hover:bg-[#dceee3]',
  gold:
    'border border-[#e0a70d] bg-[#ffd75e] text-[#04301c] hover:bg-[#f7c93e]',
  ghost:
    'border border-transparent bg-transparent text-[#5b6b62] hover:bg-[#eaf4ee] hover:text-[#04301c]',
};

const SIZE_CLASSES = {
  sm: 'min-h-9 px-3 text-xs rounded-lg',
  md: 'min-h-11 px-4 text-sm rounded-[9px]',
  lg: 'min-h-12 px-5 text-sm rounded-[10px]',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  disabled = false,
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 font-bold transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-55 ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
