import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface TransferTokenProps {
  walletAddress?: string;
  balance?: string;
  onTransfer?: (to: string, amount: string) => Promise<void>;
}

const TransferToken: React.FC<TransferTokenProps> = ({ 
  walletAddress, 
  balance = '0',
  onTransfer 
}) => {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [isTransferring, setIsTransferring] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleTransfer = async () => {
    if (!recipient || !amount) {
      setError('Please enter recipient address and amount');
      return;
    }

    if (!/^0x[a-fA-F0-9]{40}$/.test(recipient)) {
      setError('Invalid Ethereum address format');
      return;
    }

    if (recipient === walletAddress) {
      setError('Cannot transfer to yourself');
      return;
    }

    const amountNum = parseFloat(amount);
    const balanceNum = parseFloat(balance);

    if (isNaN(amountNum) || amountNum <= 0) {
      setError('Amount must be a positive number');
      return;
    }

    if (amountNum > balanceNum) {
      setError(`Insufficient balance. You have ${balance} UNT`);
      return;
    }

    setIsTransferring(true);
    setError(null);
    setSuccess(null);

    try {
      // In real implementation, this would call the contract
      if (onTransfer) {
        await onTransfer(recipient, amount);
      } else {
        // Mock implementation
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log(`Transferring ${amount} tokens to ${recipient}`);
      }

      setSuccess(`Successfully transferred ${amount} UNT tokens to ${recipient.slice(0, 8)}...${recipient.slice(-6)}`);
      setAmount('');
      setRecipient('');
      
      // Clear success message after 5 seconds
      setTimeout(() => setSuccess(null), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to transfer tokens');
      console.error('Transfer error:', err);
    } finally {
      setIsTransferring(false);
    }
  };

  const handleMaxAmount = () => {
    setAmount(balance);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Transfer Unshielded Tokens</CardTitle>
        <CardDescription>
          Send UNT tokens to another address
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

        <div className="rounded-lg bg-muted p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">Your Balance</div>
              <div className="text-2xl font-bold">{balance} UNT</div>
            </div>
            <div className="text-sm text-muted-foreground">
              Available to transfer
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="transfer-recipient">Recipient Address</Label>
          <Input
            id="transfer-recipient"
            placeholder="0x742d35Cc6634C0532925a3b844Bc454e4438f44e"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="font-mono text-sm"
          />
          <p className="text-xs text-muted-foreground">
            Enter the Ethereum address that will receive the tokens
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="transfer-amount">Amount to Transfer</Label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleMaxAmount}
              disabled={parseFloat(balance) <= 0}
              className="h-auto p-0 text-xs"
            >
              MAX
            </Button>
          </div>
          <div className="relative">
            <Input
              id="transfer-amount"
              type="number"
              min="0"
              max={balance}
              step="0.001"
              placeholder="100"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="pr-12"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
              <span className="text-gray-500 sm:text-sm">UNT</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Enter the number of UNT tokens to transfer
          </p>
        </div>

        <div className="pt-2">
          <Button
            onClick={handleTransfer}
            disabled={isTransferring || !recipient || !amount || parseFloat(amount) <= 0}
            className="w-full"
            size="lg"
          >
            {isTransferring ? (
              <>
                <span className="animate-spin mr-2">⟳</span>
                Transferring...
              </>
            ) : (
              'Transfer Tokens'
            )}
          </Button>
        </div>

        <div className="rounded-md bg-muted p-3">
          <div className="text-sm font-medium mb-1">Transaction Details</div>
          <div className="text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Function:</span>
              <span className="font-mono">sendUnshielded</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Contract:</span>
              <span className="font-mono">UnshieldedToken.compact</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">From:</span>
              <span className="font-mono truncate max-w-[120px]">
                {walletAddress ? `${walletAddress.slice