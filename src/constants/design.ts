// Hệ thống thiết kế đồng nhất cho AgentMasFE

// Màu sắc chính - Sử dụng biến CSS
export const colors = {
  // Brand colors
  brand: {
    blue: 'var(--brand-blue)',
    navy: 'var(--brand-navy)',
    purple: 'var(--brand-purple)',
    emerald: 'var(--brand-emerald)',
    cyan: 'var(--brand-cyan)',
    indigo: 'var(--brand-indigo)',
    pink: 'var(--brand-pink)',
    rose: 'var(--brand-rose)',
    orange: 'var(--brand-orange)',
    amber: 'var(--brand-amber)',
    yellow: 'var(--brand-yellow)',
    lime: 'var(--brand-lime)',
    green: 'var(--brand-green)',
    teal: 'var(--brand-teal)',
    slate: 'var(--brand-slate)',
    gray: 'var(--brand-gray)',
    zinc: 'var(--brand-zinc)',
    neutral: 'var(--brand-neutral)',
    stone: 'var(--brand-stone)',
  },
  
  // Neutral colors
  neutral: {
    white: 'var(--neutral-white)',
    50: 'var(--neutral-50)',
    100: 'var(--neutral-100)',
    200: 'var(--neutral-200)',
    300: 'var(--neutral-300)',
    400: 'var(--neutral-400)',
    500: 'var(--neutral-500)',
    600: 'var(--neutral-600)',
    700: 'var(--neutral-700)',
    800: 'var(--neutral-800)',
    900: 'var(--neutral-900)',
  },
  
  // Status colors
  status: {
    success: 'var(--status-success)',
    warning: 'var(--status-warning)',
    error: 'var(--status-error)',
    info: 'var(--status-info)',
  },
};

// Spacing system
export const spacing = {
  xs: '0.25rem',    // 4px
  sm: '0.5rem',     // 8px
  md: '0.75rem',    // 12px
  lg: '1rem',       // 16px
  xl: '1.25rem',    // 20px
  '2xl': '1.5rem',  // 24px
  '3xl': '1.875rem', // 30px
  '4xl': '2.25rem', // 36px
  '5xl': '3rem',    // 48px
  '6xl': '3.75rem', // 60px
};

// Typography
export const typography = {
  fontFamily: {
    heading: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
    nav: "'Inter', system-ui, -apple-system, sans-serif",
    body: "'Inter', system-ui, -apple-system, sans-serif",
    mono: "'Fira Code', 'Courier New', monospace",
  },
  
  fontSize: {
    xs: '0.75rem',     // 12px
    sm: '0.875rem',    // 14px
    base: '1rem',      // 16px
    lg: '1.125rem',    // 18px
    xl: '1.25rem',     // 20px
    '2xl': '1.5rem',   // 24px
    '3xl': '1.875rem', // 30px
    '4xl': '2.25rem',  // 36px
    '5xl': '3rem',     // 48px
    '6xl': '3.75rem',  // 60px
  },
  
  fontWeight: {
    light: '300',
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  
  lineHeight: {
    tight: '1.25',
    normal: '1.5',
    relaxed: '1.75',
  },
};

// Border radius
export const borderRadius = {
  none: '0',
  sm: '0.25rem',     // 4px
  md: '0.375rem',    // 6px
  lg: '0.5rem',      // 8px
  xl: '0.75rem',     // 12px
  '2xl': '1rem',     // 16px
  '3xl': '1.5rem',   // 24px
  full: '9999px',
};

// Shadows
export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
  
  // Colored shadows
  brand: {
    blue: '0 10px 15px -3px rgba(59, 130, 246, 0.1), 0 4px 6px -2px rgba(59, 130, 246, 0.05)',
    purple: '0 10px 15px -3px rgba(139, 92, 246, 0.1), 0 4px 6px -2px rgba(139, 92, 246, 0.05)',
    emerald: '0 10px 15px -3px rgba(16, 185, 129, 0.1), 0 4px 6px -2px rgba(16, 185, 129, 0.05)',
  },
};

// Animation durations - Sử dụng biến CSS
export const transitions = {
  fast: 'var(--transition-fast)',
  normal: 'var(--transition-normal)',
  slow: 'var(--transition-slow)',
};

// Z-index scale
export const zIndex = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modalBackdrop: 1040,
  modal: 1050,
  popover: 1060,
  tooltip: 1070,
  toast: 1080,
};

// Glass effect styles - Sử dụng biến CSS
export const glass = {
  light: 'glass-light',
  medium: 'glass-medium',
  heavy: 'glass-heavy',
  overlay: 'glass-overlay',
};

// Gradient backgrounds
export const gradients = {
  header: 'bg-gradient-to-b from-slate-50/90 to-white/40 backdrop-blur-xl',
  tab: 'bg-gradient-to-b from-slate-50/90 to-white/40 backdrop-blur-xl',
  card: 'bg-white/60 backdrop-blur-xl border border-white/60',
  form: 'bg-white/70 backdrop-blur-lg border border-white/70',
  modal: 'bg-white/90 backdrop-blur-2xl border border-white/90',
  
  // Accent gradients
  blue: 'bg-gradient-to-r from-blue-500/10 to-blue-600/5',
  purple: 'bg-gradient-to-r from-purple-500/10 to-purple-600/5',
  emerald: 'bg-gradient-to-r from-emerald-500/10 to-emerald-600/5',
  cyan: 'bg-gradient-to-r from-cyan-500/10 to-cyan-600/5',
  indigo: 'bg-gradient-to-r from-indigo-500/10 to-indigo-600/5',
  pink: 'bg-gradient-to-r from-pink-500/10 to-pink-600/5',
  rose: 'bg-gradient-to-r from-rose-500/10 to-rose-600/5',
  orange: 'bg-gradient-to-r from-orange-500/10 to-orange-600/5',
  amber: 'bg-gradient-to-r from-amber-500/10 to-amber-600/5',
  yellow: 'bg-gradient-to-r from-yellow-500/10 to-yellow-600/5',
  lime: 'bg-gradient-to-r from-lime-500/10 to-lime-600/5',
  green: 'bg-gradient-to-r from-green-500/10 to-green-600/5',
  teal: 'bg-gradient-to-r from-teal-500/10 to-teal-600/5',
  slate: 'bg-gradient-to-r from-slate-500/10 to-slate-600/5',
  gray: 'bg-gradient-to-r from-gray-500/10 to-gray-600/5',
  zinc: 'bg-gradient-to-r from-zinc-500/10 to-zinc-600/5',
  neutral: 'bg-gradient-to-r from-neutral-500/10 to-neutral-600/5',
  stone: 'bg-gradient-to-r from-stone-500/10 to-stone-600/5',
};

// Component styles
export const componentStyles = {
  header: {
    base: 'px-8 py-6 relative z-20 border-b border-white/60 shadow-sm overflow-hidden',
    background: gradients.header,
    title: 'text-3xl font-heading font-extrabold text-brand-navy tracking-tight',
    subtitle: 'text-slate-500 mt-4 text-lg font-medium leading-relaxed max-w-2xl',
    statusBadge: 'flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 border border-white/60 shadow-sm backdrop-blur-sm',
    statusDot: 'relative flex h-2.5 w-2.5',
    statusText: 'text-xs font-bold uppercase tracking-wide',
  },
  
  tabs: {
    container: 'px-8 pt-4 relative z-10 border-b border-white/60 shadow-sm overflow-hidden',
    background: gradients.tab,
    header: 'flex items-center gap-4 mb-2',
    headerLine: 'h-px w-4 bg-slate-300',
    headerTitle: 'text-[10px] font-nav font-bold uppercase tracking-[0.2em] text-slate-400',
    tabButton: 'group relative flex items-center justify-between rounded-xl px-4 py-3 text-sm font-nav font-bold transition-all duration-200',
    activeTab: 'bg-[#334155] text-white shadow-lg shadow-black/20 ring-1 ring-white/20',
    inactiveTab: 'text-slate-600 hover:bg-white/20 hover:text-brand-blue',
    tabIcon: 'text-blue-400',
    activeIndicator: 'h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse shadow-sm shadow-blue-400/50',
  },
  
  card: {
    base: 'rounded-xl p-5 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ring-1 ring-white/40',
    background: gradients.card,
    title: 'text-lg font-heading font-bold text-brand-navy mb-2',
    content: 'text-sm text-slate-600 leading-relaxed',
    badge: 'px-2 py-0.5 text-xs font-bold rounded-md border',
  },
  
  form: {
    container: 'bg-white/70 backdrop-blur-lg rounded-2xl border border-white/70 shadow-xl p-8 ring-1 ring-white/50',
    field: 'space-y-2',
    label: 'text-sm font-bold text-slate-600 uppercase tracking-wide',
    input: 'w-full px-4 py-3 rounded-xl border border-white/60 bg-white/50 focus:bg-white focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all text-brand-navy outline-none font-medium',
    textarea: 'w-full px-4 py-3 rounded-xl border border-white/60 bg-white/50 focus:bg-white focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all text-brand-navy outline-none font-medium resize-none',
    select: 'w-full px-4 py-3 rounded-xl border border-white/60 bg-white/50 focus:bg-white focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 transition-all text-brand-navy outline-none font-medium appearance-none cursor-pointer',
    button: 'flex items-center gap-2 px-8 py-3 bg-brand-blue text-white rounded-xl font-bold hover:bg-blue-600 shadow-lg shadow-blue-500/30 hover:shadow-blue-600/40 hover:-translate-y-0.5 transition-all',
    cancelButton: 'px-6 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-100 transition-all',
  },
  
  button: {
    primary: 'flex items-center gap-2 px-6 py-3 bg-brand-blue text-white rounded-xl font-bold hover:bg-blue-600 shadow-lg shadow-blue-500/30 hover:shadow-blue-600/40 hover:-translate-y-0.5 transition-all',
    secondary: 'flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-xl rounded-xl border border-white/60 text-brand-navy font-bold hover:bg-white hover:border-brand-blue/30 hover:text-brand-blue transition-all shadow-lg',
    ghost: 'p-2.5 rounded-xl text-slate-400 hover:text-brand-blue hover:bg-white/50 transition-all',
    danger: 'p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all',
    icon: 'p-2.5 rounded-xl text-slate-400 hover:text-brand-blue hover:bg-white/50 transition-all',
  },
  
  loading: {
    container: 'flex h-full items-center justify-center',
    spinner: 'animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue mx-auto mb-4',
    text: 'text-brand-navy',
  },
};
