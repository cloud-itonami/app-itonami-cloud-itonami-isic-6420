export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6420" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-642-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.holdingcompanystructure" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6420" as const;
export const ONTOLOGY_DISPLAY_NAME = "Holding Company Structure Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 6420 holding-company operations covering subsidiary equity intake, ownership disclosure, beneficial-ownership verification, distribution disbursement, and ownership-structure c" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/holding-company-structure-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SubsidiaryEquityPosition": "entityId",
  "OwnershipStructureDisclosure": "entityId",
  "BeneficialOwnershipVerification": "entityId",
  "DistributionDisbursement": "entityId",
  "OwnershipStructureChange": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-subsidiary-equity-position": {
    "objectType": "SubsidiaryEquityPosition",
    "primaryKey": "entityId"
  },
  "file-ownership-structure-disclosure": {
    "objectType": "OwnershipStructureDisclosure",
    "primaryKey": "entityId"
  },
  "perform-beneficial-ownership-screening": {
    "objectType": "BeneficialOwnershipVerification",
    "primaryKey": "entityId"
  },
  "approve-distribution-disbursement": {
    "objectType": "DistributionDisbursement",
    "primaryKey": "entityId"
  },
  "record-ownership-structure-change": {
    "objectType": "OwnershipStructureChange",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
