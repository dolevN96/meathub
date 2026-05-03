// MeatHub - Screen: Landing / Home
const { useState, useEffect } = React;

const HomeScreen = ({ onNavigate, cart }) => {
  const heroGroup = GROUPS[0];
  const heroProduct = getProduct(heroGroup.productId);
  const topGroups = GROUPS.slice(0, 3);

  return (
    <div style={{ background: '#FAF6F0', minHeight: '100vh', paddingBottom: 80 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 16px 12px', background: '#fff', borderBottom: '1px solid #EDE5DC' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 11, color: '#6B5651', fontWeight: 600 }}>MEATHUB</span>
          <span style={{ fontWeight: 900, fontSize: 22, color: '#2A1518', lineHeight: 1.1 }}>בשר פרימיום<br/>ישר מהיבואן</span>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button onClick={() => onNavigate('cart')} style={{ position: 'relative', background: '#FAF6F0', border: '1px solid #EDE5DC', borderRadius: 12, width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <Icon name="cart" size={20} color="#2A1518" />
            {cart.length > 0 && <div style={{ position: 'absolute', top: -4, right: -4, background: '#6B1A2A', color: '#fff', fontSize: 9, fontWeight: 800, borderRadius: '50%', width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cart.length}</div>}
          </button>
          <button onClick={() => onNavigate('profile')} style={{ background: 'linear-gradient(135deg, #6B1A2A, #4A1220)', border: 'none', borderRadius: 12, width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <Icon name="user" size={20} color="#fff" />
          </button>
        </div>
      </div>

      {/* Search */}
      <SearchBar placeholder="חיפוש נתח, יבואן או קבוצה..." onChange={() => {}} value="" />

      {/* Hero Active Group */}
      <div style={{ margin: '4px 16px 0', background: 'linear-gradient(135deg, #6B1A2A 0%, #4A1220 100%)', borderRadius: 18, padding: 20, cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
        onClick={() => onNavigate('group', { groupId: heroGroup.id })}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'repeating-linear-gradient(45deg, transparent, transparent 30px, rgba(255,255,255,0.02) 30px, rgba(255,255,255,0.02) 60px)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(212,168,73,0.2)', borderRadius: 999, padding: '4px 10px' }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#D4A849', animation: 'pulse 1.5s infinite' }} />
              <span style={{ color: '#D4A849', fontSize: 10, fontWeight: 800, letterSpacing: 1 }}>קבוצה פעילה</span>
            </div>
          </div>
          <CountdownTimer endsAt={heroGroup.endsAt} />
        </div>
        <div style={{ color: '#fff', fontWeight: 900, fontSize: 20, marginBottom: 4, lineHeight: 1.3 }}>{heroGroup.title}</div>
        <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 16 }}>
          <Icon name="map" size={12} color="rgba(255,255,255,0.6)" style={{ display: 'inline', verticalAlign: 'middle', marginLeft: 4 }} />
          {heroGroup.location} • {heroGroup.pickup}
        </div>
        <LiveProgressBar filled={heroGroup.filledKg} total={heroGroup.totalKg} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}>
          <div style={{ display: 'flex', gap: -4 }}>
            {heroGroup.avatars.map((a, i) => (
              <div key={i} style={{ width: 28, height: 28, borderRadius: '50%', background: i % 2 === 0 ? '#9B2A3E' : '#D4A849', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11, fontWeight: 800, border: '2px solid #6B1A2A', marginRight: i > 0 ? -8 : 0, zIndex: heroGroup.avatars.length - i }}>
                {a}
              </div>
            ))}
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 9, fontWeight: 700, border: '2px solid #6B1A2A', marginRight: -8 }}>
              +{heroGroup.participants - heroGroup.avatars.length}
            </div>
          </div>
          <div style={{ background: '#D4A849', color: '#2A1518', fontWeight: 800, fontSize: 13, padding: '8px 18px', borderRadius: 12 }}>הצטרף →</div>
        </div>
      </div>

      {/* Category Chips */}
      <div style={{ padding: '16px 0 0' }}>
        <div style={{ paddingRight: 16, fontWeight: 800, fontSize: 15, color: '#2A1518', marginBottom: 10 }}>קטלוג נתחים</div>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingRight: 16, paddingLeft: 16, paddingBottom: 4, scrollbarWidth: 'none' }}>
          {CATEGORIES.slice(0, 6).map(cat => (
            <Tag key={cat} active={cat === 'הכל'} onClick={() => onNavigate('catalog', { category: cat })}>{cat}</Tag>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div style={{ padding: '12px 16px 0' }}>
        <ResponsiveGrid mobileColumns={1} tabletColumns={2} desktopColumns={3} gap={12}>
          {PRODUCTS.slice(0, 4).map(p => (
            <ProductCard key={p.id} product={p} onPress={() => onNavigate('group', { productId: p.id, groupId: getGroupsByProduct(p.id)[0]?.id || GROUPS[0].id })} />
          ))}
        </ResponsiveGrid>
      </div>

      {/* More Groups */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontWeight: 800, fontSize: 15, color: '#2A1518' }}>קבוצות פעילות</div>
          <button onClick={() => onNavigate('groups')} style={{ background: 'none', border: 'none', color: '#6B1A2A', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: 'var(--font)' }}>הצג הכל</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {GROUPS.slice(1, 3).map(g => {
            const p = getProduct(g.productId);
            const pct = Math.round((g.filledKg / g.totalKg) * 100);
            return (
              <div key={g.id} onClick={() => onNavigate('group', { groupId: g.id })}
                style={{ background: '#fff', borderRadius: 14, padding: 14, boxShadow: '0 2px 8px rgba(42,21,24,0.07)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 52, height: 52, borderRadius: 12, background: `linear-gradient(135deg, ${p.color1}, ${p.color2})`, flexShrink: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-start', padding: 4 }}>
                  <GradeBadge grade={p.grade} size="sm" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: '#2A1518', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{g.title}</div>
                  <div style={{ fontSize: 11, color: '#6B5651', marginBottom: 6 }}>{g.location} • {g.pickup}</div>
                  <LiveProgressBar filled={g.filledKg} total={g.totalKg} showLabel={false} compact />
                </div>
                <div style={{ textAlign: 'center', flexShrink: 0 }}>
                  <div style={{ fontWeight: 900, fontSize: 16, color: '#6B1A2A' }}>₪{p.priceGroup}</div>
                  <div style={{ fontSize: 10, color: '#6B5651' }}>לק"ג</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { HomeScreen });
