'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Wallet, Copy, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react'
import { RubyIcon }  from '@/components/svg/crypto-icons'

declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
      on?: (eventName: string, handler: (...args: unknown[]) => void) => void;
      removeAllListeners?: (eventName?: string) => void;
    };
  }
}

interface CryptoPaymentProps {
  amount: number;
  currency: 'USD' | 'BTC' | 'ETH' | 'USDT';
  projectId?: string;
  onPaymentSuccess?: (transactionHash: string) => void;
  onPaymentError?: (error: string) => void;
}

const CRYPTO_ADDRESSES = {
  BTC: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa', // Example Bitcoin address
  ETH: '0x742d35Cc6634C0532925a3b8D0DDd25f0C21D234', // Example Ethereum address  
  USDT: '0x742d35Cc6634C0532925a3b8D0DDd25f0C21D234', // Example USDT address
}

const EXCHANGE_RATES = {
  BTC: 45000,
  ETH: 3000,
  USDT: 1,
}

export default function CryptoPayment({ 
  amount, 
  currency, 
  projectId,
  onPaymentSuccess, 
  onPaymentError 
}: CryptoPaymentProps) {
  const [selectedCrypto, setSelectedCrypto] = useState<'BTC' | 'ETH' | 'USDT'>('USDT')
  const [isConnecting, setIsConnecting] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState('')
  const [transactionStatus, setTransactionStatus] = useState<'pending' | 'success' | 'error' | null>(null)
  const [transactionHash, setTransactionHash] = useState('')

  const cryptoAmount = currency === 'USD' ? amount / EXCHANGE_RATES[selectedCrypto] : amount

  useEffect(() => {
    checkWalletConnection()
  }, [])

  const checkWalletConnection = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' })
        if (accounts.length > 0) {
          setIsConnected(true)
          setWalletAddress(accounts[0])
        }
      } catch (error) {
        console.error('Failed to check wallet connection:', error)
      }
    }
  }

  const connectWallet = async () => {
    if (typeof window.ethereum === 'undefined') {
      onPaymentError?.('MetaMask is not installed. Please install MetaMask to continue.')
      return
    }

    setIsConnecting(true)
    try {
      const accounts = await window.ethereum.request({ 
        method: 'eth_requestAccounts' 
      })
      
      setIsConnected(true)
      setWalletAddress(accounts[0])
    } catch (error) {
      onPaymentError?.('Failed to connect wallet: ' + (error instanceof Error ? error.message : String(error)))
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = () => {
    setIsConnected(false)
    setWalletAddress('')
    setTransactionStatus(null)
    setTransactionHash('')
  }

  const sendPayment = async () => {
    if (!isConnected || !walletAddress) {
      onPaymentError?.('Please connect your wallet first')
      return
    }

    setTransactionStatus('pending')
    
    try {
      let txHash = ''
      
      if (selectedCrypto === 'ETH') {
        // Ethereum payment
        const transactionParameters = {
          to: CRYPTO_ADDRESSES.ETH,
          from: walletAddress,
          value: '0x' + (cryptoAmount * 1e18).toString(16), // Convert to Wei
          gas: '0x5208', // 21000 gas limit
        }

        txHash = await window.ethereum.request({
          method: 'eth_sendTransaction',
          params: [transactionParameters],
        })
      } else if (selectedCrypto === 'USDT') {
        // USDT payment (ERC-20 token)
        const usdtContractAddress = '0xdAC17F958D2ee523a2206206994597C13D831ec7' // USDT contract
        
        // This is a simplified version - in production you'd use proper contract interaction
        const transactionParameters = {
          to: usdtContractAddress,
          from: walletAddress,
          data: `0xa9059cbb${CRYPTO_ADDRESSES.USDT.slice(2).padStart(64, '0')}${(cryptoAmount * 1e6).toString(16).padStart(64, '0')}`, // transfer method
          gas: '0x15f90', // Increased gas for token transfer
        }

        txHash = await window.ethereum.request({
          method: 'eth_sendTransaction',
          params: [transactionParameters],
        })
      } else if (selectedCrypto === 'BTC') {
        // Bitcoin payment would require a different approach
        // For now, we'll simulate it
        onPaymentError?.('Bitcoin payments require a Bitcoin wallet. Please use Phantom wallet or similar.')
        setTransactionStatus('error')
        return
      }

      setTransactionHash(txHash)
      setTransactionStatus('success')
      onPaymentSuccess?.(txHash)
      
    } catch (error) {
      setTransactionStatus('error')
      onPaymentError?.('Payment failed: ' + (error instanceof Error ? error.message : String(error)))
    }
  }

  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address)
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Crypto Payment
        </CardTitle>
        <CardDescription>
          Pay securely using cryptocurrency
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Payment Amount */}
        <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            ${amount.toFixed(2)} USD
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            ≈ {cryptoAmount.toFixed(6)} {selectedCrypto}
          </div>
        </div>

        {/* Crypto Selection */}
        <div>
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
            Select Cryptocurrency
          </label>
          {/* <div className="grid grid-cols-3 gap-2">
            {(['BTC', 'ETH', 'USDT'] as const).map((crypto) => (
              <button
                key={crypto}
                onClick={() => setSelectedCrypto(crypto)}
                className={`p-3 border rounded-lg flex flex-col items-center gap-2 transition-colors ${
                  selectedCrypto === crypto
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <RubyIcon={crypto.toLowerCase() as 'btc' | 'eth' | 'usdt'} className="h-6 w-6" />
                <span className="text-xs font-medium">{crypto}</span>
              </button>
            ))}
          </div> */}
        </div>

        <Separator />

        {/* Wallet Connection */}
        {!isConnected ? (
          <Button 
            onClick={connectWallet} 
            disabled={isConnecting}
            className="w-full"
          >
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </Button>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 dark:text-gray-400">Connected:</span>
              <Badge variant="secondary" className="text-xs">
                {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
              </Badge>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={disconnectWallet}
              className="w-full"
            >
              Disconnect
            </Button>
          </div>
        )}

        {/* Payment Address */}
        {isConnected && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Send {selectedCrypto} to:
            </label>
            <div className="flex items-center gap-2 p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <code className="text-xs flex-1 break-all">
                {CRYPTO_ADDRESSES[selectedCrypto]}
              </code>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => copyAddress(CRYPTO_ADDRESSES[selectedCrypto])}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Transaction Status */}
        {transactionStatus && (
          <div className={`p-3 rounded-lg flex items-center gap-2 ${
            transactionStatus === 'success' 
              ? 'bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300'
              : transactionStatus === 'error'
              ? 'bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-300'
              : 'bg-yellow-50 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300'
          }`}>
            {transactionStatus === 'success' && <CheckCircle className="h-4 w-4" />}
            {transactionStatus === 'error' && <AlertCircle className="h-4 w-4" />}
            {transactionStatus === 'pending' && (
              <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            )}
            <span className="text-sm font-medium">
              {transactionStatus === 'success' && 'Payment successful!'}
              {transactionStatus === 'error' && 'Payment failed'}
              {transactionStatus === 'pending' && 'Processing payment...'}
            </span>
          </div>
        )}

        {/* Transaction Hash */}
        {transactionHash && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Transaction Hash:
            </label>
            <div className="flex items-center gap-2">
              <code className="text-xs flex-1 break-all p-2 bg-gray-100 dark:bg-gray-800 rounded">
                {transactionHash}
              </code>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => window.open(`https://etherscan.io/tx/${transactionHash}`, '_blank')}
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter>
        {isConnected && transactionStatus !== 'success' && (
          <Button 
            onClick={sendPayment} 
            disabled={transactionStatus === 'pending'}
            className="w-full"
          >
            {transactionStatus === 'pending' ? 'Processing...' : `Pay ${cryptoAmount.toFixed(6)} ${selectedCrypto}`}
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}