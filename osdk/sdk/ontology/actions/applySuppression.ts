import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applySuppression {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    permanent: {
      displayName: 'Permanent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reason: {
      displayName: 'Reason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    suppressedAt: {
      displayName: 'SuppressedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    suppressedUrl: {
      displayName: 'SuppressedUrl';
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
   * Apply a permanent suppression to a storefront URL, preventing further outreach.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly permanent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reason: ActionParam.PrimitiveType<'string'>;

    readonly suppressedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly suppressedUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply a permanent suppression to a storefront URL, preventing further outreach.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applySuppression.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applySuppression.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply a permanent suppression to a storefront URL, preventing further outreach.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [permanent]
 * @param {ActionParam.PrimitiveType<"string">} reason
 * @param {ActionParam.PrimitiveType<"timestamp">} suppressedAt
 * @param {ActionParam.PrimitiveType<"string">} suppressedUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applySuppression extends ActionDefinition<applySuppression.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applySuppression';
    description: 'Apply a permanent suppression to a storefront URL, preventing further outreach.';
    displayName: '受信拒否適用';
    modifiedEntities: {
      Suppression: {
        created: true;
        modified: false;
      };
    };
    parameters: applySuppression.ParamsDefinition;
    rid: 'ri.action.apply-suppression';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-suppression';

    signatures: applySuppression.Signatures;
  };
  apiName: 'applySuppression';
  type: 'action';
  unsanitizedApiName: 'apply-suppression';
  osdkMetadata: typeof $osdkMetadata;
}

export const applySuppression: applySuppression = {
  apiName: 'applySuppression',
  type: 'action',
  unsanitizedApiName: 'apply-suppression',
  osdkMetadata: $osdkMetadata,
};
