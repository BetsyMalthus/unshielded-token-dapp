# Unshielded Token dApp for Midnight

A complete tutorial and implementation of an unshielded token dApp on the Midnight blockchain using the Compact language.

## 📋 Overview

This project demonstrates how to build a basic unshielded token dApp on Midnight blockchain, covering:

1. **Compact Smart Contract**: Token contract written in Compact language
2. **React Frontend**: Modern web interface for token operations
3. **Integration**: Connecting frontend to Midnight testnet
4. **Tutorial**: Step-by-step guide for developers

## 🎯 Learning Objectives

By completing this tutorial, you will learn:

- How to write smart contracts in Compact language
- Midnight blockchain fundamentals
- Building dApps with privacy features
- Integrating frontend with zero-knowledge circuits
- Testing and deploying on Midnight testnet

## 🏗️ Project Structure

```
unshielded-token-dapp/
├── contract/                 # Compact smart contracts
│   ├── UnshieldedTokenComplete.compact  # Main token contract
│   ├── UnshieldedTokenSimple.compact    # Simplified version
│   └── build/               # Compiled contract output
├── frontend/                # React + TypeScript frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── WalletConnect.tsx
│   │   │   ├── MintToken.tsx
│   │   │   └── TransferToken.tsx
│   │   ├── App.tsx         # Main application
│   │   └── styles/         # CSS styles
│   └── package.json        # Dependencies
├── docs/                   # Documentation
│   ├── tutorial_outline.md # Tutorial structure
│   └── architecture.md     # Technical architecture
└── scripts/               # Utility scripts
    └── deploy.js          # Deployment script
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Compact toolchain (`compact` CLI)
- Midnight testnet access
- Basic knowledge of TypeScript/React

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd unshielded-token-dapp

# Install Compact toolchain
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/midnightntwrk/compact/releases/latest/download/compact-installer.sh | sh
source $HOME/.local/bin/env
compact update 0.29.0

# Install frontend dependencies
cd frontend
npm install
```

### Compile the Contract

```bash
cd contract
compact compile UnshieldedTokenComplete.compact build
```

### Run the Frontend

```bash
cd frontend
npm run dev
```

## 📖 Tutorial

The complete step-by-step tutorial is available in the documentation:

1. [Part 1: Introduction to Midnight and Compact](./docs/tutorial_part1.md)
2. [Part 2: Writing the Token Contract](./docs/tutorial_part2.md)
3. [Part 3: Building the Frontend](./docs/tutorial_part3.md)
4. [Part 4: Integration and Testing](./docs/tutorial_part4.md)

## 🔧 Smart Contract

### UnshieldedTokenComplete.compact

The main token contract implements:

- **Total Supply Tracking**: Using Counter type
- **Mint Functionality**: Create new tokens
- **Transfer Operations**: Move tokens between addresses
- **Initialization**: Set up token parameters

```compact
pragma language_version >= 0.20;

import CompactStandardLibrary;

// Public state: total token supply
export ledger totalSupply: Counter;

// Mint new tokens
export circuit mintUnshieldedToken(): [] {
  totalSupply.increment(1);
}

// Transfer tokens between addresses  
export circuit sendUnshielded(): [] {
  totalSupply.increment(0);  // Transfers don't change total supply
}

// ... additional circuits
```

## 🖥️ Frontend Components

### WalletConnect.tsx
Connect to Midnight wallet and manage authentication.

### MintToken.tsx
Interface for minting new tokens with amount selection.

### TransferToken.tsx
Send tokens to other addresses with validation.

## 🧪 Testing

### Contract Testing
```bash
cd contract
compact compile UnshieldedTokenComplete.compact build
# Check build/contract directory for generated files
```

### Frontend Testing
```bash
cd frontend
npm test
```

### Integration Testing
1. Deploy contract to Midnight testnet
2. Connect frontend to deployed contract
3. Test token operations end-to-end

## 🌐 Deployment

### Midnight Testnet
1. Get testnet credentials
2. Configure environment variables
3. Deploy contract using deployment script
4. Update frontend with contract address

### Frontend Hosting
- Vercel, Netlify, or GitHub Pages
- Configure environment variables
- Set up custom domain (optional)

## 📚 Documentation

- [Compact Language Reference](https://docs.midnight.network/compact)
- [Midnight Developer Docs](https://docs.midnight.network)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 🤝 Contributing

Contributions are welcome! Please read the contributing guidelines first.

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

Apache 2.0 - See [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Midnight Network team for the Compact language
- Contributors to the Midnight ecosystem
- Open source community for tools and libraries

## 🐛 Troubleshooting

Common issues and solutions:

1. **Compact toolchain installation fails**
   - Check network connectivity
   - Ensure sufficient disk space
   - Try manual installation from releases

2. **Contract compilation errors**
   - Verify Compact language version
   - Check syntax against official examples
   - Review error messages for specific issues

3. **Frontend connection issues**
   - Verify Midnight testnet availability
   - Check wallet connection status
   - Review browser console for errors

## 📞 Support

- GitHub Issues: [Report bugs or request features](<issues-url>)
- Discord: [Join Midnight community](https://discord.gg/midnightnetwork)
- Documentation: [Midnight official docs](https://docs.midnight.network)

---

**Built with ❤️ for the Midnight ecosystem**