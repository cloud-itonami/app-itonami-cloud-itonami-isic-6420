import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileOwnershipStructureDisclosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    controlChainDepth: {
      displayName: 'ControlChainDepth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureDate: {
      displayName: 'DisclosureDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureLevel: {
      displayName: 'DisclosureLevel';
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
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ultimateBeneficialOwner: {
      displayName: 'UltimateBeneficialOwner';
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
   * Submits a formal ownership structure disclosure record for the holding company.
   */
  export interface Params {
    readonly controlChainDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureLevel: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ultimateBeneficialOwner: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a formal ownership structure disclosure record for the holding company.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileOwnershipStructureDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileOwnershipStructureDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a formal ownership structure disclosure record for the holding company.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [controlChainDepth]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} disclosureDate
 * @param {ActionParam.PrimitiveType<"string">} disclosureLevel
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"string">} ultimateBeneficialOwner
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileOwnershipStructureDisclosure extends ActionDefinition<fileOwnershipStructureDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileOwnershipStructureDisclosure';
    description: 'Submits a formal ownership structure disclosure record for the holding company.';
    displayName: 'File Ownership Structure Disclosure';
    modifiedEntities: {
      OwnershipStructureDisclosure: {
        created: true;
        modified: false;
      };
    };
    parameters: fileOwnershipStructureDisclosure.ParamsDefinition;
    rid: 'ri.action.file-ownership-structure-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-ownership-structure-disclosure';

    signatures: fileOwnershipStructureDisclosure.Signatures;
  };
  apiName: 'fileOwnershipStructureDisclosure';
  type: 'action';
  unsanitizedApiName: 'file-ownership-structure-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileOwnershipStructureDisclosure: fileOwnershipStructureDisclosure = {
  apiName: 'fileOwnershipStructureDisclosure',
  type: 'action',
  unsanitizedApiName: 'file-ownership-structure-disclosure',
  osdkMetadata: $osdkMetadata,
};
