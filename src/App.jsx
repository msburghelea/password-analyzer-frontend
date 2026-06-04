import PasswordInput from './components/PasswordInput';
import StrengthMeter from './components/StrengthMeter';
import { useState } from 'react';

export default function App() {
  
  const [password, setPassword] = useState("")
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [hibpCheck, setHibpCheck] = useState(false)

  async function analyzePassword() {
    const requestOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }, 
      body: JSON.stringify({ password, check: hibpCheck })
    };
    setLoading(true)
    try {
      const response = await fetch('http://localhost:8000/analyze', requestOptions);
      const data = await response.json();
      setResult(data);
      setLoading(false)
    } catch (error) {
      console.error('Error analyzing password:', error);
      setLoading(false)
    }
  }
  async function generatePassword() {
    setLoading(true)
    try {
      const response = await fetch('http://localhost:8000/generate');
      const data = await response.json();
      setPassword(data.password);
      setResult(null);
      setLoading(false)
    } catch (error) {
      console.error('Error generating password:', error);
      setLoading(false)
    }
  }
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Password Analyzer</h1>
      <p className="text-gray-600 mb-6">Enter your password to analyze its strength or generate a new one.</p>
      <PasswordInput password={password} setPassword={setPassword} onAnalyze={analyzePassword} onGenerate={generatePassword} showPassword={showPassword} setShowPassword={setShowPassword} hibpCheck={hibpCheck} setHibpCheck={setHibpCheck} />
      {result && <StrengthMeter result={result} />}
      {loading && <p className="text-blue-500 mt-4">Loading...</p>}
    </div>
  )
}