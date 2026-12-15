import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-loop-noren under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProspect = defineObject({
  apiName: "Prospect",
  displayName: "見込み事業者",
  pluralDisplayName: "見込み事業者s",
  description: "A manually declared prospective operator (food-service or e-commerce) whose public storefront is subject to measurement and prescription.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storefrontUrl: str(),
    operatorName: str(),
    businessType: str(),
    declaredAt: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArea = defineObject({
  apiName: "Area",
  displayName: "区画",
  pluralDisplayName: "区画s",
  description: "A declared geographic or categorical zone that the discover phase walks to find prospects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    areaCode: str(),
    areaName: str(),
    walkOrder: int(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSource = defineObject({
  apiName: "Source",
  displayName: "出所",
  pluralDisplayName: "出所s",
  description: "A declared data source (OSM, CC, etc.) used during prospect discovery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceType: str(),
    sourceUrl: str(),
    reliability: dbl(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorpusReceipt = defineObject({
  apiName: "CorpusReceipt",
  displayName: "読み取り証憑",
  pluralDisplayName: "読み取り証憑s",
  description: "A single read event from the corpus pipeline, recording the raw text fetched along with its SHA-256 hash and byte count.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rawPath: str(),
    sha256: str(),
    byteCount: int(),
    fetchedAt: ts(),
    corpusDate: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJournalEntry = defineObject({
  apiName: "JournalEntry",
  displayName: "決定事実",
  pluralDisplayName: "決定事実s",
  description: "An append-only journal line recording a single decision fact produced by the loop orchestrator.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    journalDate: str(),
    recordedAt: ts(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSuppression = defineObject({
  apiName: "Suppression",
  displayName: "受信拒否",
  pluralDisplayName: "受信拒否s",
  description: "A permanent suppression record preventing a specific operator or URL from receiving further outreach.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    suppressedUrl: str(),
    reason: str(),
    suppressedAt: ts(),
    permanent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAreaContainsProspect = defineLink({
  apiName: "areaContainsProspect",
  one: {
    object: objArea,
    metadata: {
      apiName: "prospects",
      displayName: "prospects",
      pluralDisplayName: "prospects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProspect,
    metadata: {
      apiName: "area",
      displayName: "area",
      pluralDisplayName: "area",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceYieldsProspect = defineLink({
  apiName: "sourceYieldsProspect",
  one: {
    object: objSource,
    metadata: {
      apiName: "prospects",
      displayName: "prospects",
      pluralDisplayName: "prospects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProspect,
    metadata: {
      apiName: "source",
      displayName: "source",
      pluralDisplayName: "source",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProspectHasReceipt = defineLink({
  apiName: "prospectHasReceipt",
  one: {
    object: objProspect,
    metadata: {
      apiName: "receipts",
      displayName: "receipts",
      pluralDisplayName: "receipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorpusReceipt,
    metadata: {
      apiName: "prospect",
      displayName: "prospect",
      pluralDisplayName: "prospect",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReceiptProducesEntry = defineLink({
  apiName: "receiptProducesEntry",
  one: {
    object: objCorpusReceipt,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJournalEntry,
    metadata: {
      apiName: "receipt",
      displayName: "receipt",
      pluralDisplayName: "receipt",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProspectSubjectToSuppression = defineLink({
  apiName: "prospectSubjectToSuppression",
  one: {
    object: objProspect,
    metadata: {
      apiName: "suppressions",
      displayName: "suppressions",
      pluralDisplayName: "suppressions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSuppression,
    metadata: {
      apiName: "prospect",
      displayName: "prospect",
      pluralDisplayName: "prospect",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionDeclareProspect = defineCreateObjectAction({
  objectType: objProspect,
  apiName: "declare-prospect",
  displayName: "見込み事業者宣言",
  description: "Manually declare a new prospective operator with storefront URL and business type.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storefrontUrl: reqStr(),
    operatorName: reqStr(),
    businessType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCorpusReceipt = defineCreateObjectAction({
  objectType: objCorpusReceipt,
  apiName: "record-corpus-receipt",
  displayName: "証憑記録",
  description: "Record a single corpus read event with raw path, SHA-256 hash, and byte count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rawPath: reqStr(),
    sha256: reqStr(),
    byteCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendJournalEntry = defineCreateObjectAction({
  objectType: objJournalEntry,
  apiName: "append-journal-entry",
  displayName: "決定事実追記",
  description: "Append an immutable decision fact to the journal for the given date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    journalDate: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplySuppression = defineCreateObjectAction({
  objectType: objSuppression,
  apiName: "apply-suppression",
  displayName: "受信拒否適用",
  description: "Apply a permanent suppression to a storefront URL, preventing further outreach.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    suppressedUrl: reqStr(),
    reason: reqStr(),
    suppressedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateArea = defineCreateObjectAction({
  objectType: objArea,
  apiName: "activate-area",
  displayName: "区画有効化",
  description: "Enable or disable a geographic area in the discover walk sequence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    areaCode: reqStr(),
    areaName: reqStr(),
    walkOrder: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
