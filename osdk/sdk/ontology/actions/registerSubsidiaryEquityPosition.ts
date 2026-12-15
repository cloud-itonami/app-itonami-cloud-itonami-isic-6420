import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSubsidiaryEquityPosition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acquisitionCost: {
      displayName: 'AcquisitionCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    acquisitionDate: {
      displayName: 'AcquisitionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPubliclyTraded: {
      displayName: 'IsPubliclyTraded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ownershipPercentage: {
      displayName: 'OwnershipPercentage';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    shareClass: {
      displayName: 'ShareClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    subsidiaryName: {
      displayName: 'SubsidiaryName';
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
   * Creates a new subsidiary equity position record with initial ownership details and acquisition data.
   */
  export interface Params {
    readonly acquisitionCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly acquisitionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPubliclyTraded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ownershipPercentage: ActionParam.PrimitiveType<'double'>;

    readonly shareClass: ActionParam.PrimitiveType<'string'>;

    readonly subsidiaryName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new subsidiary equity position record with initial ownership details and acquisition data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSubsidiaryEquityPosition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSubsidiaryEquityPosition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new subsidiary equity position record with initial ownership details and acquisition data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [acquisitionCost]
 * @param {ActionParam.PrimitiveType<"timestamp">} [acquisitionDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPubliclyTraded]
 * @param {ActionParam.PrimitiveType<"double">} ownershipPercentage
 * @param {ActionParam.PrimitiveType<"string">} shareClass
 * @param {ActionParam.PrimitiveType<"string">} subsidiaryName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSubsidiaryEquityPosition extends ActionDefinition<registerSubsidiaryEquityPosition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSubsidiaryEquityPosition';
    description: 'Creates a new subsidiary equity position record with initial ownership details and acquisition data.';
    displayName: 'Register Subsidiary Equity Position';
    modifiedEntities: {
      SubsidiaryEquityPosition: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSubsidiaryEquityPosition.ParamsDefinition;
    rid: 'ri.action.register-subsidiary-equity-position';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-subsidiary-equity-position';

    signatures: registerSubsidiaryEquityPosition.Signatures;
  };
  apiName: 'registerSubsidiaryEquityPosition';
  type: 'action';
  unsanitizedApiName: 'register-subsidiary-equity-position';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSubsidiaryEquityPosition: registerSubsidiaryEquityPosition = {
  apiName: 'registerSubsidiaryEquityPosition',
  type: 'action',
  unsanitizedApiName: 'register-subsidiary-equity-position',
  osdkMetadata: $osdkMetadata,
};
