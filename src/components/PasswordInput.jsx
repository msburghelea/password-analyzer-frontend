const inputBase = {
  width: '100%',
  boxSizing: 'border-box',
  background: 'var(--bg)',
  border: '1px solid var(--border)',
  borderRadius: '10px',
  color: 'var(--text-h)',
  fontFamily: 'inherit',
  fontSize: '0.9rem',
  outline: 'none',
  transition: 'border-color 0.15s, box-shadow 0.15s',
};

function focusOn(e) {
  e.target.style.borderColor = 'var(--accent)';
  e.target.style.boxShadow = '0 0 0 3px var(--accent-bg)';
}
function focusOff(e) {
  e.target.style.borderColor = 'var(--border)';
  e.target.style.boxShadow = 'none';
}

function EyeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ width: '18px', height: '18px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ width: '18px', height: '18px' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  );
}

export default function PasswordInput({ password, setPassword, onAnalyze, onGenerate, showPassword, setShowPassword, hibpCheck, setHibpCheck, length, setLength }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

      {/* Password input + eye toggle */}
      <div style={{ position: 'relative' }}>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter your password"
          style={{ ...inputBase, padding: '11px 44px 11px 14px' }}
          onFocus={focusOn}
          onBlur={focusOff}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          style={{
            position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
            background: 'none', border: 'none', padding: '2px', cursor: 'pointer',
            color: 'var(--text)', display: 'flex', alignItems: 'center',
            transition: 'color 0.15s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-h)'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text)'}
        >
          {showPassword ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>

      {/* Options: HIBP + length */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text)', userSelect: 'none' }}>
          <input
            type="checkbox"
            checked={hibpCheck}
            onChange={(e) => setHibpCheck(e.target.checked)}
            style={{ width: '15px', height: '15px', accentColor: 'var(--accent)', cursor: 'pointer' }}
          />
          Check breach databases (HIBP)
        </label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text)' }}>Length</span>
          <input
            type="number"
            value={length}
            min="4"
            max="128"
            onChange={(e) => setLength(e.target.value)}
            style={{ ...inputBase, width: '62px', padding: '7px 8px', textAlign: 'center' }}
            onFocus={focusOn}
            onBlur={focusOff}
          />
        </div>
      </div>

      {/* Buttons */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '2px' }}>
        <button
          onClick={onAnalyze}
          style={{
            flex: 1, background: 'var(--accent)', color: '#fff', border: 'none',
            borderRadius: '10px', padding: '11px 18px', fontSize: '0.875rem',
            fontWeight: '600', cursor: 'pointer', fontFamily: 'inherit',
            transition: 'opacity 0.15s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '0.85'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
        >
          Analyze Password
        </button>
        <button
          onClick={onGenerate}
          style={{
            flex: 1, background: 'transparent', color: 'var(--accent)',
            border: '1.5px solid var(--accent-border)', borderRadius: '10px',
            padding: '11px 18px', fontSize: '0.875rem', fontWeight: '600',
            cursor: 'pointer', fontFamily: 'inherit', transition: 'background 0.15s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'var(--accent-bg)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
        >
          Generate New
        </button>
      </div>
    </div>
  );
}
