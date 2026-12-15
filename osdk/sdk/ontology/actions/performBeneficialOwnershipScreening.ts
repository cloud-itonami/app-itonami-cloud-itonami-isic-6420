import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performBeneficialOwnershipScreening {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reviewerNotes: {
      displayName: 'ReviewerNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningResult: {
      displayName: 'ScreeningResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    thresholdPercentage: {
      displayName: 'ThresholdPercentage';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    verificationDate: {
      displayName: 'VerificationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Initiates a beneficial ownership verification screening against regulatory thresholds.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reviewerNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningResult: ActionParam.PrimitiveType<'string'>;

    readonly thresholdPercentage: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationDate: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a beneficial ownership verification screening against regulatory thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performBeneficialOwnershipScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performBeneficialOwnershipScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a beneficial ownership verification screening against regulatory thresholds.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [reviewerNotes]
 * @param {ActionParam.PrimitiveType<"string">} screeningResult
 * @param {ActionParam.PrimitiveType<"double">} thresholdPercentage
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verificationDate
 */
export interface performBeneficialOwnershipScreening extends ActionDefinition<performBeneficialOwnershipScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performBeneficialOwnershipScreening';
    description: 'Initiates a beneficial ownership verification screening against regulatory thresholds.';
    displayName: 'Perform Beneficial Ownership Screening';
    modifiedEntities: {
      BeneficialOwnershipVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: performBeneficialOwnershipScreening.ParamsDefinition;
    rid: 'ri.action.perform-beneficial-ownership-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-beneficial-ownership-screening';

    signatures: performBeneficialOwnershipScreening.Signatures;
  };
  apiName: 'performBeneficialOwnershipScreening';
  type: 'action';
  unsanitizedApiName: 'perform-beneficial-ownership-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const performBeneficialOwnershipScreening: performBeneficialOwnershipScreening = {
  apiName: 'performBeneficialOwnershipScreening',
  type: 'action',
  unsanitizedApiName: 'perform-beneficial-ownership-screening',
  osdkMetadata: $osdkMetadata,
};
