import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerWasteIntake {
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
    estimatedVolumeLiters: {
      displayName: 'EstimatedVolumeLiters';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    materialDescription: {
      displayName: 'MaterialDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submitterId: {
      displayName: 'SubmitterId';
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
   * Registers a new hazardous waste intake event with material description, volume estimate, and submitter identity verification request.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedVolumeLiters: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly materialDescription: ActionParam.PrimitiveType<'string'>;

    readonly submitterId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new hazardous waste intake event with material description, volume estimate, and submitter identity verification request.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerWasteIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerWasteIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new hazardous waste intake event with material description, volume estimate, and submitter identity verification request.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedVolumeLiters
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} materialDescription
 * @param {ActionParam.PrimitiveType<"string">} submitterId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerWasteIntake extends ActionDefinition<registerWasteIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerWasteIntake';
    description: 'Registers a new hazardous waste intake event with material description, volume estimate, and submitter identity verification request.';
    displayName: 'Register Waste Intake';
    modifiedEntities: {
      WasteIntakeRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: registerWasteIntake.ParamsDefinition;
    rid: 'ri.action.register-waste-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-waste-intake';

    signatures: registerWasteIntake.Signatures;
  };
  apiName: 'registerWasteIntake';
  type: 'action';
  unsanitizedApiName: 'register-waste-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerWasteIntake: registerWasteIntake = {
  apiName: 'registerWasteIntake',
  type: 'action',
  unsanitizedApiName: 'register-waste-intake',
  osdkMetadata: $osdkMetadata,
};
