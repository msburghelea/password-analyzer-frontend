import PasswordInput from './components/PasswordInput';
import StrengthMeter from './components/StrengthMeter';
import { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const card = {
  background: 'var(--code-bg)',
  borderRadius: '16px',
  padding: '28px',
  boxShadow: 'var(--shadow)',
  border: '1px solid var(--border)',
  textAlign: 'left',
};

export default function App() {
  const [password, setPassword] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [hibpCheck, setHibpCheck] = useState(false)
  const [length, setLength] = useState(12)

  async function analyzePassword() {
    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, check: hibpCheck }),
      });
      setResult(await response.json());
    } catch (error) {
      console.error('Error analyzing password:', error);
    } finally {
      setLoading(false)
    }
  }

  async function generatePassword() {
    setLoading(true)
    try {
      const response = await fetch(`${API_URL}/generate?length=${length}`);
      const data = await response.json();
      setPassword(data.password);
      setResult(null);
    } catch (error) {
      console.error('Error generating password:', error);
    } finally {
      setLoading(false)
    }
  }

  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100svh', padding: '64px 24px' }}>
      <div style={{ width: '100%', maxWidth: '480px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        <div style={{ textAlign: 'center' }}>
          <svg xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', margin: '0 auto 12px', width: '44px', height: '44px' }} fill="none" viewBox="0 0 24 24" stroke="var(--accent)" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <h1 style={{ fontSize: '2rem', margin: '0 0 6px', letterSpacing: '-0.5px' }}>Password Analyzer</h1>
          <p style={{ color: 'var(--text)', fontSize: '0.9rem' }}>
            Check your password strength or generate a secure one
          </p>
        </div>

        <div style={card}>
          <PasswordInput
            password={password}
            setPassword={setPassword}
            onAnalyze={analyzePassword}
            onGenerate={generatePassword}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            hibpCheck={hibpCheck}
            setHibpCheck={setHibpCheck}
            length={length}
            setLength={setLength}
          />
        </div>

        {loading && (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '8px' }}>
            <div style={{
              width: '22px', height: '22px',
              border: '2px solid var(--accent)',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'spin 0.7s linear infinite',
            }} />
          </div>
        )}

        {result && (
          <div style={card}>
            <StrengthMeter result={result} />
          </div>
        )}
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </main>
  )
}
