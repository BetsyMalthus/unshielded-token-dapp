# Part 3: Building the Frontend

With our Compact token contract written and compiled, it's time to build the user interface. In this part, we'll create a modern React + TypeScript frontend that connects to Midnight blockchain and interacts with our token contract.

## 3.1 Project Setup and Structure

### Frontend Technology Stack

We'll use the following technologies:
- **React 19**: Modern UI library
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and dev server
- **CSS Modules**: Scoped styling

### Project Structure

```
frontend/
├── src/
│   ├── components/          # React components
│   │   ├── WalletConnect.tsx
│   │   ├── MintToken.tsx
│   │   ├── TransferToken.tsx
│   │   └── ui/             # Reusable UI components
│   ├── App.tsx             # Main application
│   ├── main.tsx            # Entry point
│   └── styles/             # CSS styles
├── public/                 # Static assets
├── index.html             # HTML template
└── package.json           # Dependencies
```

### Creating the Project

If you're starting from scratch:

```bash
# Create Vite React + TypeScript project
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install

# Install additional dependencies (if needed)
npm install @midnight/blockchain-sdk  # Midnight SDK when available
```

For this tutorial, we've already set up the project structure. Let's explore the key components.

## 3.2 Wallet Connection Component

The `WalletConnect.tsx` component handles connecting to Midnight wallet and managing user authentication.

### Component Structure

```typescript
// WalletConnect.tsx - Simplified version
import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface WalletAccount {
  address: string;
  balance: string;
  network: string;
}

const WalletConnect: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [account, setAccount] = useState<WalletAccount | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Check for existing wallet connection
  useEffect(() => {
    const storedAccount = localStorage.getItem('midnight_wallet_account');
    if (storedAccount) {
      setAccount(JSON.parse(storedAccount));
      setIsConnected(true);
    }
  }, []);

  const handleConnect = async () => {
    try {
      // In production: Connect to Midnight wallet
      // const accounts = await window.midnight.request({ method: 'eth_requestAccounts' });
      
      // For tutorial: Simulate connection
      const mockAccount: WalletAccount = {
        address: '0x742d35Cc6634C0532925a3b844Bc9e',
        balance: '0.5 MID',
        network: 'midnight-testnet'
      };
      
      setAccount(mockAccount);
      setIsConnected(true);
      localStorage.setItem('midnight_wallet_account', JSON.stringify(mockAccount));
    } catch (err) {
      setError('Failed to connect wallet');
    }
  };

  const handleDisconnect = () => {
    setAccount(null);
    setIsConnected(false);
    localStorage.removeItem('midnight_wallet_account');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Wallet Connection</CardTitle>
      </CardHeader>
      <CardContent>
        {isConnected ? (
          <div>
            <p>Connected: {account?.address.substring(0, 10)}...</p>
            <p>Balance: {account?.balance}</p>
            <p>Network: {account?.network}</p>
            <Button onClick={handleDisconnect}>Disconnect</Button>
          </div>
        ) : (
          <div>
            <p>Connect your Midnight wallet to use the dApp</p>
            <Button onClick={handleConnect} disabled={isConnected}>
              Connect Wallet
            </Button>
          </div>
        )}
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </CardContent>
    </Card>
  );
};

export default WalletConnect;
```

### Key Features

1. **State Management**: Tracks connection status and account info
2. **Persistence**: Uses localStorage to remember wallet connection
3. **Error Handling**: Catches and displays connection errors
4. **Mock Data**: Simulates wallet connection for tutorial purposes

### UI Components Used

We use custom UI components for consistency:

- `Button`: Styled button component
- `Card`: Container with header and content
- `Alert`: Error and status messages

## 3.3 Token Operation Components

### MintToken Component

The `MintToken.tsx` component allows users to mint new tokens:

```typescript
// MintToken.tsx - Simplified version
import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface MintTokenProps {
  onMint?: (amount: number) => void;
  disabled?: boolean;
}

const MintToken: React.FC<MintTokenProps> = ({ onMint, disabled }) => {
  const [amount, setAmount] = useState('1');
  const [isMinting, setIsMinting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleMint = async () => {
    if (disabled) return;
    
    const mintAmount = parseInt(amount);
    if (isNaN(mintAmount) || mintAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    setIsMinting(true);
    setError(null);

    try {
      // In production: Call contract mint function
      // await contract.mintUnshieldedToken(mintAmount);
      
      // For tutorial: Simulate minting
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log(`Minted ${mintAmount} tokens`);
      onMint?.(mintAmount);
    } catch (err) {
      setError('Minting failed. Please try again.');
    } finally {
      setIsMinting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Mint Tokens</CardTitle>
      </CardHeader>
      <CardContent>
        <div style={{ marginBottom: '1rem' }}>
          <Label htmlFor="amount">Amount to Mint</Label>
          <Input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="1"
            max="1000"
            disabled={disabled || isMinting}
          />
        </div>
        
        <Button 
          onClick={handleMint} 
          disabled={disabled || isMinting}
        >
          {isMinting ? 'Minting...' : 'Mint Tokens'}
        </Button>
        
        {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}
        
        <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#666' }}>
          <p>Note: In production, this would:</p>
          <ul>
            <li>Connect to your Compact contract</li>
            <li>Call the mintUnshieldedToken circuit</li>
            <li>Wait for transaction confirmation</li>
            <li>Update your token balance</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default MintToken;
```

### TransferToken Component

The `TransferToken.tsx` component handles token transfers:

```typescript
// TransferToken.tsx - Simplified version
import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface TransferTokenProps {
  onTransfer?: (to: string, amount: number) => void;
  disabled?: boolean;
}

const TransferToken: React.FC<TransferTokenProps> = ({ onTransfer, disabled }) => {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('1');
  const [isTransferring, setIsTransferring] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTransfer = async () => {
    if (disabled) return;
    
    const transferAmount = parseInt(amount);
    if (isNaN(transferAmount) || transferAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (!recipient || recipient.length < 10) {
      setError('Please enter a valid recipient address');
      return;
    }

    setIsTransferring(true);
    setError(null);

    try {
      // In production: Call contract transfer function
      // await contract.sendUnshielded(recipient, transferAmount);
      
      // For tutorial: Simulate transfer
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      console.log(`Transferred ${transferAmount} tokens to ${recipient}`);
      onTransfer?.(recipient, transferAmount);
    } catch (err) {
      setError('Transfer failed. Please try again.');
    } finally {
      setIsTransferring(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transfer Tokens</CardTitle>
      </CardHeader>
      <CardContent>
        <div style={{ marginBottom: '1rem' }}>
          <Label htmlFor="recipient">Recipient Address</Label>
          <Input
            id="recipient"
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="0x..."
            disabled={disabled || isTransferring}
          />
        </div>
        
        <div style={{ marginBottom: '1rem' }}>
          <Label htmlFor="transfer-amount">Amount</Label>
          <Input
            id="transfer-amount"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="1"
            disabled={disabled || isTransferring}
          />
        </div>
        
        <Button 
          onClick={handleTransfer} 
          disabled={disabled || isTransferring}
        >
          {isTransferring ? 'Transferring...' : 'Transfer Tokens'}
        </Button>
        
        {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}
      </CardContent>
    </Card>
  );
};

export default TransferToken;
```

## 3.4 Reusable UI Components

We've created a set of reusable UI components in the `ui/` directory:

### Button Component

```typescript
// ui/button.tsx
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline';
  size?: 'default' | 'sm' | 'lg';
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'default', 
  size = 'default',
  className = '',
  ...props 
}) => {
  const baseStyles = 'font-medium rounded-lg transition-colors focus:outline-none focus:ring-2';
  
  const variants = {
    default: 'bg-blue-600 text-white hover:bg-blue-700',
    destructive: 'bg-red-600 text-white hover:bg-red-700',
    outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50'
  };
  
  const sizes = {
    default: 'px-4 py-2 text-sm',
    sm: 'px-3 py-1 text-xs',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export { Button };
```

### Card Component

```typescript
// ui/card.tsx
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
    {children}
  </div>
);

const CardHeader: React.FC<CardHeaderProps> = ({ children, className = '' }) => (
  <div className={`mb-4 ${className}`}>
    {children}
  </div>
);

const CardTitle: React.FC<CardTitleProps> = ({ children, className = '' }) => (
  <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>
    {children}
  </h3>
);

const CardContent: React.FC<CardContentProps> = ({ children, className = '' }) => (
  <div className={className}>
    {children}
  </div>
);

export { Card, CardHeader, CardTitle, CardContent };
```

### Other UI Components

We also have:
- `Alert.tsx`: For status and error messages
- `Input.tsx`: Form input fields
- `Label.tsx`: Form labels

## 3.5 Main Application Component

The `App.tsx` brings everything together:

```typescript
// App.tsx
import React, { useState } from 'react';
import WalletConnect from './components/WalletConnect';
import MintToken from './components/MintToken';
import TransferToken from './components/TransferToken';
import './App.css';

function App() {
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [tokenBalance, setTokenBalance] = useState('0');

  const handleWalletConnect = () => {
    setIsWalletConnected(true);
    // In production: Fetch actual token balance
    setTokenBalance('100');
  };

  const handleWalletDisconnect = () => {
    setIsWalletConnected(false);
    setTokenBalance('0');
  };

  const handleMint = (amount: number) => {
    console.log(`Minted ${amount} tokens`);
    // In production: Update balance from blockchain
    const newBalance = parseInt(tokenBalance) + amount;
    setTokenBalance(newBalance.toString());
  };

  const handleTransfer = (to: string, amount: number) => {
    console.log(`Transferred ${amount} tokens to ${to}`);
    // In production: Update balance from blockchain
    const newBalance = parseInt(tokenBalance) - amount;
    setTokenBalance(newBalance.toString());
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Unshielded Token dApp</h1>
        <p>Manage your tokens on Midnight blockchain</p>
      </header>

      <main className="app-main">
        <div className="wallet-section">
          <WalletConnect 
            onConnect={handleWalletConnect}
            onDisconnect={handleWalletDisconnect}
          />
          
          {isWalletConnected && (
            <div className="balance-display">
              <h3>Your Token Balance</h3>
              <p className="balance-amount">{tokenBalance} UTK</p>
            </div>
          )}
        </div>

        {isWalletConnected && (
          <div className="token-operations">
            <div className="operation-card">
              <MintToken 
                onMint={handleMint}
                disabled={!isWalletConnected}
              />
            </div>
            
            <div className="operation-card">
              <TransferToken 
                onTransfer={handleTransfer}
                disabled={!isWalletConnected}
              />
            </div>
          </div>
        )}

        {!isWalletConnected && (
          <div className="instruction-card">
            <h3>Getting Started</h3>
            <ol>
              <li>Connect your Midnight wallet using the button above</li>
              <li>Once connected, you'll see your token balance</li>
              <li>Use the Mint Tokens card to create new tokens</li>
              <li>Use the Transfer Tokens card to send tokens to others</li>
            </ol>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Built with Midnight Compact & React</p>
        <p>
          <a href="https://docs.midnight.network" target="_blank" rel="noopener noreferrer">
            Midnight Documentation
          </a>
          {' | '}
          <a href="https://github.com/yourusername/unshielded-token-dapp" target="_blank" rel="noopener noreferrer">
            GitHub Repository
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
```

## 3.6 Styling the Application

We use CSS Modules for styling. Here's the main stylesheet:

```css
/* App.css */
.app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
}

.app-header {
  text-align: center;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #e5e7eb;
}

.app-header h1 {
  font-size: 2.5rem;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.app-header p {
  font-size: 1.125rem;
  color: #6b7280;
}

.app-main {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.wallet-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: start;
}

.balance-display {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 1rem;
  text-align: center;
}

.balance-display h3 {
  font-size: 1.25rem;
  margin-bottom: 1rem;
  opacity: 0.9;
}

.balance-amount {
  font-size: 3rem;
  font-weight: bold;
  margin: 0;
}

.token-operations {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.operation-card {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

.instruction-card {
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 1rem;
  padding: 2rem;
  margin-top: 2rem;
}

.instruction-card h3 {
  font-size: 1.5rem;
  color: #1f2937;
  margin-bottom: 1rem;
}

.instruction-card ol {
  padding-left: 1.5rem;
  color: #4b5563;
  line-height: 1.8;
}

.instruction-card li {
  margin-bottom: 0.5rem;
}

.app-footer {
  margin-top: 4rem;
  padding-top: 2rem;
  border-top: 1px solid #e5e7eb;
  text-align: center;
  color: #6b7280;
}

.app-footer a {
  color: #3b82f6;
  text-decoration: none;
}

.app-footer a:hover {
  text-decoration: underline;
}

@media (max-width: 768px) {
  .app {
    padding: 1rem;
  }
  
  .wallet-section {
    grid-template-columns: 1fr;
  }
  
  .token-operations {
    grid-template-columns: 1fr;
  }
  
  .balance-amount {
    font-size: 2.5rem;
  }
}
```

## 3.7 Running the Frontend

### Development Server

Start the development server:

```bash
cd frontend
npm run dev
```

This starts Vite development server at `http://localhost:5173`.

### Building for Production

Create a production build:

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## 3.8 Testing the Frontend

### Manual Testing

1. Open `http://localhost:5173` in your browser
2. Click "Connect Wallet" (simulated connection)
3. Verify balance displays correctly
4. Test minting tokens with different amounts
5. Test transferring tokens with valid/invalid addresses
6. Check error handling for invalid inputs

### Automated Testing

We can add unit tests:

```typescript
// __tests__/WalletConnect.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import WalletConnect from '../components/WalletConnect';

test('connects wallet when button clicked', async () => {
  render(<WalletConnect />);
  
  const connectButton = screen.getByText('Connect Wallet');
  fireEvent.click(connectButton);
  
  // Check if connection state updates
  expect(await screen.findByText(/Connected:/)).toBeInTheDocument();
});
```

Install testing libraries:

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom jest
```

## 3.9 Best Practices

### React Development

1. **Component Organization**: Keep components focused and reusable
2. **Type Safety**: Use TypeScript interfaces for props and state
3. **State Management**: Use React hooks appropriately
4. **Performance**: Memoize expensive computations with `useMemo`/`useCallback`

### CSS/UI Best Practices

1. **Responsive Design**: Use media queries for mobile support
2. **Accessibility**: Add ARIA labels and keyboard navigation
3. **Consistency**: Use design tokens and component library
4. **Performance**: Optimize images and use CSS efficiently

### Blockchain Integration

1. **Error Handling**: Gracefully handle network errors
2. **Loading States**: Show loading indicators for async operations
3. **Transaction Feedback**: Provide clear feedback for blockchain transactions
4. **Security**: Never expose private keys in frontend code

## 3.10 Common Issues and Solutions

**Issue**: Wallet connection fails
**Solution**: Check browser console for errors, ensure wallet extension is installed

**Issue**: Component styling looks wrong
**Solution**: Check CSS class names and import paths

**Issue**: TypeScript compilation errors
**Solution**: Check interface definitions and import statements

**Issue**: Build fails
**Solution**: Check Node.js version and dependency versions

## 3.11 Exercise: Enhance the Frontend

Try these enhancements:

1. **Add a token balance history** component
2. **Implement real-time updates** when tokens are minted/transferred
3. **Add transaction confirmation** dialogs
4. **Improve mobile responsiveness**
5. **Add dark mode** support

## 3.12 Summary

In this part, you've learned:

- ✅ How to structure a React + TypeScript dApp frontend
- ✅ Building wallet connection and authentication
- ✅ Creating token operation components (mint, transfer)
- ✅ Building reusable UI components
- ✅ Styling with CSS Modules
- ✅ Testing and running the frontend
- ✅ Best practices for blockchain frontend development

You now have a fully functional frontend ready to connect to your Compact contract.

## Next Steps

1. **Run the frontend** with `npm run dev`
2. **Test all components** manually
3. **Review the code** to understand each component
4. **Prepare for Part 4** where we'll integrate frontend with contract

### Quick Check

Before moving on, ensure:
- [ ] Frontend runs without errors
- [ ] All components render correctly
- [ ] Wallet connection simulation works
- [ ] Token operations show appropriate feedback
- [ ] Responsive design works on different screen sizes

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Vite Guide](https://vitejs.dev/guide)
- [CSS Modules](https://github.com/css-modules/css-modules)

---

✅ **Excellent work!** You've built a modern, functional frontend for your token dApp.

**Next**: [Part 4: Integration and Testing →](./tutorial_part4.md)