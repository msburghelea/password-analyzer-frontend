function getStrength(result) {
  const score = [
    result.complexity.has_uppercase,
    result.complexity.has_lowercase,
    result.complexity.has_digits,
    result.complexity.has_special_chars,
  ].filter(Boolean).length;
  if (result.bits_entropy >= 80 && score === 4) return { label: 'Very Strong', pct: 100, color: 'var(--accent)' };
  if (result.bits_entropy >= 60 && score >= 3)  return { label: 'Strong',      pct: 80,  color: '#22c55e' };
  if (result.bits_entropy >= 40 && score >= 2)  return { label: 'Fair',        pct: 55,  color: '#eab308' };
  if (result.bits_entropy >= 28)                return { label: 'Weak',        pct: 30,  color: '#f97316' };
  return                                               { label: 'Very Weak',   pct: 12,  color: '#ef4444' };
}

function CheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ width: '15px', height: '15px', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="#22c55e" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ width: '15px', height: '15px', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="#ef4444" strokeWidth="2.5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function ComplexityItem({ active, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '0.85rem', color: active ? 'var(--text-h)' : 'var(--text)' }}>
      {active ? <CheckIcon /> : <XIcon />}
      {label}
    </div>
  );
}

function StatusBanner({ borderColor, children }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '10px',
      borderRadius: '10px', padding: '11px 14px',
      fontSize: '0.85rem', fontWeight: '500',
      background: 'var(--bg)',
      border: '1px solid var(--border)',
      borderLeft: `3px solid ${borderColor}`,
      color: 'var(--text)',
    }}>
      {children}
    </div>
  );
}

function ShieldIcon({ color }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ width: '15px', height: '15px', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}

function WarnIcon({ color }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ width: '15px', height: '15px', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  );
}

function InfoIcon({ color }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ width: '15px', height: '15px', flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export default function StrengthMeter({ result }) {
  const strength = getStrength(result);
  const { complexity } = result;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <h2 style={{ fontSize: '1rem', fontWeight: '600', margin: 0, color: 'var(--text-h)', letterSpacing: 'normal' }}>
        Strength Analysis
      </h2>

      {/* Strength bar */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text)' }}>Overall strength</span>
          <span style={{ fontSize: '0.8rem', fontWeight: '600', color: strength.color }}>{strength.label}</span>
        </div>
        <div style={{ height: '6px', borderRadius: '999px', background: 'var(--border)', overflow: 'hidden' }}>
          <div style={{
            height: '100%', borderRadius: '999px',
            background: strength.color,
            width: `${strength.pct}%`,
            transition: 'width 0.5s ease',
          }} />
        </div>
      </div>

      {/* Complexity grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <ComplexityItem active={complexity.has_uppercase}     label="Uppercase letters" />
        <ComplexityItem active={complexity.has_lowercase}     label="Lowercase letters" />
        <ComplexityItem active={complexity.has_digits}        label="Numbers" />
        <ComplexityItem active={complexity.has_special_chars} label="Special characters" />
      </div>

      {/* Stats */}
      <div style={{ display: 'flex', gap: '10px' }}>
        {[
          { label: 'Length',  value: result.length },
          { label: 'Entropy', value: `${Math.round(result.bits_entropy)} bits` },
        ].map(({ label, value }) => (
          <div key={label} style={{
            flex: 1, textAlign: 'center',
            background: 'var(--bg)', border: '1px solid var(--border)',
            borderRadius: '10px', padding: '10px 12px',
          }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '3px' }}>{label}</div>
            <div style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--text-h)' }}>{value}</div>
          </div>
        ))}
      </div>

      {/* Common password */}
      {result.is_common === 'Not checked' ? (
        <StatusBanner borderColor="var(--border)">
          <InfoIcon color="var(--text)" />
          Common password check not performed
        </StatusBanner>
      ) : result.is_common ? (
        <StatusBanner borderColor="#ef4444">
          <WarnIcon color="#ef4444" />
          This is a commonly used password
        </StatusBanner>
      ) : (
        <StatusBanner borderColor="#22c55e">
          <ShieldIcon color="#22c55e" />
          Not a common password
        </StatusBanner>
      )}

      {/* HIBP */}
      {result.hibp == null ? (
        <StatusBanner borderColor="var(--border)">
          <InfoIcon color="var(--text)" />
          Breach database check not performed
        </StatusBanner>
      ) : result.hibp === 0 ? (
        <StatusBanner borderColor="#22c55e">
          <ShieldIcon color="#22c55e" />
          Not found in any known breach database
        </StatusBanner>
      ) : (
        <StatusBanner borderColor="#ef4444">
          <WarnIcon color="#ef4444" />
          Found {result.hibp.toLocaleString()} times in breach databases
        </StatusBanner>
      )}
    </div>
  );
}
