import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCorpusReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    byteCount: {
      displayName: 'ByteCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    corpusDate: {
      displayName: 'CorpusDate';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fetchedAt: {
      displayName: 'FetchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rawPath: {
      displayName: 'RawPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sha256: {
      displayName: 'Sha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record a single corpus read event with raw path, SHA-256 hash, and byte count.
   */
  export interface Params {
    readonly byteCount: ActionParam.PrimitiveType<'integer'>;

    readonly corpusDate?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fetchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rawPath: ActionParam.PrimitiveType<'string'>;

    readonly sha256: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a single corpus read event with raw path, SHA-256 hash, and byte count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCorpusReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCorpusReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a single corpus read event with raw path, SHA-256 hash, and byte count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} byteCount
 * @param {ActionParam.PrimitiveType<"string">} [corpusDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [fetchedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} rawPath
 * @param {ActionParam.PrimitiveType<"string">} sha256
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCorpusReceipt extends ActionDefinition<recordCorpusReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCorpusReceipt';
    description: 'Record a single corpus read event with raw path, SHA-256 hash, and byte count.';
    displayName: '証憑記録';
    modifiedEntities: {
      CorpusReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCorpusReceipt.ParamsDefinition;
    rid: 'ri.action.record-corpus-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-corpus-receipt';

    signatures: recordCorpusReceipt.Signatures;
  };
  apiName: 'recordCorpusReceipt';
  type: 'action';
  unsanitizedApiName: 'record-corpus-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCorpusReceipt: recordCorpusReceipt = {
  apiName: 'recordCorpusReceipt',
  type: 'action',
  unsanitizedApiName: 'record-corpus-receipt',
  osdkMetadata: $osdkMetadata,
};
