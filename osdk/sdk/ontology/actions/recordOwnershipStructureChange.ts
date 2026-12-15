import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordOwnershipStructureChange {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedEntityName: {
      displayName: 'AffectedEntityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    changeDate: {
      displayName: 'ChangeDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    changeType: {
      displayName: 'ChangeType';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    newPercentage: {
      displayName: 'NewPercentage';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    previousPercentage: {
      displayName: 'PreviousPercentage';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    requiresFiling: {
      displayName: 'RequiresFiling';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Logs a new ownership structure change event with before/after percentage details.
   */
  export interface Params {
    readonly affectedEntityName: ActionParam.PrimitiveType<'string'>;

    readonly changeDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly changeType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly newPercentage?: ActionParam.PrimitiveType<'double'> | null;

    readonly previousPercentage?: ActionParam.PrimitiveType<'double'> | null;

    readonly requiresFiling?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a new ownership structure change event with before/after percentage details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordOwnershipStructureChange.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordOwnershipStructureChange.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a new ownership structure change event with before/after percentage details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} affectedEntityName
 * @param {ActionParam.PrimitiveType<"timestamp">} changeDate
 * @param {ActionParam.PrimitiveType<"string">} changeType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [newPercentage]
 * @param {ActionParam.PrimitiveType<"double">} [previousPercentage]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresFiling]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordOwnershipStructureChange extends ActionDefinition<recordOwnershipStructureChange.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordOwnershipStructureChange';
    description: 'Logs a new ownership structure change event with before/after percentage details.';
    displayName: 'Record Ownership Structure Change';
    modifiedEntities: {
      OwnershipStructureChange: {
        created: true;
        modified: false;
      };
    };
    parameters: recordOwnershipStructureChange.ParamsDefinition;
    rid: 'ri.action.record-ownership-structure-change';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-ownership-structure-change';

    signatures: recordOwnershipStructureChange.Signatures;
  };
  apiName: 'recordOwnershipStructureChange';
  type: 'action';
  unsanitizedApiName: 'record-ownership-structure-change';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordOwnershipStructureChange: recordOwnershipStructureChange = {
  apiName: 'recordOwnershipStructureChange',
  type: 'action',
  unsanitizedApiName: 'record-ownership-structure-change',
  osdkMetadata: $osdkMetadata,
};
