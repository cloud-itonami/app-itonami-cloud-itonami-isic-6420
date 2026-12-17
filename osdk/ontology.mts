import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objSubsidiaryEquityPosition = defineObject({
  apiName: "SubsidiaryEquityPosition",
  displayName: "Subsidiary Equity Position",
  pluralDisplayName: "Subsidiary Equity Positions",
  description: "A recorded equity stake held by the holding company in a subsidiary entity, including share class, percentage, and acquisition details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subsidiaryName: str(),
    shareClass: str(),
    ownershipPercentage: dbl(),
    acquisitionDate: ts(),
    acquisitionCost: dbl(),
    isPubliclyTraded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOwnershipStructureDisclosure = defineObject({
  apiName: "OwnershipStructureDisclosure",
  displayName: "Ownership Structure Disclosure",
  pluralDisplayName: "Ownership Structure Disclosures",
  description: "A formal disclosure record documenting the full ownership chain and control relationships of the holding company.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disclosureDate: ts(),
    disclosureLevel: str(),
    ultimateBeneficialOwner: str(),
    controlChainDepth: int(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBeneficialOwnershipVerification = defineObject({
  apiName: "BeneficialOwnershipVerification",
  displayName: "Beneficial Ownership Verification",
  pluralDisplayName: "Beneficial Ownership Verifications",
  description: "A screening record that verifies whether identified beneficial owners meet regulatory thresholds and reporting requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationDate: ts(),
    screeningResult: str(),
    thresholdPercentage: dbl(),
    isVerified: bool(),
    reviewerNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistributionDisbursement = defineObject({
  apiName: "DistributionDisbursement",
  displayName: "Distribution Disbursement",
  pluralDisplayName: "Distribution Disbursements",
  description: "A record of dividend or distribution payments made from the holding company to its equity holders.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    disbursementDate: ts(),
    totalAmount: dbl(),
    currencyCode: str(),
    recipientCount: int(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOwnershipStructureChange = defineObject({
  apiName: "OwnershipStructureChange",
  displayName: "Ownership Structure Change",
  pluralDisplayName: "Ownership Structure Changes",
  description: "An event record capturing any change in the ownership structure of the holding company or its subsidiaries.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    changeDate: ts(),
    changeType: str(),
    affectedEntityName: str(),
    previousPercentage: dbl(),
    newPercentage: dbl(),
    requiresFiling: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSubsidiaryEquityPositionBelongsToDisclosure = defineLink({
  apiName: "subsidiaryEquityPositionBelongsToDisclosure",
  one: {
    object: objSubsidiaryEquityPosition,
    metadata: {
      apiName: "equityPositions",
      displayName: "equityPositions",
      pluralDisplayName: "equityPositions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOwnershipStructureDisclosure,
    metadata: {
      apiName: "disclosureRecord",
      displayName: "disclosureRecord",
      pluralDisplayName: "disclosureRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOwnershipStructureDisclosureTriggersVerification = defineLink({
  apiName: "ownershipStructureDisclosureTriggersVerification",
  one: {
    object: objOwnershipStructureDisclosure,
    metadata: {
      apiName: "verificationRecords",
      displayName: "verificationRecords",
      pluralDisplayName: "verificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBeneficialOwnershipVerification,
    metadata: {
      apiName: "disclosureRecord",
      displayName: "disclosureRecord",
      pluralDisplayName: "disclosureRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBeneficialOwnershipVerificationInformsDisburseme = defineLink({
  apiName: "beneficialOwnershipVerificationInformsDisburseme",
  one: {
    object: objBeneficialOwnershipVerification,
    metadata: {
      apiName: "disbursements",
      displayName: "disbursements",
      pluralDisplayName: "disbursements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionDisbursement,
    metadata: {
      apiName: "verificationRecord",
      displayName: "verificationRecord",
      pluralDisplayName: "verificationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOwnershipStructureChangeAffectsEquityPosition = defineLink({
  apiName: "ownershipStructureChangeAffectsEquityPosition",
  one: {
    object: objOwnershipStructureChange,
    metadata: {
      apiName: "affectedPositions",
      displayName: "affectedPositions",
      pluralDisplayName: "affectedPositions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubsidiaryEquityPosition,
    metadata: {
      apiName: "changeRecord",
      displayName: "changeRecord",
      pluralDisplayName: "changeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOwnershipStructureChangeRequiresDisclosure = defineLink({
  apiName: "ownershipStructureChangeRequiresDisclosure",
  one: {
    object: objOwnershipStructureChange,
    metadata: {
      apiName: "requiredDisclosures",
      displayName: "requiredDisclosures",
      pluralDisplayName: "requiredDisclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOwnershipStructureDisclosure,
    metadata: {
      apiName: "changeRecord",
      displayName: "changeRecord",
      pluralDisplayName: "changeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterSubsidiaryEquityPosition = defineCreateObjectAction({
  objectType: objSubsidiaryEquityPosition,
  apiName: "register-subsidiary-equity-position",
  displayName: "Register Subsidiary Equity Position",
  description: "Creates a new subsidiary equity position record with initial ownership details and acquisition data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    subsidiaryName: reqStr(),
    shareClass: reqStr(),
    ownershipPercentage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileOwnershipStructureDisclosure = defineCreateObjectAction({
  objectType: objOwnershipStructureDisclosure,
  apiName: "file-ownership-structure-disclosure",
  displayName: "File Ownership Structure Disclosure",
  description: "Submits a formal ownership structure disclosure record for the holding company.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disclosureDate: reqTs(),
    disclosureLevel: reqStr(),
    ultimateBeneficialOwner: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformBeneficialOwnershipScreening = defineCreateObjectAction({
  objectType: objBeneficialOwnershipVerification,
  apiName: "perform-beneficial-ownership-screening",
  displayName: "Perform Beneficial Ownership Screening",
  description: "Initiates a beneficial ownership verification screening against regulatory thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationDate: reqTs(),
    screeningResult: reqStr(),
    thresholdPercentage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDistributionDisbursement = defineCreateObjectAction({
  objectType: objDistributionDisbursement,
  apiName: "approve-distribution-disbursement",
  displayName: "Approve Distribution Disbursement",
  description: "Approves a pending distribution disbursement for payment to equity holders.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    disbursementDate: reqTs(),
    totalAmount: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordOwnershipStructureChange = defineCreateObjectAction({
  objectType: objOwnershipStructureChange,
  apiName: "record-ownership-structure-change",
  displayName: "Record Ownership Structure Change",
  description: "Logs a new ownership structure change event with before/after percentage details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    changeDate: reqTs(),
    changeType: reqStr(),
    affectedEntityName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
