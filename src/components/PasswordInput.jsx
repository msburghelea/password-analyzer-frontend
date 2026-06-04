export default function PasswordInput({ password, setPassword, onAnalyze, onGenerate, showPassword, setShowPassword, hibpCheck, setHibpCheck }) {
    return (
        <div>
        <input value={password} onChange={(e) => {setPassword(e.target.value)}} type={showPassword ? "text" : "password"} className="border border-gray-300 rounded px-4 py-2 w-full" placeholder="Enter your password" />
        <button onClick={() => setShowPassword(!showPassword)} className="bg-gray-500 text-white px-4 py-2 rounded mt-4">
            {showPassword ? "Hide" : "Show"} Password
        </button>
        <button onClick={onAnalyze} className="bg-green-500 text-white px-4 py-2 rounded mt-4">Analyze Password</button>
        <button onClick={onGenerate} className="bg-blue-500 text-white px-4 py-2 rounded mt-4">Generate Password</button>
        <input type="checkbox" checked={hibpCheck} onChange={(e) => setHibpCheck(e.target.checked)} className="ml-4" />
        <label className="ml-2">Check Have I Been Pwned?</label>
        </div>
    );
}
