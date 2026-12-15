import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateMemberBankStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    admissionDate: {
      displayName: 'AdmissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    bankName: {
      displayName: 'BankName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bankType: {
      displayName: 'BankType';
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
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    memberBankId: {
      displayName: 'MemberBankId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipStatus: {
      displayName: 'MembershipStatus';
      multiplicity: false;
      nullable: true;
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
   * Change the membership status of a member bank (active, suspended, or withdrawn) and log the transition.
   */
  export interface Params {
    readonly admissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly bankName: ActionParam.PrimitiveType<'string'>;

    readonly bankType: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly memberBankId: ActionParam.PrimitiveType<'string'>;

    readonly membershipStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Change the membership status of a member bank (active, suspended, or withdrawn) and log the transition.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateMemberBankStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateMemberBankStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Change the membership status of a member bank (active, suspended, or withdrawn) and log the transition.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} admissionDate
 * @param {ActionParam.PrimitiveType<"string">} bankName
 * @param {ActionParam.PrimitiveType<"string">} bankType
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [isicCode]
 * @param {ActionParam.PrimitiveType<"string">} memberBankId
 * @param {ActionParam.PrimitiveType<"string">} [membershipStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateMemberBankStatus extends ActionDefinition<updateMemberBankStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMemberBankStatus';
    description: 'Change the membership status of a member bank (active, suspended, or withdrawn) and log the transition.';
    displayName: 'Update Member Bank Status';
    modifiedEntities: {
      MemberBank: {
        created: true;
        modified: false;
      };
    };
    parameters: updateMemberBankStatus.ParamsDefinition;
    rid: 'ri.action.update-member-bank-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-member-bank-status';

    signatures: updateMemberBankStatus.Signatures;
  };
  apiName: 'updateMemberBankStatus';
  type: 'action';
  unsanitizedApiName: 'update-member-bank-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateMemberBankStatus: updateMemberBankStatus = {
  apiName: 'updateMemberBankStatus',
  type: 'action',
  unsanitizedApiName: 'update-member-bank-status',
  osdkMetadata: $osdkMetadata,
};
