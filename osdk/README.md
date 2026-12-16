<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-loop-noren — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-noren-v1`
- **Display Name**: Itonami Loop Noren
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiLoopNorenToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiLoopNorenToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Area` (PK: `entityId`) — A declared geographic or categorical zone that the discover loop walks to find prospects. Areas are declared, never derived.
- `Prospect` (PK: `entityId`) — A single prospective operator (restaurant, EC shop, etc.) declared by a human for evaluation by the noren governor.
- `Source` (PK: `entityId`) — A declared origin (OSM, Creative Commons, etc.) from which prospects are drawn.
- `CorpusReceipt` (PK: `entityId`) — A single read event from the corpus pipeline, recording the path, SHA-256 digest, and byte count of ingested content.
- `JournalEntry` (PK: `entityId`) — An append-only decision fact recorded in the daily journal. One line per EDN entry, append-only.
- `Suppression` (PK: `entityId`) — A permanent suppression record preventing a prospect or source from being re-evaluated. Suppressions are never deleted.
