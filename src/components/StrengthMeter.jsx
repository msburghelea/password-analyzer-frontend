export default function StrengthMeter({ result }) {
    return (
        <div>
            <p className="text-xl font-bold mt-6">Password Length: {result.length}</p>
            <p className="text-xl font-bold text-gray-600">Character Complexity</p>
            <ul className="list-disc list-inside">
                <li>Uppercase Letters: {result.complexity.has_uppercase ? 'Yes' : 'No'}</li>
                <li>Lowercase Letters: {result.complexity.has_lowercase ? 'Yes' : 'No'}</li>
                <li>Numbers: {result.complexity.has_digits ? 'Yes' : 'No'}</li>
                <li>Special Characters: {result.complexity.has_special_chars ? 'Yes' : 'No'}</li>
            </ul>
            <p className="text-xl font-bold text-gray-600 mt-4">Entropy: {Math.round(result.bits_entropy)}</p>
            <p>Is common: {result.is_common ? 'Yes' : 'No'}</p>
            {result.hibp === 0 ? (
                <p className="text-xl font-bold text-green-500 mt-4">Not found in Have I Been Pwned database</p>
            ) : result.hibp == null ? (
                <p className="text-xl font-bold text-gray-500 mt-4">Have I Been Pwned check not performed</p>
            ) :
            
            (
                <p className="text-xl font-bold text-red-500 mt-4">Found in Have I Been Pwned database: {result.hibp} times</p>
            )}
            {console.log(result)}
        </div>
    );
}