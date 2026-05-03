// MeatHub - Screen: Group View
const GroupViewScreen = ({ onNavigate, groupId, onAddToCart, cart }) => {
  const group = getGroup(groupId) || GROUPS[0];
  const product = getProduct(group.productId);
  const importer = getImporter(group.importer);
  const [qty, setQty] = React.useState(1);
  const [filledKg, setFilledKg] = React.useState(group.filledKg);
  const [joined, setJoined] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);
  const inCart = cart && cart.some(item => item.groupId === group.id);

  // Simulate real-time updates
  React.useEffect(() => {
    const interval = setInterval(() => {
      setFilledKg(prev => {
        const delta = (Math.random() - 0.3) * 0.5;
        return Math.min(group.totalKg, Math.max(group.filledKg - 2, prev + delta));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [group]);

  const pct = Math.min(100, Math.round((filledKg / group.totalKg) * 100));
  const saving = getSavingPercent(product.priceRetail, product.priceGroup);
  const totalPrice = (product.priceGroup * qty).toFixed(0);

  const handleJoin = () => {
    if (inCart) { onNavigate('cart'); return; }
    onAddToCart({ groupId: group.id, productId: product.id, qty, pricePerKg: product.priceGroup });
    setJoined(true);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2500);
  };

  return (
    <div style={{ background: '#FAF6F0', minHeight: '100vh', paddingBottom: 100 }}>
      <TopHeader
        title={product.name}
        onBack={() => onNavigate('catalog')}
        onShare={() => {}}
      />

      {/* Product Hero */}
      <div style={{ height: 200, background: `linear-gradient(160deg, ${product.color1} 0%, ${product.color2} 100%)`, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 20 }}>
        <div style={{ position: 'absolute', top: 16, right: 16, display: 'flex', gap: 8 }}>
          <GradeBadge grade={product.grade} size="lg" />
        </div>
        <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, marginBottom: 4 }}>{importer?.name} • {importer?.origin}</div>
        <div style={{ color: '#fff', fontWeight: 900, fontSize: 24, marginBottom: 4 }}>{product.name}</div>
        <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13 }}>{product.description}</div>
      </div>

      <div style={{ padding: '0 16px' }}>

        {/* Price + Saving */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 16, marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 2px 8px rgba(42,21,24,0.07)' }}>
          <div>
            <div style={{ fontSize: 12, color: '#6B5651', marginBottom: 2 }}>מחיר קבוצה</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontWeight: 900, fontSize: 28, color: '#6B1A2A' }}>₪{product.priceGroup}</span>
              <span style={{ fontSize: 14, color: '#6B5651', textDecoration: 'line-through' }}>₪{product.priceRetail}</span>
            </div>
            <div style={{ fontSize: 11, color: '#6B5651' }}>לק"ג · כולל מע"מ</div>
          </div>
          <div style={{ background: '#FAF6F0', borderRadius: 12, padding: '10px 16px', textAlign: 'center', border: '1px solid #EDE5DC' }}>
            <div style={{ fontWeight: 900, fontSize: 22, color: '#6B1A2A' }}>-{saving}%</div>
            <div style={{ fontSize: 11, color: '#6B5651' }}>חיסכון</div>
          </div>
        </div>

        {/* Live Progress Bar */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 16, marginTop: 12, boxShadow: '0 2px 8px rgba(42,21,24,0.07)' }}>
          <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontWeight: 800, fontSize: 14, color: '#2A1518' }}>מצב מילוי הקבוצה</div>
            <CountdownTimer endsAt={group.endsAt} />
          </div>

          {/* Animated progress */}
          <div style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#6B1A2A', animation: 'pulse 1.5s infinite' }} />
                <span style={{ background: '#6B1A2A', color: '#fff', fontSize: 9, fontWeight: 800, padding: '2px 7px', borderRadius: 6, letterSpacing: 1 }}>LIVE</span>
                <span style={{ color: '#6B5651', fontSize: 12 }}>{filledKg.toFixed(1)} / {group.totalKg} ק"ג</span>
              </div>
              <span style={{ color: '#6B1A2A', fontWeight: 900, fontSize: 18 }}>{pct}%</span>
            </div>
            <div style={{ background: '#EAD9C0', borderRadius: 999, height: 14, overflow: 'hidden' }}>
              <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, #6B1A2A, #9B2A3E)', borderRadius: 999, transition: 'width 1.5s ease', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg, transparent, transparent 8px, rgba(255,255,255,0.15) 8px, rgba(255,255,255,0.15) 16px)', animation: 'stripes 1s linear infinite' }} />
              </div>
            </div>
          </div>

          {/* Participants */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex' }}>
              {group.avatars.map((a, i) => (
                <div key={i} style={{ width: 30, height: 30, borderRadius: '50%', background: ['#6B1A2A','#D4A849','#4A1220','#8B3A1A','#2D6A3E'][i % 5], display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 800, border: '2px solid #fff', marginRight: i > 0 ? -8 : 0, zIndex: 10 - i }}>
                  {a}
                </div>
              ))}
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#EAD9C0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6B5651', fontSize: 9, fontWeight: 700, border: '2px solid #fff', marginRight: -8 }}>+{group.participants}</div>
            </div>
            <div style={{ fontSize: 12, color: '#6B5651' }}>
              <span style={{ fontWeight: 700, color: '#2A1518' }}>{group.participants}</span> משתתפים
            </div>
          </div>
        </div>

        {/* Pickup info */}
        <div style={{ background: '#fff', borderRadius: 14, padding: '12px 16px', marginTop: 12, display: 'flex', gap: 16, boxShadow: '0 2px 8px rgba(42,21,24,0.06)' }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="map" size={18} color="#6B1A2A" />
            <div>
              <div style={{ fontSize: 11, color: '#6B5651' }}>נקודת איסוף</div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{group.location}</div>
            </div>
          </div>
          <div style={{ width: 1, background: '#EDE5DC' }} />
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="clock" size={18} color="#6B1A2A" />
            <div>
              <div style={{ fontSize: 11, color: '#6B5651' }}>מועד איסוף</div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{group.pickup}</div>
            </div>
          </div>
        </div>

        {/* Importer */}
        <div style={{ marginTop: 12 }}>
          <ImporterBadge importerId={group.importer} />
        </div>

        {/* Quantity selector */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 16, marginTop: 12, boxShadow: '0 2px 8px rgba(42,21,24,0.07)' }}>
          <label htmlFor="qty-input" style={{ fontWeight: 700, fontSize: 14, color: '#2A1518', marginBottom: 12, display: 'block' }}>כמות (ק"ג)</label>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 0, background: '#FAF6F0', borderRadius: 12, border: '1px solid #EDE5DC', overflow: 'hidden' }} role="group" aria-label="בחירת כמות">
              <button
                onClick={() => setQty(q => Math.max(1, q - 1))}
                aria-label="הקטן כמות"
                style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                <Icon name="minus" size={18} color="#6B1A2A" />
              </button>
              <div id="qty-input" style={{ width: 48, textAlign: 'center', fontWeight: 800, fontSize: 18, color: '#2A1518' }} role="status" aria-live="polite">{qty}</div>
              <button
                onClick={() => setQty(q => Math.min(20, q + 1))}
                aria-label="הגדל כמות"
                style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer' }}
              >
                <Icon name="plus" size={18} color="#6B1A2A" />
              </button>
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 11, color: '#6B5651' }}>סה"כ לתשלום</div>
              <div style={{ fontWeight: 900, fontSize: 24, color: '#6B1A2A' }}>₪{totalPrice}</div>
              <div style={{ fontSize: 11, color: '#2D6A3E', fontWeight: 600 }}>חיסכון של ₪{((product.priceRetail - product.priceGroup) * qty).toFixed(0)}</div>
            </div>
          </div>
        </div>

        {/* Trust note */}
        <div style={{ background: '#FAF6F0', borderRadius: 12, padding: '10px 14px', marginTop: 12, display: 'flex', alignItems: 'center', gap: 10, border: '1px solid #EDE5DC' }}>
          <Icon name="lock" size={16} color="#6B1A2A" />
          <span style={{ fontSize: 12, color: '#6B5651' }}>החיוב מבוצע <strong>רק לאחר סגירת הקבוצה</strong>. ביטול חינם עד 24 שעות לפני האיסוף.</span>
        </div>
      </div>

      {/* Success Toast */}
      {showSuccess && (
        <div style={{ position: 'fixed', top: 80, left: '50%', transform: 'translateX(-50%)', background: '#2D6A3E', color: '#fff', borderRadius: 12, padding: '12px 24px', fontWeight: 700, fontSize: 14, zIndex: 200, display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 20px rgba(0,0,0,0.2)', whiteSpace: 'nowrap' }}>
          <Icon name="check" size={18} color="#fff" />
          הצטרפת לקבוצה!
        </div>
      )}

      {/* CTA */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#fff', borderTop: '1px solid #EDE5DC', padding: '12px 16px', paddingBottom: 'max(12px, env(safe-area-inset-bottom))', zIndex: 99 }}>
        <BtnPrimary onClick={handleJoin} fullWidth size="lg" style={{ fontSize: 17 }}>
          {inCart ? '← עבור לעגלה' : `הצטרף לקבוצה · ₪${totalPrice}`}
        </BtnPrimary>
      </div>
    </div>
  );
};

Object.assign(window, { GroupViewScreen });
