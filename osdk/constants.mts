export const REPO_FULL_NAME = "cloud-itonami/app-itonami-loop-noren" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-noren-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiloopnoren" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLoopNoren" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Loop Noren" as const;
export const ONTOLOGY_SUMMARY = "Continuous orchestrator ontology for measuring, prescribing, and governing public-facing storefronts of food-service and e-commerce operators under the itonami.cloud platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiLoopNorenToRepositoryAnchor",
    "fromObject": "Area",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiLoopNorenToCanonicalParent",
    "fromObject": "Area",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-loop-noren-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Area": "entityId",
  "Prospect": "entityId",
  "Source": "entityId",
  "CorpusReceipt": "entityId",
  "JournalEntry": "entityId",
  "Suppression": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-area": {
    "objectType": "Area",
    "primaryKey": "entityId"
  },
  "declare-prospect": {
    "objectType": "Prospect",
    "primaryKey": "entityId"
  },
  "record-corpus-receipt": {
    "objectType": "CorpusReceipt",
    "primaryKey": "entityId"
  },
  "append-journal-entry": {
    "objectType": "JournalEntry",
    "primaryKey": "entityId"
  },
  "apply-suppression": {
    "objectType": "Suppression",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
