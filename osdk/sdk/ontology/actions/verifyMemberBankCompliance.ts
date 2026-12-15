import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyMemberBankCompliance {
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastReviewDate: {
      displayName: 'LastReviewDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberBankId: {
      displayName: 'MemberBankId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    obligationDescription: {
      displayName: 'ObligationDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    obligationId: {
      displayName: 'ObligationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewFrequency: {
      displayName: 'ReviewFrequency';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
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
   * Record a compliance verification outcome for a member bank against a specific obligation, updating the isCompliant flag.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastReviewDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberBankId?: ActionParam.PrimitiveType<'string'> | null;

    readonly obligationDescription: ActionParam.PrimitiveType<'string'>;

    readonly obligationId: ActionParam.PrimitiveType<'string'>;

    readonly reviewFrequency: ActionParam.PrimitiveType<'integer'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a compliance verification outcome for a member bank against a specific obligation, updating the isCompliant flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyMemberBankCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyMemberBankCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a compliance verification outcome for a member bank against a specific obligation, updating the isCompliant flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewDate]
 * @param {ActionParam.PrimitiveType<"string">} [memberBankId]
 * @param {ActionParam.PrimitiveType<"string">} obligationDescription
 * @param {ActionParam.PrimitiveType<"string">} obligationId
 * @param {ActionParam.PrimitiveType<"integer">} reviewFrequency
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"string">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyMemberBankCompliance extends ActionDefinition<verifyMemberBankCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyMemberBankCompliance';
    description: 'Record a compliance verification outcome for a member bank against a specific obligation, updating the isCompliant flag.';
    displayName: 'Verify Member Bank Compliance';
    modifiedEntities: {
      ComplianceObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyMemberBankCompliance.ParamsDefinition;
    rid: 'ri.action.verify-member-bank-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-member-bank-compliance';

    signatures: verifyMemberBankCompliance.Signatures;
  };
  apiName: 'verifyMemberBankCompliance';
  type: 'action';
  unsanitizedApiName: 'verify-member-bank-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyMemberBankCompliance: verifyMemberBankCompliance = {
  apiName: 'verifyMemberBankCompliance',
  type: 'action',
  unsanitizedApiName: 'verify-member-bank-compliance',
  osdkMetadata: $osdkMetadata,
};
