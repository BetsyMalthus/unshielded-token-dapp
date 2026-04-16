import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface MintTokenProps {
  walletAddress?: string;
  onMint?: (to: string, amount: string) => Promise<void>;
  isAdmin?: boolean;
}

const MintToken: React.FC<MintTokenProps> = ({ 
  walletAddress, 
  onMint, 
  isAdmin = false 
}) => {
  const [recipient, setRecipient] = useState(walletAddress || '');
  const [amount, setAmount] = useState('');
  const [isMinting, setIsMinting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleMint = async () => {
    if (!recipient || !amount) {
      setError('Please enter recipient address and amount');
      return;
    }

    if (!/^0x[a-fA-F0-9]{40}$/.test(recipient)) {
      setError('Invalid Ethereum address format');
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      setError('Amount must be a positive number');
      return;
    }

    setIsMinting(true);
    setError(null);
    setSuccess(null);

    try {
      // In real implementation, this would call the contract
      if (onMint) {
        await onMint(recipient, amount);
      } else {
        // Mock implementation
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log(`Minting ${amount} tokens to ${recipient}`);
      }

      setSuccess(`Successfully minted ${amount} UNT tokens to ${recipient.slice(0, 8)}...${recipient.slice(-6)}`);
      setAmount('');
      
      // Clear success message after 5 seconds
      setTimeout(() => setSuccess(null), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to mint tokens');
      console.error('Minting error:', err);
    } finally {
      setIsMinting(false);
    }
  };

  const handleUseMyAddress = () => {
    if (walletAddress) {
      setRecipient(walletAddress);
    }
  };

  if (!isAdmin) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Mint Tokens</CardTitle>
          <CardDescription>Admin function</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <AlertDescription>
              You need admin privileges to mint new tokens. Contact the contract owner.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Mint Unshielded Tokens</CardTitle>
        <CardDescription>
          Create new UNT tokens and send them to any address
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="bg-green-50 border-green-200">
            <AlertDescription className="text-green-800">{success}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <Label htmlFor="recipient">Recipient Address</Label>
          <div className="flex space-x-2">
            <Input
              id="recipient"
              placeholder="0x742d35Cc6634C0532925a3b844Bc454e4438f44e"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="font-mono text-sm"
            />
            {walletAddress && (
              <Button
                type="button"
                variant="outline"
                onClick={handleUseMyAddress}
                disabled={recipient === walletAddress}
              >
                My Address
              </Button>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            Enter the Ethereum address that will receive the minted tokens
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="amount">Amount to Mint</Label>
          <div className="relative">
            <Input
              id="amount"
              type="number"
              min="0"
              step="0.001"
              placeholder="1000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="pr-12"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <span className="text-gray-500 sm:text-sm">UNT</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Enter the number of UNT tokens to create
          </p>
        </div>

        <div className="pt-2">
          <Button
            onClick={handleMint}
            disabled={isMinting || !recipient || !amount}
            className="w-full"
            size="lg"
          >
            {isMinting ? (
              <>
                <span className="animate-spin mr-2">⟳</span>
                Minting...
              </>
            ) : (
              'Mint Tokens'
            )}
          </Button>
        </div>

        <div className="rounded-md bg-muted p-3">
          <div className="text-sm font-medium mb-1">Transaction Details</div>
          <div className="text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Function:</span>
              <span className="font-mono">mintUnshieldedToken</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Contract:</span>
              <span className="font-mono">UnshieldedToken.compact</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Network:</span>
              <span>Midnight Testnet</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MintToken;