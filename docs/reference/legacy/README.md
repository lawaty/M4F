# Legacy documentation archive

> **Reference only — not the active product specification.**
> 
> These files are copied from the `docs/` directory of [`lawaty/moba-4fun-legacy`](https://github.com/lawaty/moba-4fun-legacy). The source repository has not been modified. The original `docs/` directory structure and file contents are preserved under this folder (30 source files, including the diagram CSS/JS assets). The snapshot was taken from legacy `main` at commit [`6397e94dbc94f0cd0ebca6e062e1594d147cde53`](https://github.com/lawaty/moba-4fun-legacy/commit/6397e94dbc94f0cd0ebca6e062e1594d147cde53). The original MkDocs configuration is also preserved as [mkdocs.yml](mkdocs.yml).

## How to use this archive

- Use this archive to recover historical product reasoning, glossary terms, domain context, feature specifications, diagrams, and operational notes.
- Use the active [M4F documentation index](../../index.md) for current requirements and implementation guidance.
- When a statement conflicts with the active product overview, domain model, story catalogue, interaction specification, or `DECISIONS.md`, the active M4F documentation wins.
- Do not copy legacy implementation or architecture assumptions into the new prototype without an explicit product/architecture decision. In particular, the old Store/payment/identity model and its backend architecture are not binding on the active prototype.

## Archived structure

- [Architecture](architecture/overview.md) — overview, diagrams, decisions, data/persistence, security, integrations.
- [Domain](domain/overview.md) — bounded contexts, identity, community, moderation, reputation/benefits, coaching, Store, AI tools, glossary.
- [Product](product/overview.md) — legacy product overview.
- [Specifications](specifications/journeys.md) — legacy journeys, community/Store/surface behavior, quality requirements.
- [Operations](operations/development.md) — legacy development conventions and operational placeholders.
- [Original documentation home](index.md).

The archived MkDocs configuration is historical. The active site is built from the root [`mkdocs.yml`](https://github.com/lawaty/M4F/blob/main/mkdocs.yml), which combines the current M4F docs and this archive.

All files below this README are preserved reference copies; they are not maintained as the active specification.
