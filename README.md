# M4F

M4F is an Arabic-first, RTL-first Mobile Legends: Bang Bang community and player platform. This repository is the clean implementation foundation for the agreed product documentation.

## Product direction

- Build from the current product documentation, not the legacy M4F implementation.
- Treat the existing Store implementation as a reference for proven business capabilities only; rebuild its UI and adapt its contracts to shared identity and Benefits-driven pricing.
- Keep expertise, contribution reputation, engagement progression, and team membership as distinct concepts.
- Reputation penalties require authorized human review. Community feedback is a signal, not an automatic verdict.
- Build coherent vertical slices with real domain behavior and testable rules. External integrations may be simulated behind explicit interfaces.
- Arabic/RTL and English/LTR are first-class; support light, dark, and system themes.

## Product requirements

https://m4f.drolez-apps.cloud/docs

## Development

```bash
npm install
npm run dev
```

See [STATUS.md](./STATUS.md), [DECISIONS.md](./DECISIONS.md), and [NEXT.md](./NEXT.md).
