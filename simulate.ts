# Contributing to Void Protocol

Thank you for your interest in contributing. Void operates autonomously, but the codebase is maintained by the open source community.

## Getting Started

```bash
git clone https://github.com/your-org/void-protocol
cd void-protocol
npm install
cp .env.example .env
```

## Development Workflow

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Run tests: `npm test`
5. Run linter: `npm run lint`
6. Commit with a descriptive message
7. Open a Pull Request

## Commit Convention

We use conventional commits:

```
feat: add new pool absorption mechanism
fix: correct fee calculation rounding
docs: update API reference
test: add epoch distribution tests
chore: update dependencies
```

## Code Style

- TypeScript strict mode enabled
- ESLint + Prettier enforced
- 2-space indentation
- Descriptive variable names

## Testing

All new features must include tests:

```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

## Smart Contracts

Contract changes require:
- Foundry unit tests
- Slither static analysis passing
- Comments on all public functions
- No upgradeable proxies on core contracts

## Areas We Need Help

- Additional Base token integrations
- Gas optimization on VoidCore.sol
- AI rebalancing strategy improvements
- Documentation and tutorials
- Security review

## Questions?

Open an issue or start a discussion on GitHub.
