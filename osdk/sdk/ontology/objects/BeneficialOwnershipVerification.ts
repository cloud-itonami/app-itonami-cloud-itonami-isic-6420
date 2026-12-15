import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OwnershipStructureDisclosure } from './OwnershipStructureDisclosure.js';
import type { DistributionDisbursement } from './DistributionDisbursement.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace BeneficialOwnershipVerification {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'reviewerNotes'
    | 'screeningResult'
    | 'thresholdPercentage'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationDate';

  export interface Links {
    readonly disbursements: DistributionDisbursement.ObjectSet;
    readonly disclosureRecord: $SingleLinkAccessor<OwnershipStructureDisclosure>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewerNotes'
     */
    readonly reviewerNotes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScreeningResult'
     */
    readonly screeningResult: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ThresholdPercentage'
     */
    readonly thresholdPercentage: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationDate'
     */
    readonly verificationDate: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    BeneficialOwnershipVerification,
    BeneficialOwnershipVerification.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BeneficialOwnershipVerification.Props = keyof BeneficialOwnershipVerification.Props,
  > = $Osdk.Instance<BeneficialOwnershipVerification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BeneficialOwnershipVerification.Props = keyof BeneficialOwnershipVerification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BeneficialOwnershipVerification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BeneficialOwnershipVerification';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BeneficialOwnershipVerification.ObjectSet;
    props: BeneficialOwnershipVerification.Props;
    linksType: BeneficialOwnershipVerification.Links;
    strictProps: BeneficialOwnershipVerification.StrictProps;
    requiredProps: 'entityId';
    apiName: 'BeneficialOwnershipVerification';
    description: 'A screening record that verifies whether identified beneficial owners meet regulatory thresholds and reporting requirements.';
    displayName: 'Beneficial Ownership Verification';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      disbursements: $ObjectMetadata.Link<DistributionDisbursement, true>;
      disclosureRecord: $ObjectMetadata.Link<OwnershipStructureDisclosure, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewerNotes'
       */
      reviewerNotes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScreeningResult'
       */
      screeningResult: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ThresholdPercentage'
       */
      thresholdPercentage: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationDate'
       */
      verificationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.BeneficialOwnershipVerification';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const BeneficialOwnershipVerification = {
  type: 'object',
  apiName: 'BeneficialOwnershipVerification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BeneficialOwnershipVerification',
  },
} satisfies BeneficialOwnershipVerification & {
  internalDoNotUseMetadata: { rid: string };
} as BeneficialOwnershipVerification;
