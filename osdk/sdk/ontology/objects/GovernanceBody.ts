import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AssociationRule } from './AssociationRule.js';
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

export namespace GovernanceBody {
  export type PropertyKeys =
    | 'bodyName'
    | 'bodyType'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'foundingDate'
    | 'governanceBodyId'
    | 'governanceStatus'
    | 'isActive'
    | 'memberCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly overseenRules: AssociationRule.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BodyName'
     */
    readonly bodyName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BodyType'
     */
    readonly bodyType: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FoundingDate'
     */
    readonly foundingDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceBodyId'
     */
    readonly governanceBodyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberCount'
     */
    readonly memberCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<GovernanceBody, GovernanceBody.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernanceBody.Props = keyof GovernanceBody.Props,
  > = $Osdk.Instance<GovernanceBody, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GovernanceBody.Props = keyof GovernanceBody.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GovernanceBody extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GovernanceBody';
  primaryKeyApiName: 'governanceBodyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GovernanceBody.ObjectSet;
    props: GovernanceBody.Props;
    linksType: GovernanceBody.Links;
    strictProps: GovernanceBody.StrictProps;
    requiredProps: 'governanceBodyId';
    apiName: 'GovernanceBody';
    description: 'An internal committee or board within the Japanese Bankers Association responsible for issuing, amending, or interpreting self-regulatory rules.';
    displayName: 'Governance Body';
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
      overseenRules: $ObjectMetadata.Link<AssociationRule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'governanceBodyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BodyName'
       */
      bodyName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BodyType'
       */
      bodyType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FoundingDate'
       */
      foundingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceBodyId'
       */
      governanceBodyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberCount'
       */
      memberCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.GovernanceBody';
    status: 'ACTIVE';
    titleProperty: 'governanceBodyId';
    type: 'object';
    visibility: undefined;
  };
}

export const GovernanceBody = {
  type: 'object',
  apiName: 'GovernanceBody',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'governanceBodyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GovernanceBody',
  },
} satisfies GovernanceBody & { internalDoNotUseMetadata: { rid: string } } as GovernanceBody;
