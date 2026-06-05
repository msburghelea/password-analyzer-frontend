# password-analyzer-frontend

A React frontend for analyzing password strength and checking breaches via the Have I Been Pwned API.

🔗 **Live demo:** [password-analyzer-frontend.vercel.app](https://password-analyzer-frontend.vercel.app)


 ![Demo](docs/demo.gif)

## Features

- Analyze password strength — length, entropy, character complexity
- Check if a password has appeared in data breaches using the Have I Been Pwned API with **k-anonymity**
- Generate cryptographically secure passwords
- Toggle password visibility
- Configurable password length

## Tech stack

- React 18
- Vite
- Tailwind CSS
- Fetch API

## Project structure

```
password-analyzer-frontend/
├── src/
│   ├── components/
│   │   ├── PasswordInput.jsx   # Input, buttons and controls
│   │   └── StrengthMeter.jsx   # Results display
│   ├── App.jsx                 # Main component and state
│   └── main.jsx                # Entry point
├── .env                        # API URL (not committed)
├── .gitignore
└── vite.config.js
```

## Installation

```bash
git clone https://github.com/msburghelea/password-analyzer-frontend
cd password-analyzer-frontend
npm install
```

Create a `.env` file in the root:

```
VITE_API_URL=https://web-production-5e1d5.up.railway.app
```

Then run:

```bash
npm run dev
```

## Environment variables

| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Base URL of the FastAPI backend |

## Related

- [Backend — Python CLI + FastAPI](https://github.com/msburghelea/password-analyzer-cli)

## License

MIT