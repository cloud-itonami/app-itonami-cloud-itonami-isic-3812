import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchCollectionMission {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    containmentVerified: {
      displayName: 'ContainmentVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    missionStatus: {
      displayName: 'MissionStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotUnitId: {
      displayName: 'RobotUnitId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    telemetryFrequencyHz: {
      displayName: 'TelemetryFrequencyHz';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Proposes a robotics-assisted collection or transport mission for classified waste, requiring governor approval for high-risk or safety-critical operations.
   */
  export interface Params {
    readonly containmentVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly missionStatus: ActionParam.PrimitiveType<'string'>;

    readonly robotUnitId: ActionParam.PrimitiveType<'string'>;

    readonly telemetryFrequencyHz?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Proposes a robotics-assisted collection or transport mission for classified waste, requiring governor approval for high-risk or safety-critical operations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchCollectionMission.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchCollectionMission.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Proposes a robotics-assisted collection or transport mission for classified waste, requiring governor approval for high-risk or safety-critical operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [containmentVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} missionStatus
 * @param {ActionParam.PrimitiveType<"string">} robotUnitId
 * @param {ActionParam.PrimitiveType<"integer">} [telemetryFrequencyHz]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchCollectionMission extends ActionDefinition<dispatchCollectionMission.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchCollectionMission';
    description: 'Proposes a robotics-assisted collection or transport mission for classified waste, requiring governor approval for high-risk or safety-critical operations.';
    displayName: 'Dispatch Collection Mission';
    modifiedEntities: {
      CollectionMission: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchCollectionMission.ParamsDefinition;
    rid: 'ri.action.dispatch-collection-mission';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-collection-mission';

    signatures: dispatchCollectionMission.Signatures;
  };
  apiName: 'dispatchCollectionMission';
  type: 'action';
  unsanitizedApiName: 'dispatch-collection-mission';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchCollectionMission: dispatchCollectionMission = {
  apiName: 'dispatchCollectionMission',
  type: 'action',
  unsanitizedApiName: 'dispatch-collection-mission',
  osdkMetadata: $osdkMetadata,
};
