# Part 1: Introduction to Midnight and Compact

## Welcome to the Unshielded Token dApp Tutorial!

This tutorial will guide you through building a complete unshielded token decentralized application (dApp) on the Midnight blockchain. By the end, you'll have a working token contract, a modern web interface, and the knowledge to deploy and test on Midnight testnet.

### What You'll Build

1. **A Compact smart contract** for an unshielded token
2. **A React + TypeScript frontend** with wallet connection
3. **Integration code** connecting frontend to Midnight
4. **Deployment scripts** for testnet and mainnet

### Prerequisites

Before starting, you should have:

- Basic understanding of blockchain concepts
- Familiarity with JavaScript/TypeScript
- Node.js 18+ installed on your machine
- A code editor (VS Code recommended)
- Git for version control

No prior Midnight or Compact experience is required!

## 1.1 What is Midnight Blockchain?

Midnight is a privacy-focused blockchain that enables developers to build applications with built-in data protection. Unlike traditional blockchains where all transaction data is public, Midnight uses zero-knowledge proofs to validate transactions while keeping sensitive information private.

### Key Features of Midnight

- **Data Protection**: Transactions can be validated without revealing sensitive details
- **Regulatory Compliance**: Designed to work within existing legal frameworks
- **Developer Friendly**: Tools and languages familiar to web3 developers
- **Scalable Architecture**: Built for real-world adoption and performance

### Unshielded vs Shielded Transactions

In Midnight, there are two types of transactions:

- **Unshielded**: Public transactions similar to traditional blockchains
- **Shielded**: Private transactions that hide transaction details

This tutorial focuses on **unshielded tokens** - tokens whose transactions are publicly visible. This is a great starting point before diving into more advanced privacy features.

## 1.2 Introduction to Compact Language

Compact is Midnight's domain-specific language for writing smart contracts. It's designed specifically for creating zero-knowledge circuits that run on the Midnight blockchain.

### Why Compact?

- **Circuit-Based**: Contracts compile to arithmetic circuits for zero-knowledge proofs
- **Type Safe**: Strong typing prevents common blockchain vulnerabilities
- **Optimized for Privacy**: Built with data protection in mind from the ground up
- **Familiar Syntax**: Similar to modern programming languages

### Compact Language Basics

Here's a quick overview of Compact syntax:

```compact
// Language version pragma (always include this)
pragma language_version >= 0.20;

// Import standard library
import CompactStandardLibrary;

// Define public state (stored on-chain)
export ledger myCounter: Counter;

// Define a circuit (smart contract function)
export circuit increment(): [] {
  myCounter.increment(1);
}
```

Key concepts:
- **`pragma`**: Specifies language version
- **`import`**: Includes libraries
- **`export ledger`**: Declares public state variables
- **`export circuit`**: Defines contract functions
- **`Counter`**: A built-in type for numeric values

## 1.3 Setting Up Development Environment

### Step 1: Install Compact Toolchain

The Compact toolchain includes the compiler and development tools:

```bash
# Install compact CLI
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/midnightntwrk/compact/releases/latest/download/compact-installer.sh | sh

# Add to your PATH
source $HOME/.local/bin/env

# Update to specific version (0.29.0 as of this tutorial)
compact update 0.29.0

# Verify installation
compact compile --version
```

You should see `0.29.0` or similar version output.

### Step 2: Set Up Node.js and npm

If you don't have Node.js installed:

```bash
# Using nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18

# Or download from nodejs.org
```

Verify installation:
```bash
node --version  # Should show v18.x or higher
npm --version   # Should show 9.x or higher
```

### Step 3: Clone the Tutorial Repository

```bash
# Clone the tutorial code
git clone https://github.com/[username]/unshielded-token-dapp.git
cd unshielded-token-dapp

# Install frontend dependencies
cd frontend
npm install
```

### Step 4: Configure Midnight Testnet Access

For testing, you'll need access to Midnight testnet:

1. Visit [Midnight Developer Portal](https://developers.midnight.network)
2. Sign up for testnet access
3. Get your API credentials
4. Set environment variables:

```bash
export MIDNIGHT_NETWORK_URL="https://testnet.midnight.network"
export MIDNIGHT_API_KEY="your-api-key-here"
```

### Step 5: Install VS Code Extensions (Optional but Recommended)

- **TypeScript and JavaScript** (built-in)
- **Prettier** for code formatting
- **ESLint** for code quality
- **Compact Language Support** (if available)

## Project Structure Overview

Let's look at what we'll be building:

```
unshielded-token-dapp/
├── contract/                 # Smart contracts in Compact
│   ├── UnshieldedTokenComplete.compact
│   ├── UnshieldedTokenSimple.compact
│   └── build/               # Compiled output
├── frontend/                # React application
│   ├── src/
│   │   ├── components/      # UI components
│   │   ├── App.tsx         # Main app
│   │   └── styles/         # CSS
│   └── package.json
├── docs/                    # This tutorial
├── scripts/                 # Deployment scripts
└── README.md               # Project overview
```

## Testing Your Setup

Let's verify everything is working:

```bash
# Test Compact installation
cd contract
compact compile --version
# Should output: 0.29.0

# Test Node.js installation
cd ../frontend
node --version
npm --version

# Try compiling the example contract
cd ../contract
compact compile UnshieldedTokenSimple.compact build
# Should create build/ directory with compiled files
```

If you encounter any issues:
- Check network connectivity for Compact installation
- Verify Node.js version is 18+
- Ensure you have write permissions in the project directory

## Next Steps

In Part 2, we'll dive into writing our token contract in Compact. We'll cover:

- Contract structure and organization
- Defining token state and behavior
- Writing and testing circuits
- Compiling and verifying the contract

### Quick Exercise

Before moving on, try modifying the simple contract:

1. Open `contract/UnshieldedTokenSimple.compact`
2. Change the mint amount from `1` to another number
3. Recompile with `compact compile UnshieldedTokenSimple.compact build`
4. Check if it compiles successfully

This will give you a feel for the development workflow.

## Resources

- [Midnight Documentation](https://docs.midnight.network)
- [Compact Language Reference](https://docs.midnight.network/compact)
- [Midnight Discord Community](https://discord.gg/midnightnetwork)
- [GitHub Repository](https://github.com/midnightntwrk)

## Troubleshooting

**Issue**: Compact installation fails with network error
**Solution**: Check your internet connection and try again. If behind a proxy, configure curl proxy settings.

**Issue**: Node.js version too old
**Solution**: Update to Node.js 18+ using nvm or download from nodejs.org

**Issue**: Permission denied errors
**Solution**: Run with sudo or fix directory permissions

---

✅ **Congratulations!** You've completed Part 1. Your development environment is set up and ready for writing Compact contracts.

**Next**: [Part 2: Writing the Token Contract →](./tutorial_part2.md)