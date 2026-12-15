import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OwnershipStructureDisclosure } from './OwnershipStructureDisclosure.js';
import type { OwnershipStructureChange } from './OwnershipStructureChange.js';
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

export namespace SubsidiaryEquityPosition {
  export type PropertyKeys =
    | 'acquisitionCost'
    | 'acquisitionDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isPubliclyTraded'
    | 'ownershipPercentage'
    | 'shareClass'
    | 'subsidiaryName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly changeRecord: $SingleLinkAccessor<OwnershipStructureChange>;
    readonly equityPositions: OwnershipStructureDisclosure.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AcquisitionCost'
     */
    readonly acquisitionCost: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AcquisitionDate'
     */
    readonly acquisitionDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'IsPubliclyTraded'
     */
    readonly isPubliclyTraded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnershipPercentage'
     */
    readonly ownershipPercentage: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShareClass'
     */
    readonly shareClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubsidiaryName'
     */
    readonly subsidiaryName: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SubsidiaryEquityPosition, SubsidiaryEquityPosition.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SubsidiaryEquityPosition.Props = keyof SubsidiaryEquityPosition.Props,
  > = $Osdk.Instance<SubsidiaryEquityPosition, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SubsidiaryEquityPosition.Props = keyof SubsidiaryEquityPosition.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SubsidiaryEquityPosition extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SubsidiaryEquityPosition';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SubsidiaryEquityPosition.ObjectSet;
    props: SubsidiaryEquityPosition.Props;
    linksType: SubsidiaryEquityPosition.Links;
    strictProps: SubsidiaryEquityPosition.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SubsidiaryEquityPosition';
    description: 'A recorded equity stake held by the holding company in a subsidiary entity, including share class, percentage, and acquisition details.';
    displayName: 'Subsidiary Equity Position';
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
      changeRecord: $ObjectMetadata.Link<OwnershipStructureChange, false>;
      equityPositions: $ObjectMetadata.Link<OwnershipStructureDisclosure, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AcquisitionCost'
       */
      acquisitionCost: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AcquisitionDate'
       */
      acquisitionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IsPubliclyTraded'
       */
      isPubliclyTraded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnershipPercentage'
       */
      ownershipPercentage: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShareClass'
       */
      shareClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubsidiaryName'
       */
      subsidiaryName: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.SubsidiaryEquityPosition';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SubsidiaryEquityPosition = {
  type: 'object',
  apiName: 'SubsidiaryEquityPosition',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SubsidiaryEquityPosition',
  },
} satisfies SubsidiaryEquityPosition & { internalDoNotUseMetadata: { rid: string } } as SubsidiaryEquityPosition;
