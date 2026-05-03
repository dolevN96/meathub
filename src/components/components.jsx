// MeatHub - Shared Components
// Exported to window for use across screens

const { useState, useEffect, useRef, useCallback } = React;

// ─── Responsive Hook ────────────────────────────────────────────────────────
const useResponsive = () => {
  const [size, setSize] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1024,
    isMobile: typeof window !== 'undefined' ? window.innerWidth < 640,
    isTablet: typeof window !== 'undefined' ? (window.innerWidth >= 640 && window.innerWidth < 1024),
    isDesktop: typeof window !== 'undefined' ? window.innerWidth >= 1024,
  }));

  useEffect(() => {
    const handleResize = () => {
      setSize({
        width: window.innerWidth,
        isMobile: window.innerWidth < 640,
        isTablet: window.innerWidth >= 640 && window.innerWidth < 1024,
        isDesktop: window.innerWidth >= 1024,
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
};

// ─── Icons (SVG inline) ─────────────────────────────────────────────────────
const Icon = ({ name, size = 20, color = 'currentColor', style = {} }) => {
  const icons = {
    home: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    cart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 001.99-1.83L23 6H6"/></svg>,
    user: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    group: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
    back: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={style}><polyline points="9 18 15 6"/></svg>,
    share: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={style}><polyline points="20 6 9 17 4 12"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="1" style={style}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    lock: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" style={style}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    minus: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" style={style}><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    map: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    clock: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    filter: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
    chevronDown: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><polyline points="6 9 12 15 18 9"/></svg>,
    verified: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={style}><path d="M12 2L14.5 7H20L15.7 10.4L17.5 16L12 12.6L6.5 16L8.3 10.4L4 7H9.5L12 2Z" fill="#2D6A3E" stroke="#2D6A3E" strokeWidth="0.5"/></svg>,
    qr: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" style={style}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="5" y="5" width="3" height="3" fill={color}/><rect x="16" y="5" width="3" height="3" fill={color}/><rect x="5" y="16" width="3" height="3" fill={color}/><path d="M14 14h3M14 17h1M17 17h3M20 14v3M20 20h-3M17 20v-2"/></svg>,
    google: <svg width={size} height={size} viewBox="0 0 24 24" style={style}><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>,
    package: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
    chevronLeft: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={style}><polyline points="15 18 9 12 15 6"/></svg>,
  };
  return icons[name] || null;
};

// ─── Grade Badge ────────────────────────────────────────────────────────────
const GradeBadge = ({ grade, size = 'md' }) => {
  const sizes = { sm: { fontSize: 9, px: 6, py: 3 }, md: { fontSize: 11, px: 8, py: 4 }, lg: { fontSize: 13, px: 10, py: 5 } };
  const s = sizes[size] || sizes.md;
  return (
    <span style={{
      background: 'rgba(42,21,24,0.75)',
      backdropFilter: 'blur(4px)',
      color: '#D4A849',
      fontWeight: 800,
      fontSize: s.fontSize,
      padding: `${s.py}px ${s.px}px`,
      borderRadius: 6,
      letterSpacing: '1px',
      display: 'inline-block',
    }}>GRADE {grade}</span>
  );
};

// ─── Primary Button ─────────────────────────────────────────────────────────
const BtnPrimary = ({ children, onClick, disabled, fullWidth, style = {}, size = 'md' }) => {
  const [hover, setHover] = React.useState(false);
  const heights = { sm: 40, md: 52, lg: 56 };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: disabled ? '#C4B5B8' : hover ? '#4A1220' : '#6B1A2A',
        color: '#fff',
        border: 'none',
        borderRadius: 16,
        height: heights[size],
        padding: '0 24px',
        fontFamily: 'var(--font)',
        fontWeight: 800,
        fontSize: size === 'sm' ? 13 : 15,
        cursor: disabled ? 'not-allowed' : 'pointer',
        width: fullWidth ? '100%' : 'auto',
        boxShadow: disabled ? 'none' : hover ? '0 6px 20px rgba(107,26,42,0.4)' : '0 4px 16px rgba(107,26,42,0.3)',
        transition: 'all 0.2s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        ...style,
      }}
    >{children}</button>
  );
};

// ─── Secondary Button ────────────────────────────────────────────────────────
const BtnSecondary = ({ children, onClick, fullWidth, style = {} }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? '#DDD0C0' : '#EAD9C0',
        color: '#2A1518',
        border: 'none',
        borderRadius: 16,
        height: 52,
        padding: '0 24px',
        fontFamily: 'var(--font)',
        fontWeight: 700,
        fontSize: 15,
        cursor: 'pointer',
        width: fullWidth ? '100%' : 'auto',
        transition: 'background 0.2s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        ...style,
      }}
    >{children}</button>
  );
};

// ─── Tag / Pill ──────────────────────────────────────────────────────────────
const Tag = ({ children, active, onClick, style = {} }) => {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? '#6B1A2A' : '#fff',
        color: active ? '#fff' : '#6B5651',
        border: `1px solid ${active ? '#6B1A2A' : '#EDE5DC'}`,
        borderRadius: 8,
        padding: '6px 14px',
        fontSize: 12,
        fontWeight: active ? 700 : 600,
        fontFamily: 'var(--font)',
        cursor: 'pointer',
        letterSpacing: '0.5px',
        transition: 'all 0.15s',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >{children}</button>
  );
};

// ─── Live Progress Bar ───────────────────────────────────────────────────────
const LiveProgressBar = ({ filled, total, showLabel = true, compact = false }) => {
  const pct = Math.min(100, Math.round((filled / total) * 100));
  const [animPct, setAnimPct] = React.useState(0);
  React.useEffect(() => {
    const t = setTimeout(() => setAnimPct(pct), 100);
    return () => clearTimeout(t);
  }, [pct]);

  return (
    <div>
      {showLabel && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ background: '#6B1A2A', color: '#fff', fontSize: 9, fontWeight: 800, padding: '3px 7px', borderRadius: 6, letterSpacing: 1 }}>LIVE</span>
            <span style={{ color: '#6B5651', fontSize: 12 }}>{filled} / {total} ק"ג</span>
          </div>
          <span style={{ color: '#6B1A2A', fontWeight: 800, fontSize: 15 }}>{pct}%</span>
        </div>
      )}
      <div style={{ background: '#EAD9C0', borderRadius: 999, height: compact ? 8 : 12, overflow: 'hidden', position: 'relative' }}>
        <div style={{
          width: `${animPct}%`,
          height: '100%',
          background: 'linear-gradient(90deg, #6B1A2A, #9B2A3E)',
          borderRadius: 999,
          transition: 'width 1s ease',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'repeating-linear-gradient(45deg, transparent, transparent 6px, rgba(255,255,255,0.12) 6px, rgba(255,255,255,0.12) 12px)',
            animation: 'stripes 1s linear infinite',
          }} />
        </div>
      </div>
    </div>
  );
};

// ─── Countdown Timer ─────────────────────────────────────────────────────────
const CountdownTimer = ({ endsAt, style = {} }) => {
  const [time, setTime] = React.useState('');
  React.useEffect(() => {
    const update = () => {
      const diff = endsAt - Date.now();
      if (diff <= 0) { setTime('נסגר'); return; }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTime(`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [endsAt]);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#2A1518', borderRadius: 999, padding: '6px 14px', ...style }}>
      <Icon name="clock" size={14} color="#D4A849" />
      <span style={{ color: '#D4A849', fontWeight: 800, fontSize: 14, letterSpacing: 1, fontVariantNumeric: 'tabular-nums' }}>{time}</span>
    </div>
  );
};

// ─── Product Card ────────────────────────────────────────────────────────────
const ProductCard = ({ product, onPress }) => {
  const [hover, setHover] = React.useState(false);
  const importer = getImporter(product.importer);
  const saving = getSavingPercent(product.priceRetail, product.priceGroup);
  const groups = getGroupsByProduct(product.id);
  const imageUrl = product.imageUrl || getProductImageUrl(product.id);

  return (
    <div
      onClick={() => onPress && onPress(product)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      role="article"
      tabIndex="0"
      onKeyPress={(e) => { if (e.key === 'Enter') onPress && onPress(product); }}
      aria-label={`מוצר: ${product.name}, מחיר: ${product.priceGroup} שקל`}
      style={{
        background: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
        boxShadow: hover ? '0 8px 24px rgba(42,21,24,0.12)' : '0 2px 12px rgba(42,21,24,0.07)',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        transform: hover ? 'translateY(-2px)' : 'none',
      }}
    >
      {/* Image area */}
      <div style={{
        height: 130,
        background: `url(${imageUrl}) center/cover`,
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        padding: 10,
      }}>
        <img src={imageUrl} alt={product.imageAlt || product.name} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0, zIndex: 0 }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <GradeBadge grade={product.grade} />
        </div>
        {groups.length > 0 && (
          <div style={{ position: 'absolute', top: 10, left: 10, background: '#6B1A2A', borderRadius: 6, padding: '3px 7px', display: 'flex', alignItems: 'center', gap: 4, zIndex: 2 }} aria-label="קבוצה פעילה">
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#D4A849', animation: 'pulse 1.5s infinite' }} />
            <span style={{ color: '#fff', fontSize: 9, fontWeight: 800, letterSpacing: 1 }}>LIVE</span>
          </div>
        )}
      </div>
      {/* Content */}
      <div style={{ padding: '12px 14px 14px' }}>
        <div style={{ fontSize: 11, color: '#6B5651', marginBottom: 4 }}>{importer?.name} • {importer?.origin}</div>
        <div style={{ fontWeight: 700, fontSize: 14, color: '#2A1518', marginBottom: 8, lineHeight: 1.3 }}>{product.name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 900, fontSize: 16, color: '#6B1A2A' }}>₪{product.priceGroup}</span>
          <span style={{ fontSize: 12, color: '#6B5651', textDecoration: 'line-through' }}>₪{product.priceRetail}</span>
          <span style={{ background: '#FAF6F0', color: '#6B1A2A', fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 6, marginLeft: 'auto' }}>-{saving}%</span>
        </div>
        <div style={{ fontSize: 11, color: '#6B5651', marginTop: 4 }}>לק"ג</div>
      </div>
    </div>
  );
};

// ─── Bottom Navigation ───────────────────────────────────────────────────────
const BottomNav = ({ active, onNavigate, cartCount = 0 }) => {
  const items = [
    { key: 'home', icon: 'home', label: 'בית' },
    { key: 'catalog', icon: 'search', label: 'קטלוג' },
    { key: 'groups', icon: 'group', label: 'קבוצות' },
    { key: 'cart', icon: 'cart', label: 'עגלה', badge: cartCount },
    { key: 'profile', icon: 'user', label: 'פרופיל' },
  ];
  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      background: '#fff',
      borderTop: '1px solid #EDE5DC',
      display: 'flex',
      zIndex: 100,
      paddingBottom: 'env(safe-area-inset-bottom, 0px)',
    }}>
      {items.map(item => (
        <button
          key={item.key}
          onClick={() => onNavigate(item.key)}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
            padding: '10px 0 8px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: active === item.key ? '#6B1A2A' : '#6B5651',
            fontFamily: 'var(--font)',
            position: 'relative',
          }}
        >
          <div style={{ position: 'relative' }}>
            <Icon name={item.icon} size={22} color={active === item.key ? '#6B1A2A' : '#6B5651'} />
            {item.badge > 0 && (
              <div style={{ position: 'absolute', top: -4, left: -4, background: '#6B1A2A', color: '#fff', fontSize: 9, fontWeight: 800, borderRadius: '50%', width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{item.badge}</div>
            )}
          </div>
          <span style={{ fontSize: 10, fontWeight: active === item.key ? 700 : 500 }}>{item.label}</span>
          {active === item.key && <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 20, height: 2, background: '#6B1A2A', borderRadius: 1 }} />}
        </button>
      ))}
    </div>
  );
};

// ─── Top Header ──────────────────────────────────────────────────────────────
const TopHeader = ({ title, onBack, onShare, rightActions, style = {} }) => (
  <div style={{ display: 'flex', alignItems: 'center', padding: '14px 16px', background: '#fff', borderBottom: '1px solid #EDE5DC', position: 'sticky', top: 0, zIndex: 50, ...style }}>
    {onBack && (
      <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, marginLeft: 4, display: 'flex' }}>
        <Icon name="chevronLeft" size={24} color="#2A1518" />
      </button>
    )}
    <div style={{ flex: 1, textAlign: 'center', fontWeight: 800, fontSize: 17, color: '#2A1518' }}>{title}</div>
    {onShare ? (
      <button onClick={onShare} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
        <Icon name="share" size={20} color="#2A1518" />
      </button>
    ) : rightActions || <div style={{ width: 32 }} />}
  </div>
);

// ─── Search Bar ──────────────────────────────────────────────────────────────
const SearchBar = ({ value, onChange, placeholder = 'חיפוש...' }) => (
  <div style={{ position: 'relative', margin: '12px 16px' }}>
    <div style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
      <Icon name="search" size={17} color="#6B5651" />
    </div>
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        width: '100%',
        height: 44,
        borderRadius: 999,
        border: '1px solid #EDE5DC',
        background: '#fff',
        paddingRight: 44,
        paddingLeft: 16,
        fontSize: 14,
        fontFamily: 'var(--font)',
        color: '#2A1518',
        outline: 'none',
        boxShadow: '0 1px 6px rgba(42,21,24,0.06)',
      }}
    />
  </div>
);

// ─── Importer Badge ───────────────────────────────────────────────────────────
const ImporterBadge = ({ importerId }) => {
  const imp = getImporter(importerId);
  if (!imp) return null;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#FAF6F0', borderRadius: 12, padding: '10px 14px', border: '1px solid #EDE5DC' }}>
      <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #6B1A2A, #4A1220)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#D4A849', fontWeight: 800, fontSize: 12 }}>{imp.logo}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 13, color: '#2A1518' }}>{imp.name}</div>
        <div style={{ fontSize: 11, color: '#6B5651', display: 'flex', alignItems: 'center', gap: 4 }}>
          <Icon name="map" size={11} color="#6B5651" />
          {imp.origin}
        </div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Icon name="star" size={12} color="#D4A849" />
          <span style={{ fontWeight: 700, fontSize: 13, color: '#2A1518' }}>{imp.rating}</span>
        </div>
        <div style={{ fontSize: 10, color: '#6B5651' }}>{imp.reviews} ביקורות</div>
      </div>
      {imp.verified && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, background: '#F0FFF4', borderRadius: 6, padding: '3px 7px' }}>
          <Icon name="check" size={11} color="#2D6A3E" />
          <span style={{ fontSize: 10, fontWeight: 700, color: '#2D6A3E' }}>מאומת</span>
        </div>
      )}
    </div>
  );
};

// ─── Responsive Grid ────────────────────────────────────────────────────────
const ResponsiveGrid = ({ children, gap = 12, mobileColumns = 1, tabletColumns = 2, desktopColumns = 3 }) => {
  const { isMobile, isTablet, isDesktop } = useResponsive();
  const cols = isMobile ? mobileColumns : isTablet ? tabletColumns : desktopColumns;
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap }}>
      {children}
    </div>
  );
};

// Export all to window
Object.assign(window, {
  Icon, GradeBadge, BtnPrimary, BtnSecondary, Tag,
  LiveProgressBar, CountdownTimer, ProductCard,
  BottomNav, TopHeader, SearchBar, ImporterBadge,
  useResponsive, ResponsiveGrid,
});
