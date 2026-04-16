import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';

interface WalletAccount {
  address: string;
  balance: string;
  network: string;
}

interface WalletConnectProps {
  onConnect?: (account: WalletAccount) => void;
  onDisconnect?: () => void;
}

const WalletConnect: React.FC<WalletConnectProps> = ({ onConnect, onDisconnect }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [account, setAccount] = useState<WalletAccount | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Check if wallet is already connected (e.g., from previous session)
  useEffect(() => {
    const checkExistingConnection = async () => {
      try {
        // In a real implementation, this would check window.midnight or similar
        const storedAccount = localStorage.getItem('midnight_wallet_account');
        if (storedAccount) {
          const parsedAccount = JSON.parse(storedAccount);
          setAccount(parsedAccount);
          setIsConnected(true);
          onConnect?.(parsedAccount);
        }
      } catch (err) {
        console.error('Error checking existing wallet connection:', err);
      }
    };

    checkExistingConnection();
  }, [onConnect]);

  const handleConnect = async () => {
    setIsConnecting(true);
    setError(null);

    try {
      // Simulate wallet connection - in real implementation, this would use midnight wallet SDK
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock account data - in production, this would come from the wallet
      const mockAccount: WalletAccount = {
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        balance: '1000',
        network: 'midnight-testnet'
      };

      setAccount(mockAccount);
      setIsConnected(true);
      localStorage.setItem('midnight_wallet_account', JSON.stringify(mockAccount));
      onConnect?.(mockAccount);
      
      console.log('Wallet connected:', mockAccount);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect wallet');
      console.error('Wallet connection error:', err);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setAccount(null);
    localStorage.removeItem('midnight_wallet_account');
    onDisconnect?.();
    console.log('Wallet disconnected');
  };

  const formatAddress = (address: string) => {
    if (address.length <= 16) return address;
    return `${address.slice(0, 8)}...${address.slice(-8)}`;
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Midnight Wallet Connection</CardTitle>
        <CardDescription>
          Connect your wallet to interact with the Unshielded Token dApp
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {!isConnected ? (
          <div className="space-y-4">
            <div className="text-sm text-muted-foreground">
              <p>To use this dApp, you need to connect a Midnight-compatible wallet.</p>
              <p className="mt-2">Supported wallets:</p>
              <ul className="list-disc list-inside mt-1 space-y-1">
                <li>Midnight Official Wallet</li>
                <li>Any wallet supporting Midnight network</li>
              </ul>
            </div>
            
            <Button
              onClick={handleConnect}
              disabled={isConnecting}
              className="w-full"
              size="lg"
            >
              {isConnecting ? (
                <>
                  <span className="animate-spin mr-2">⟳</span>
                  Connecting...
                </>
              ) : (
                'Connect Wallet'
              )}
            </Button>

            <div className="text-xs text-muted-foreground text-center">
              <p>By connecting, you agree to the terms of service</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="rounded-lg border p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Status</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  Connected
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Address</span>
                  <span className="text-sm font-mono">{formatAddress(account!.address)}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Network</span>
                  <span className="text-sm">{account!.network}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Balance</span>
                  <span className="text-sm font-medium">{account!.balance} UNT</span>
                </div>
              </div>
            </div>

            <Button
              onClick={handleDisconnect}
              variant="outline"
              className="w-full"
            >
              Disconnect Wallet
            </Button>

            <div className="text-xs text-muted-foreground text-center">
              <p>You can disconnect at any time. Your transaction history will be preserved.</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default WalletConnect;