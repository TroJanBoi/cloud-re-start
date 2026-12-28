import type { CourseModule } from "../types";
import { acceptableUsePolicyExample } from "./acceptable-use-policy-example";
import { amazonCertificateManagerDemonstration } from "./amazon-certificate-manager-demonstration";
import { analysis } from "./analysis";
import { awsCloudtrail } from "./aws-cloudtrail";
import { awsComplianceProgram } from "./aws-compliance-program";
import { awsConfig } from "./aws-config";
import { awsSecurityResources } from "./aws-security-resources";
import { awsTrustedAdvisor } from "./aws-trusted-advisor";
import { detection } from "./detection";
import { introductionToSecurity } from "./introduction-to-security";
import { preventionAwsIam } from "./prevention-aws-identity-and-access-management";
import { preventionDataSecurity } from "./prevention-data-security";
import { preventionIdentityManagement } from "./prevention-identity-management";
import { preventionNetworkHardening } from "./prevention-network-hardening";
import { preventionPublicKeyInfrastructure } from "./prevention-public-key-infrastructure";
import { preventionSystemHardening } from "./prevention-system-hardening";
import { response } from "./response";
import { securityBestPractices } from "./security-best-practices";
import { securityLifeCyclePrevention } from "./security-life-cycle-prevention";

export const security: CourseModule = {
  slug: "security",
  title: "Security",
  description:
    "ปกป้องระบบตามวงจร prevention, detection, response และ analysis พร้อมบริการของ AWS ที่ใช้ในแต่ละขั้น",
  lessons: [
    introductionToSecurity,
    acceptableUsePolicyExample,
    securityLifeCyclePrevention,
    preventionNetworkHardening,
    preventionSystemHardening,
    preventionDataSecurity,
    preventionPublicKeyInfrastructure,
    amazonCertificateManagerDemonstration,
    preventionIdentityManagement,
    preventionAwsIam,
    detection,
    awsCloudtrail,
    awsConfig,
    response,
    analysis,
    awsTrustedAdvisor,
    securityBestPractices,
    awsComplianceProgram,
    awsSecurityResources,
  ],
};
