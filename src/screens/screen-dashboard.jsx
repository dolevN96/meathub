// MeatHub - Screen: User Dashboard
const DashboardScreen = ({ onNavigate, user }) => {
  const [activeTab, setActiveTab] = React.useState('active');

  const activeOrders = [
    { id: 'o1', groupId: 'g1', productId: 'p1', qty: 2, status: 'active', paidAt: null },
    { id: 'o2', groupId: 'g2', productId: 'p2', qty: 1, status: 'active', paidAt: null },
  ];
  const pastOrders = [
    { id: 'o3', productId: 'p3', qty: 3, status: 'collected', date: '28.4.25', total: 267 },
    { id: 'o4', productId: 'p4', qty: 1.5, status: 'collected', date: '12.4.25', total: 208 },
    { id: 'o5', productId: 'p5', qty: 1, status: 'collected', date: '3.4.25', total: 280 },
  ];

  const totalSaved = 820;
  const totalOrders = activeOrders.length + pastOrders.length;
  const totalKg = 8.5;

  const displayName = user?.name || 'משתמש';

  return (
    <div style={{ background: '#FAF6F0', minHeight: '100vh', paddingBottom: 80 }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(160deg, #2A1518 0%, #4A1220 100%)', padding: '40px 20px 24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(255,255,255,0.015) 40px, rgba(255,255,255,0.015) 80px)' }} />
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
          <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg, #6B1A2A, #D4A849)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 20, border: '2px solid rgba(255,255,255,0.2)' }}>
            {displayName.charAt(0)}
          </div>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12 }}>שלום,</div>
            <div style={{ color: '#fff', fontWeight: 800, fontSize: 20 }}>{displayName}</div>
          </div>
          <button onClick={() => onNavigate('settings')} style={{ marginRight: 'auto', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: 10, width: 38, height: 38, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <Icon name="user" size={18} color="#fff" />
          </button>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {[
            { label: 'הזמנות', value: totalOrders },
            { label: 'ק"ג שנרכשו', value: `${totalKg}` },
            { label: 'חסכת', value: `₪${totalSaved}` },
          ].map(s => (
            <div key={s.label} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 12, padding: '10px 0', textAlign: 'center', backdropFilter: 'blur(4px)' }}>
              <div style={{ color: '#D4A849', fontWeight: 900, fontSize: 20 }}>{s.value}</div>
              <div style={{ color: 'rgba(255,255,255,0.65)', fontSize: 10, marginTop: 2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 16px 0' }}>
        {/* Tabs */}
        <div style={{ display: 'flex', background: '#fff', borderRadius: 12, padding: 4, marginBottom: 16, boxShadow: '0 2px 8px rgba(42,21,24,0.06)' }} role="tablist">
          {[{ key: 'active', label: 'פעילות' }, { key: 'history', label: 'היסטוריה' }, { key: 'qr', label: 'QR איסוף' }].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              role="tab"
              aria-selected={activeTab === tab.key}
              aria-controls={`${tab.key}-content`}
              style={{ flex: 1, height: 38, borderRadius: 9, border: 'none', background: activeTab === tab.key ? '#6B1A2A' : 'none', color: activeTab === tab.key ? '#fff' : '#6B5651', fontWeight: activeTab === tab.key ? 700 : 500, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font)', transition: 'all 0.2s', boxShadow: activeTab === tab.key ? '0 2px 8px rgba(107,26,42,0.25)' : 'none' }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Active orders */}
        {activeTab === 'active' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {activeOrders.length === 0 && (
              <div style={{ textAlign: 'center', padding: '40px 0', color: '#6B5651' }}>
                <div style={{ fontWeight: 700, marginBottom: 8 }}>אין הזמנות פעילות</div>
                <BtnPrimary onClick={() => onNavigate('catalog')} size="sm">גלה קבוצות</BtnPrimary>
              </div>
            )}
            {activeOrders.map(order => {
              const p = getProduct(order.productId);
              const g = getGroup(order.groupId);
              if (!p || !g) return null;
              const pct = Math.round((g.filledKg / g.totalKg) * 100);
              return (
                <div key={order.id} onClick={() => onNavigate('group', { groupId: g.id })}
                  style={{ background: '#fff', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 10px rgba(42,21,24,0.08)', cursor: 'pointer' }}>
                  <div style={{ height: 4, background: 'linear-gradient(90deg, #6B1A2A, #9B2A3E)' }} />
                  <div style={{ padding: 16 }}>
                    <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                      <div style={{ width: 48, height: 48, borderRadius: 10, background: `linear-gradient(135deg, ${p.color1}, ${p.color2})`, flexShrink: 0, display: 'flex', alignItems: 'flex-end', padding: 4 }}>
                        <GradeBadge grade={p.grade} size="sm" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: '#6B5651', display: 'flex', alignItems: 'center', gap: 6 }}>
                          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#6B1A2A', animation: 'pulse 1.5s infinite' }} />
                          מחכה לסגירת קבוצה
                        </div>
                      </div>
                      <CountdownTimer endsAt={g.endsAt} style={{ transform: 'scale(0.85)', transformOrigin: 'left center' }} />
                    </div>
                    <LiveProgressBar filled={g.filledKg} total={g.totalKg} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
                      <span style={{ fontSize: 12, color: '#6B5651' }}>{order.qty} ק"ג · {g.location}</span>
                      <span style={{ fontWeight: 800, fontSize: 14, color: '#6B1A2A' }}>₪{(p.priceGroup * order.qty).toFixed(0)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* History */}
        {activeTab === 'history' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {pastOrders.map(order => {
              const p = getProduct(order.productId);
              if (!p) return null;
              return (
                <div key={order.id} style={{ background: '#fff', borderRadius: 14, padding: 14, boxShadow: '0 2px 8px rgba(42,21,24,0.06)', display: 'flex', gap: 12 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 10, background: `linear-gradient(135deg, ${p.color1}, ${p.color2})`, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: '#6B5651', marginTop: 2 }}>{order.qty} ק"ג · {order.date}</div>
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 800, fontSize: 14, color: '#2A1518' }}>₪{order.total}</div>
                    <div style={{ background: '#F0FFF4', color: '#2D6A3E', fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 6, marginTop: 4 }}>נאסף</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* QR */}
        {activeTab === 'qr' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {activeOrders.map(order => {
              const p = getProduct(order.productId);
              const g = getGroup(order.groupId);
              if (!p || !g) return null;
              return (
                <div key={order.id} style={{ background: '#EAD9C0', borderRadius: 16, padding: 20, textAlign: 'center', border: '2px dashed #6B1A2A' }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: '#6B5651', marginBottom: 16 }}>{g.location} · {g.pickup}</div>
                  <div style={{ background: '#fff', borderRadius: 12, padding: 16, display: 'inline-block', marginBottom: 12 }}>
                    <Icon name="qr" size={80} color="#2A1518" />
                  </div>
                  <div style={{ fontSize: 11, color: '#6B5651', fontWeight: 600 }}>הצג QR זה בנקודת האיסוף</div>
                  <div style={{ fontSize: 12, fontWeight: 800, color: '#6B1A2A', marginTop: 6, letterSpacing: 2 }}>#{order.id.toUpperCase()}-MH</div>
                  <div style={{ background: '#FAF6F0', borderRadius: 8, padding: '8px 12px', marginTop: 12, display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}>
                    <Icon name="clock" size={13} color="#6B1A2A" />
                    <span style={{ fontSize: 11, color: '#6B5651' }}>יופיע לאיסוף לאחר סגירת הקבוצה</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

Object.assign(window, { DashboardScreen });
