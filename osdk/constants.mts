export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-6419-jpn-zenginkyo" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-64-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.zenginkyoindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc6419JpnZe" as const;
export const ONTOLOGY_DISPLAY_NAME = "Zenginkyo Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Read-only ontology catalog of the Japanese Bankers Association (全国銀行協会) industry self-regulatory rules, association membership, and compliance governance artifacts aligned to ISIC 6419." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/zenginkyo-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssociationRule": "ruleId",
  "MemberBank": "memberBankId",
  "ComplianceObligation": "obligationId",
  "GovernanceBody": "governanceBodyId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "register-association-rule": {
    "objectType": "AssociationRule",
    "primaryKey": "ruleId"
  },
  "verify-member-bank-compliance": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  },
  "amend-association-rule": {
    "objectType": "AssociationRule",
    "primaryKey": "ruleId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "update-member-bank-status": {
    "objectType": "MemberBank",
    "primaryKey": "memberBankId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
