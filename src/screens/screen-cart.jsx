// MeatHub - Screen: Cart + Checkout (multi-step)
const CartScreen = ({ onNavigate, cart, onRemoveFromCart }) => {
  const isEmpty = cart.length === 0;

  const total = cart.reduce((sum, item) => {
    const p = getProduct(item.productId);
    return sum + (p ? p.priceGroup * item.qty : 0);
  }, 0);

  return (
    <div style={{ background: '#FAF6F0', minHeight: '100vh', paddingBottom: 100 }}>
      <TopHeader title="העגלה שלי" onBack={() => onNavigate('home')} />

      {isEmpty ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 32px', textAlign: 'center' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#EAD9C0', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
            <Icon name="cart" size={36} color="#6B5651" />
          </div>
          <div style={{ fontWeight: 800, fontSize: 18, color: '#2A1518', marginBottom: 8 }}>העגלה ריקה</div>
          <div style={{ fontSize: 14, color: '#6B5651', marginBottom: 24 }}>הצטרף לקבוצת רכישה כדי להתחיל</div>
          <BtnPrimary onClick={() => onNavigate('catalog')}>גלה קבוצות פעילות</BtnPrimary>
        </div>
      ) : (
        <>
          <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {cart.map(item => {
              const p = getProduct(item.productId);
              const g = getGroup(item.groupId);
              if (!p || !g) return null;
              return (
                <div key={item.groupId} style={{ background: '#fff', borderRadius: 16, padding: 16, boxShadow: '0 2px 8px rgba(42,21,24,0.07)', display: 'flex', gap: 12 }}>
                  <div style={{ width: 60, height: 60, borderRadius: 12, background: `linear-gradient(135deg, ${p.color1}, ${p.color2})`, flexShrink: 0, display: 'flex', alignItems: 'flex-end', padding: 4 }}>
                    <GradeBadge grade={p.grade} size="sm" />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: '#2A1518', marginBottom: 2 }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: '#6B5651', marginBottom: 6 }}>
                      <Icon name="map" size={11} color="#6B5651" style={{ display: 'inline', verticalAlign: 'middle', marginLeft: 4 }} />
                      {g.location} · {g.pickup}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <span style={{ fontWeight: 900, fontSize: 16, color: '#6B1A2A' }}>₪{(p.priceGroup * item.qty).toFixed(0)}</span>
                        <span style={{ fontSize: 11, color: '#6B5651', marginRight: 6 }}>{item.qty} ק"ג × ₪{p.priceGroup}</span>
                      </div>
                      <button onClick={() => onRemoveFromCart(item.groupId)} style={{ background: 'none', border: '1px solid #EDE5DC', borderRadius: 8, padding: '4px 10px', color: '#C0392B', fontSize: 11, fontWeight: 600, cursor: 'pointer', fontFamily: 'var(--font)' }}>הסר</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div style={{ margin: '0 16px', background: '#fff', borderRadius: 16, padding: 16, boxShadow: '0 2px 8px rgba(42,21,24,0.07)' }}>
            <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 12 }}>סיכום הזמנה</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ color: '#6B5651', fontSize: 13 }}>סכום ביניים</span>
              <span style={{ fontWeight: 600, fontSize: 13 }}>₪{total.toFixed(0)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ color: '#6B5651', fontSize: 13 }}>עמלת תפעול (6%)</span>
              <span style={{ fontWeight: 600, fontSize: 13 }}>₪{(total * 0.06).toFixed(0)}</span>
            </div>
            <div style={{ height: 1, background: '#EDE5DC', margin: '12px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 800, fontSize: 15 }}>סה"כ לתשלום</span>
              <span style={{ fontWeight: 900, fontSize: 18, color: '#6B1A2A' }}>₪{(total * 1.06).toFixed(0)}</span>
            </div>
            <div style={{ background: '#F0FFF4', borderRadius: 8, padding: '8px 12px', marginTop: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon name="lock" size={14} color="#2D6A3E" />
              <span style={{ fontSize: 11, color: '#2D6A3E', fontWeight: 600 }}>חיוב רק לאחר סגירת כל הקבוצות</span>
            </div>
          </div>

          <div style={{ padding: '16px 16px 0' }}>
            <BtnPrimary fullWidth size="lg" onClick={() => onNavigate('checkout')}>המשך לתשלום →</BtnPrimary>
          </div>
        </>
      )}
    </div>
  );
};

// ─── Checkout ────────────────────────────────────────────────────────────────
const CheckoutScreen = ({ onNavigate, cart, onClearCart }) => {
  const [step, setStep] = React.useState(0); // 0=order, 1=payment, 2=confirm
  const [payMethod, setPayMethod] = React.useState('visa');
  const [cardNum, setCardNum] = React.useState('');
  const [cardExp, setCardExp] = React.useState('');
  const [cardCvv, setCardCvv] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const total = cart.reduce((sum, item) => {
    const p = getProduct(item.productId);
    return sum + (p ? p.priceGroup * item.qty : 0);
  }, 0);
  const totalWithFee = total * 1.06;

  const steps = ['סיכום', 'תשלום', 'אישור'];

  const handlePay = () => {
    if (payMethod === 'visa' && (!cardNum || cardNum.replace(/\s/g, '').length < 12)) {
      setError('נא להזין מספר כרטיס תקין');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(2);
      onClearCart && onClearCart();
    }, 1800);
  };

  const StepIndicator = () => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, padding: '16px 0 8px' }}>
      {steps.map((s, i) => (
        <React.Fragment key={i}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: i < step ? '#2D6A3E' : i === step ? '#6B1A2A' : '#EAD9C0', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}>
              {i < step ? <Icon name="check" size={14} color="#fff" /> : <span style={{ color: i === step ? '#fff' : '#6B5651', fontSize: 12, fontWeight: 700 }}>{i + 1}</span>}
            </div>
            <span style={{ fontSize: 10, color: i === step ? '#6B1A2A' : '#6B5651', fontWeight: i === step ? 700 : 500 }}>{s}</span>
          </div>
          {i < steps.length - 1 && <div style={{ width: 48, height: 2, background: i < step ? '#2D6A3E' : '#EDE5DC', marginBottom: 14, transition: 'background 0.3s' }} />}
        </React.Fragment>
      ))}
    </div>
  );

  if (step === 2) return (
    <div style={{ background: '#FAF6F0', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32, textAlign: 'center' }}>
      <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#2D6A3E', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, boxShadow: '0 4px 20px rgba(45,106,62,0.3)' }}>
        <Icon name="check" size={40} color="#fff" />
      </div>
      <div style={{ fontWeight: 900, fontSize: 24, color: '#2A1518', marginBottom: 8 }}>ההזמנה אושרה!</div>
      <div style={{ fontSize: 14, color: '#6B5651', marginBottom: 24 }}>תקבל התראה כשהקבוצה תסגר</div>
      <div style={{ background: '#fff', borderRadius: 16, padding: 20, width: '100%', maxWidth: 320, boxShadow: '0 2px 12px rgba(42,21,24,0.08)', marginBottom: 24 }}>
        <div style={{ fontSize: 12, color: '#6B5651', marginBottom: 4 }}>מספר הזמנה</div>
        <div style={{ fontWeight: 800, fontSize: 18, color: '#2A1518', letterSpacing: 2 }}>#MH-{Math.floor(Math.random()*90000)+10000}</div>
        <div style={{ height: 1, background: '#EDE5DC', margin: '12px 0' }} />
        <div style={{ fontSize: 12, color: '#6B5651', marginBottom: 4 }}>סכום שיחויב</div>
        <div style={{ fontWeight: 900, fontSize: 22, color: '#6B1A2A' }}>₪{totalWithFee.toFixed(0)}</div>
        <div style={{ fontSize: 11, color: '#6B5651', marginTop: 4 }}>בכפוף לסגירת הקבוצה</div>
        <div style={{ height: 1, background: '#EDE5DC', margin: '12px 0' }} />
        {/* QR placeholder */}
        <div style={{ background: '#EAD9C0', borderRadius: 10, padding: 16, border: '2px dashed #6B1A2A', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
          <Icon name="qr" size={48} color="#2A1518" />
          <div style={{ fontSize: 11, color: '#6B5651', fontWeight: 600 }}>QR לאיסוף · יופיע עם סגירת הקבוצה</div>
        </div>
      </div>
      <BtnPrimary onClick={() => onNavigate('home')} fullWidth>חזור לדף הבית</BtnPrimary>
    </div>
  );

  return (
    <div style={{ background: '#FAF6F0', minHeight: '100vh', paddingBottom: 100 }}>
      <TopHeader title="תשלום" onBack={() => step > 0 ? setStep(s => s - 1) : onNavigate('cart')} />
      <StepIndicator />

      <div style={{ padding: '0 16px' }}>
        {step === 0 && (
          <>
            <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 12, color: '#2A1518' }}>סיכום הזמנה</div>
            {cart.map(item => {
              const p = getProduct(item.productId);
              const g = getGroup(item.groupId);
              if (!p || !g) return null;
              return (
                <div key={item.groupId} style={{ background: '#fff', borderRadius: 14, padding: 14, marginBottom: 10, boxShadow: '0 2px 8px rgba(42,21,24,0.06)', display: 'flex', gap: 12 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 10, background: `linear-gradient(135deg, ${p.color1}, ${p.color2})`, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>{p.name}</div>
                    <div style={{ fontSize: 11, color: '#6B5651' }}>{item.qty} ק"ג · {g.location}</div>
                  </div>
                  <div style={{ fontWeight: 800, fontSize: 14, color: '#6B1A2A' }}>₪{(p.priceGroup * item.qty).toFixed(0)}</div>
                </div>
              );
            })}
            <div style={{ background: '#fff', borderRadius: 14, padding: 16, boxShadow: '0 2px 8px rgba(42,21,24,0.06)', marginBottom: 12 }}>
              {[
                { label: 'סכום ביניים', val: `₪${total.toFixed(0)}` },
                { label: 'עמלת תפעול (6%)', val: `₪${(total * 0.06).toFixed(0)}` },
              ].map(({ label, val }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: '#6B5651', fontSize: 13 }}>{label}</span>
                  <span style={{ fontWeight: 600, fontSize: 13 }}>{val}</span>
                </div>
              ))}
              <div style={{ height: 1, background: '#EDE5DC', margin: '10px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 800 }}>סה"כ</span>
                <span style={{ fontWeight: 900, fontSize: 18, color: '#6B1A2A' }}>₪{totalWithFee.toFixed(0)}</span>
              </div>
            </div>
            <BtnPrimary fullWidth size="lg" onClick={() => setStep(1)}>המשך לתשלום →</BtnPrimary>
          </>
        )}

        {step === 1 && (
          <>
            <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 12, color: '#2A1518' }}>אמצעי תשלום</div>
            {/* Payment methods */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
              {[
                { key: 'visa', label: 'כרטיס אשראי / דביט', sub: 'Visa, Mastercard, Amex' },
                { key: 'bit', label: 'Bit', sub: 'ביט - תשלום מהיר' },
                { key: 'paybox', label: 'PayBox', sub: 'פייבוקס' },
              ].map(m => (
                <div key={m.key} onClick={() => setPayMethod(m.key)} style={{ background: '#fff', borderRadius: 14, padding: '14px 16px', border: `2px solid ${payMethod === m.key ? '#6B1A2A' : '#EDE5DC'}`, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, transition: 'border-color 0.2s' }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${payMethod === m.key ? '#6B1A2A' : '#EDE5DC'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {payMethod === m.key && <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#6B1A2A' }} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{m.label}</div>
                    <div style={{ fontSize: 11, color: '#6B5651' }}>{m.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {payMethod === 'visa' && (
              <div style={{ background: '#fff', borderRadius: 14, padding: 16, marginBottom: 16, boxShadow: '0 2px 8px rgba(42,21,24,0.06)' }}>
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: '#6B5651', display: 'block', marginBottom: 6 }}>מספר כרטיס</label>
                  <input
                    value={cardNum}
                    onChange={e => setCardNum(e.target.value.replace(/[^\d\s]/g, '').substring(0, 19))}
                    placeholder="0000 0000 0000 0000"
                    style={{ width: '100%', height: 44, borderRadius: 12, border: `1px solid ${error ? '#C0392B' : '#EDE5DC'}`, padding: '0 14px', fontSize: 15, fontFamily: 'monospace', outline: 'none', direction: 'ltr', textAlign: 'left' }}
                  />
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: '#6B5651', display: 'block', marginBottom: 6 }}>תוקף</label>
                    <input value={cardExp} onChange={e => setCardExp(e.target.value)} placeholder="MM/YY" style={{ width: '100%', height: 44, borderRadius: 12, border: '1px solid #EDE5DC', padding: '0 14px', fontSize: 15, fontFamily: 'monospace', outline: 'none', direction: 'ltr', textAlign: 'left' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: '#6B5651', display: 'block', marginBottom: 6 }}>CVV</label>
                    <input value={cardCvv} onChange={e => setCardCvv(e.target.value)} placeholder="000" style={{ width: '100%', height: 44, borderRadius: 12, border: '1px solid #EDE5DC', padding: '0 14px', fontSize: 15, fontFamily: 'monospace', outline: 'none', direction: 'ltr', textAlign: 'left' }} />
                  </div>
                </div>
                {error && <div style={{ color: '#C0392B', fontSize: 12, marginTop: 8 }}>{error}</div>}
              </div>
            )}

            <div style={{ background: '#FAF6F0', borderRadius: 12, padding: '10px 14px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8, border: '1px solid #EDE5DC' }}>
              <Icon name="lock" size={15} color="#6B1A2A" />
              <span style={{ fontSize: 12, color: '#6B5651' }}>תשלום מאובטח. חיוב רק לאחר סגירת הקבוצה.</span>
            </div>

            <BtnPrimary fullWidth size="lg" onClick={handlePay} disabled={loading}>
              {loading ? 'מעבד...' : `שלם ₪${totalWithFee.toFixed(0)}`}
            </BtnPrimary>
          </>
        )}
      </div>
    </div>
  );
};

Object.assign(window, { CartScreen, CheckoutScreen });
