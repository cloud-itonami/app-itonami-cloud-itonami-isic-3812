import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCustodyTransfer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    custodianId: {
      displayName: 'CustodianId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    entryTimestamp: {
      displayName: 'EntryTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isTamperEvident: {
      displayName: 'IsTamperEvident';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    manifestReference: {
      displayName: 'ManifestReference';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    transferType: {
      displayName: 'TransferType';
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
   * Appends an immutable chain-of-custody entry documenting a custody transfer event with manifest reference and tamper-evident verification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly custodianId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTamperEvident?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly manifestReference?: ActionParam.PrimitiveType<'string'> | null;

    readonly transferType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable chain-of-custody entry documenting a custody transfer event with manifest reference and tamper-evident verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCustodyTransfer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCustodyTransfer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable chain-of-custody entry documenting a custody transfer event with manifest reference and tamper-evident verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} custodianId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} entryTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTamperEvident]
 * @param {ActionParam.PrimitiveType<"string">} [manifestReference]
 * @param {ActionParam.PrimitiveType<"string">} transferType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCustodyTransfer extends ActionDefinition<recordCustodyTransfer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCustodyTransfer';
    description: 'Appends an immutable chain-of-custody entry documenting a custody transfer event with manifest reference and tamper-evident verification.';
    displayName: 'Record Custody Transfer';
    modifiedEntities: {
      ChainOfCustodyEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCustodyTransfer.ParamsDefinition;
    rid: 'ri.action.record-custody-transfer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-custody-transfer';

    signatures: recordCustodyTransfer.Signatures;
  };
  apiName: 'recordCustodyTransfer';
  type: 'action';
  unsanitizedApiName: 'record-custody-transfer';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCustodyTransfer: recordCustodyTransfer = {
  apiName: 'recordCustodyTransfer',
  type: 'action',
  unsanitizedApiName: 'record-custody-transfer',
  osdkMetadata: $osdkMetadata,
};
