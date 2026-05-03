// MeatHub - Screen: Login / Register
const LoginScreen = ({ onNavigate, onLogin }) => {
  const [mode, setMode] = React.useState('login'); // login | register
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [name, setName] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const validateEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
  const validatePassword = (p) => p.length >= 6;
  const validateName = (n) => n.trim().length >= 2;

  const handleSubmit = () => {
    if (mode === 'register' && !validateName(name)) {
      setError('שם חייב להכיל לפחות 2 תווים');
      return;
    }
    if (!validateEmail(email)) {
      setError('נא להזין כתובת אימייל תקינה');
      return;
    }
    if (!validatePassword(password)) {
      setError('סיסמה חייבת להכיל לפחות 6 תווים');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin && onLogin({ name: name || email.split('@')[0], email });
      onNavigate('home');
    }, 1500);
  };

  const inputStyle = {
    width: '100%', height: 48, borderRadius: 12, border: '1px solid #EDE5DC',
    background: '#fff', padding: '0 16px', fontSize: 14, fontFamily: 'var(--font)',
    color: '#2A1518', outline: 'none', marginBottom: 12, display: 'block',
    boxShadow: '0 1px 4px rgba(42,21,24,0.05)',
  };

  return (
    <div style={{ background: '#FAF6F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(160deg, #6B1A2A 0%, #4A1220 100%)', padding: '48px 24px 36px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(45deg, transparent, transparent 30px, rgba(255,255,255,0.02) 30px, rgba(255,255,255,0.02) 60px)' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'inline-block', background: 'rgba(212,168,73,0.15)', borderRadius: 12, padding: '6px 16px', marginBottom: 12 }}>
            <span style={{ color: '#D4A849', fontWeight: 800, fontSize: 12, letterSpacing: 2 }}>MEATHUB</span>
          </div>
          <div style={{ color: '#fff', fontWeight: 900, fontSize: 26, marginBottom: 8 }}>
            {mode === 'login' ? 'ברוך השב!' : 'הצטרף למשפחה'}
          </div>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
            {mode === 'login' ? 'התחבר כדי להצטרף לקבוצות' : 'בשר פרימיום ישר מהיבואן'}
          </div>
        </div>
      </div>

      <div style={{ flex: 1, padding: '28px 24px', maxWidth: 420, width: '100%', margin: '0 auto', alignSelf: 'stretch', display: 'flex', flexDirection: 'column' }}>
        {/* Google Sign-in */}
        <button
          onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); onLogin && onLogin({ name: 'משתמש Google', email: 'user@gmail.com' }); onNavigate('home'); }, 1200); }}
          style={{ width: '100%', height: 52, borderRadius: 14, border: '1px solid #EDE5DC', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, cursor: 'pointer', fontFamily: 'var(--font)', fontWeight: 700, fontSize: 15, color: '#2A1518', marginBottom: 20, boxShadow: '0 2px 8px rgba(42,21,24,0.06)' }}
        >
          <Icon name="google" size={20} />
          {mode === 'login' ? 'התחבר עם Google' : 'הירשם עם Google'}
        </button>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
          <div style={{ flex: 1, height: 1, background: '#EDE5DC' }} />
          <span style={{ color: '#6B5651', fontSize: 12, fontWeight: 600 }}>או עם אימייל</span>
          <div style={{ flex: 1, height: 1, background: '#EDE5DC' }} />
        </div>

        {/* Form */}
        {mode === 'register' && (
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="שם מלא"
            aria-label="שם מלא"
            required
            style={inputStyle}
          />
        )}
        <input
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="כתובת אימייל"
          type="email"
          aria-label="כתובת אימייל"
          required
          style={{ ...inputStyle, direction: 'ltr', textAlign: 'left' }}
        />
        <input
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="סיסמה"
          type="password"
          aria-label="סיסמה"
          required
          style={{ ...inputStyle, direction: 'ltr', textAlign: 'left' }}
        />

        {error && (
          <div style={{ color: '#C0392B', fontSize: 12, marginBottom: 12, padding: '8px 12px', background: '#FFF5F5', borderRadius: 8, border: '1px solid #FAD4D4' }}>{error}</div>
        )}

        <BtnPrimary fullWidth size="lg" onClick={handleSubmit} disabled={loading} style={{ marginBottom: 16 }}>
          {loading ? 'טוען...' : mode === 'login' ? 'התחבר' : 'צור חשבון'}
        </BtnPrimary>

        <div style={{ textAlign: 'center', fontSize: 13, color: '#6B5651' }}>
          {mode === 'login' ? 'אין לך חשבון?' : 'כבר יש לך חשבון?'}
          {' '}
          <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }} style={{ background: 'none', border: 'none', color: '#6B1A2A', fontWeight: 700, cursor: 'pointer', fontFamily: 'var(--font)', fontSize: 13 }}>
            {mode === 'login' ? 'הירשם' : 'התחבר'}
          </button>
        </div>

        <div style={{ flex: 1 }} />
        <div style={{ textAlign: 'center', fontSize: 11, color: '#6B5651', marginTop: 24 }}>
          בהמשך אתה מסכים ל<span style={{ color: '#6B1A2A', fontWeight: 600 }}>תנאי השירות</span> ו<span style={{ color: '#6B1A2A', fontWeight: 600 }}>מדיניות הפרטיות</span>
        </div>
      </div>
    </div>
  );
};

Object.assign(window, { LoginScreen });
