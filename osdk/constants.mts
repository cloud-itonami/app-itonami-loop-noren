export const REPO_FULL_NAME = "cloud-itonami/app-itonami-loop-noren" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-loop-noren-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiloopnoren" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLoopNoren" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Loop Noren Orchestrator" as const;
export const ONTOLOGY_SUMMARY = "Continuous orchestrator that discovers, reads, and diagnoses public-facing storefronts for food-service and e-commerce operators, then routes exactly one proposal through the governor into the cloud-i" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-loop-noren-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Prospect": "entityId",
  "Area": "entityId",
  "Source": "entityId",
  "CorpusReceipt": "entityId",
  "JournalEntry": "entityId",
  "Suppression": "entityId"
} as const;
export const ACTION_BINDINGS = {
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
  },
  "activate-area": {
    "objectType": "Area",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
