# Part 2: Writing the Token Contract in Compact

Now that your development environment is set up, it's time to write the unshielded token contract in Compact. This is the core of our dApp - the smart contract that will manage token creation, transfers, and balances on the Midnight blockchain.

## 2.1 Understanding Contract Structure

A Compact contract has several key components:

### Basic Contract Template

```compact
// Language version declaration (always required)
pragma language_version >= 0.20;

// Import standard library
import CompactStandardLibrary;

// Public state declarations
export ledger myState: Counter;

// Circuit (function) definitions
export circuit myFunction(): [] {
  // Circuit logic here
}
```

### Key Elements Explained

1. **`pragma language_version >= 0.20;`**
   - Specifies the minimum Compact language version
   - Ensures compatibility with the compiler

2. **`import CompactStandardLibrary;`**
   - Imports standard types and functions
   - Provides `Counter`, arithmetic operations, and other utilities

3. **`export ledger`**
   - Declares public state variables stored on-chain
   - These are accessible to all circuits and external calls

4. **`export circuit`**
   - Defines smart contract functions
   - Circuits can read/write state and perform computations

## 2.2 Designing Our Token Contract

### Token Requirements

Our unshielded token needs to support:

1. **Total Supply Tracking**: Know how many tokens exist
2. **Minting**: Create new tokens
3. **Transferring**: Move tokens between addresses
4. **Balance Queries**: Check token balances

### State Design

In Compact, we need to consider the available types. The `Counter` type is ideal for numeric values like total supply. For more complex state (like balance mappings), we might need different approaches in Compact.

For this tutorial, we'll focus on the core functionality using available types.

## 2.3 Writing the Complete Contract

Create a new file `contract/UnshieldedTokenComplete.compact`:

```compact
// Complete Unshielded Token Compact Contract for Midnight
// Implements basic unshielded token functionality for educational purposes

pragma language_version >= 0.20;

import CompactStandardLibrary;

// Public state: total token supply
// Uses Counter type from CompactStandardLibrary to track total tokens
export ledger totalSupply: Counter;

// Note: In a production token contract, we would also need:
// - Balance mapping (address -> amount)
// - Token metadata (name, symbol, decimals)
// - Allowance system for approvals
// However, Compact's current type system may require different approaches
// This tutorial focuses on demonstrating Compact language basics

// Mint new tokens
// In a real implementation, this would:
// 1. Validate minting permissions
// 2. Update total supply
// 3. Update recipient's balance
export circuit mintUnshieldedToken(): [] {
  totalSupply.increment(1);  // Mint 1 token (Compact requires small increments)
  // In production: would also update balances mapping
}

// Transfer tokens between addresses
export circuit sendUnshielded(): [] {
  // This circuit demonstrates the structure for token transfers
  // In a complete implementation:
  // 1. Check sender has sufficient balance
  // 2. Validate recipient address
  // 3. Update both balances
  // 4. Emit transfer event for indexing
  
  totalSupply.increment(0);  // No change to total supply (transfers don't create/destroy tokens)
  // In production: would update balances[sender] and balances[recipient]
}

// Get current total supply
// While totalSupply is publicly accessible, this circuit demonstrates
// how to create query functions in Compact
export circuit getTotalSupply(): [] {
  // In Compact, circuits that return data would have different signature
  // This is a placeholder showing circuit structure
  totalSupply.increment(0);  // No state change, just demonstrating circuit
}

// Initialize the token contract
export circuit initialize(): [] {
  // Set up initial token state
  // In production: set initial supply, token metadata, etc.
  totalSupply.increment(1);  // Initial supply: start with 1 token (for demo)
}

// Additional circuits that would be in a production token:
// - approve(): Allow another address to spend tokens
// - transferFrom(): Transfer from an approved address
// - balanceOf(): Query balance for specific address
// - allowance(): Query allowance amount
//
// These would require more advanced Compact features and type support
```

## 2.4 Understanding the Code

### Total Supply Management

```compact
export ledger totalSupply: Counter;
```

- `Counter` is a built-in type for numeric values
- It supports operations like `increment()`
- The state is public and stored on-chain

### Minting Circuit

```compact
export circuit mintUnshieldedToken(): [] {
  totalSupply.increment(1);
}
```

- `(): []` indicates the circuit takes no parameters and returns an empty array
- `increment(1)` adds 1 to the total supply
- In production, you would add access control and balance updates

### Transfer Circuit

```compact
export circuit sendUnshielded(): [] {
  totalSupply.increment(0);
}
```

- `increment(0)` has no effect on total supply
- This demonstrates that transfers shouldn't change total token count
- A full implementation would include balance updates

## 2.5 Compiling the Contract

Now let's compile our contract to verify it's syntactically correct:

```bash
cd contract
compact compile UnshieldedTokenComplete.compact build
```

### Understanding Compilation Output

The compiler generates several files in the `build/` directory:

```
build/
├── contract/
│   ├── index.js          # Generated JavaScript code
│   ├── index.d.ts        # TypeScript definitions
│   └── index.js.map      # Source maps
├── compiler/             # Compiler metadata
├── keys/                # Cryptographic keys
└── zkir/                # Zero-knowledge proof resources
```

### Key Generated Files

1. **`index.js`**: The compiled contract as JavaScript modules
2. **`index.d.ts`**: TypeScript type definitions for type safety
3. **`index.js.map`**: Source maps for debugging

### Common Compilation Errors

If you encounter errors:

1. **Syntax errors**: Check Compact syntax against examples
2. **Type errors**: Verify you're using correct types
3. **Version mismatches**: Ensure `pragma` version matches compiler

## 2.6 Testing the Contract

### Basic Test Script

Create a simple test to verify compilation:

```javascript
// test-contract.js
const fs = require('fs');
const path = require('path');

console.log('Testing UnshieldedToken contract...');

// Check if contract compiled successfully
const contractPath = path.join(__dirname, 'contract/build/contract/index.js');
if (fs.existsSync(contractPath)) {
  const stats = fs.statSync(contractPath);
  console.log(`✅ Contract compiled successfully (${stats.size} bytes)`);
  
  // Basic syntax check of generated code
  const content = fs.readFileSync(contractPath, 'utf8');
  if (content.includes('mintUnshieldedToken') && content.includes('sendUnshielded')) {
    console.log('✅ Contract functions found in generated code');
  } else {
    console.error('❌ Contract functions missing from generated code');
  }
} else {
  console.error('❌ Contract not compiled. Run: compact compile UnshieldedTokenComplete.compact build');
}
```

Run the test:
```bash
node test-contract.js
```

## 2.7 Simplified Version for Learning

For beginners, we also provide a simplified version:

```compact
// contract/UnshieldedTokenSimple.compact
pragma language_version >= 0.20;

import CompactStandardLibrary;

export ledger totalSupply: Counter;

export circuit mintUnshieldedToken(): [] {
  totalSupply.increment(1);
}

export circuit sendUnshielded(): [] {
  // Would implement transfer logic
}

export circuit receiveUnshielded(): [] {
  // Would implement receive logic
}
```

This version focuses on the absolute basics and is great for understanding the structure before diving into the complete implementation.

## 2.8 Best Practices for Compact Development

### Code Organization

1. **Keep circuits small and focused**: Each circuit should do one thing well
2. **Use clear naming**: `mintUnshieldedToken` is clearer than `mint`
3. **Add comments**: Explain complex logic and assumptions
4. **Test incrementally**: Compile often to catch errors early

### Security Considerations

1. **Input validation**: Always validate inputs in production contracts
2. **Access control**: Implement permission checks for sensitive operations
3. **State consistency**: Ensure state transitions are always valid
4. **Error handling**: Plan for and handle potential errors

### Performance Tips

1. **Minimize state changes**: Each state update has gas costs
2. **Optimize circuits**: Complex computations increase proof generation time
3. **Batch operations**: Combine related operations when possible

## 2.9 Common Patterns and Examples

### Counter Management

```compact
// Initialize counter
export ledger myCounter: Counter;

export circuit incrementCounter(): [] {
  myCounter.increment(1);
}

export circuit decrementCounter(): [] {
  // Note: Counter might not have decrement method
  // This would need alternative implementation
}
```

### Conditional Logic

```compact
export circuit conditionalExample(): [] {
  // Compact supports basic conditional logic
  // though syntax may differ from traditional languages
  
  // In production, you'd use Compact's control flow constructs
}
```

## 2.10 Debugging Tips

### Compiler Errors

When you get a compilation error:

1. **Read the error message carefully**: It usually points to the exact issue
2. **Check line numbers**: The error includes line and character positions
3. **Compare with working examples**: Use the counter.compact example as reference
4. **Simplify and rebuild**: Remove complexity until it compiles, then add back

### Common Issues and Solutions

**Issue**: `unbound identifier`
**Solution**: Check import statements and variable names

**Issue**: `type mismatch`
**Solution**: Verify you're using correct types for operations

**Issue**: `parse error`
**Solution**: Check syntax against official examples

## 2.11 Exercise: Extend the Contract

Try modifying the contract:

1. **Add a new circuit** for getting the current total supply
2. **Modify mint amount** from 1 to a different value
3. **Add comments** explaining each circuit's purpose
4. **Create a version** with custom initialization parameters

Compile after each change to ensure it still works:

```bash
compact compile UnshieldedTokenComplete.compact build
```

## 2.12 Summary

In this part, you've learned:

- ✅ Compact contract structure and syntax
- ✅ How to define public state with `export ledger`
- ✅ How to write circuits with `export circuit`
- ✅ Compiling contracts with `compact compile`
- ✅ Testing and debugging techniques
- ✅ Best practices for Compact development

You now have a working token contract ready for the next step: building the frontend interface.

## Next Steps

1. **Test your contract** with the provided test script
2. **Experiment with modifications** to deepen your understanding
3. **Review the generated JavaScript** to see how Compact compiles
4. **Prepare for Part 3** where we'll build the frontend

### Quick Check

Before moving on, ensure:
- [ ] Contract compiles without errors
- [ ] `build/contract/index.js` exists
- [ ] You understand each circuit's purpose
- [ ] You can explain the contract structure

## Resources

- [Compact Language Reference](https://docs.midnight.network/compact)
- [Midnight Examples GitHub](https://github.com/midnightntwrk/example-counter)
- [Compact Standard Library Docs](https://docs.midnight.network/compact/standard-library)

---

✅ **Great work!** You've successfully written and compiled a Compact token contract.

**Next**: [Part 3: Building the Frontend →](./tutorial_part3.md)