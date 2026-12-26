import type { CourseModule } from "../types";
import { advantagesOfCloudComputing } from "./advantages-of-cloud-computing";
import { awsEc2Demonstration } from "./aws-ec2-demonstration";
import { awsElasticCompute } from "./aws-elastic-compute";
import { awsInfrastructureOverview } from "./aws-infrastructure-overview";
import { awsPricing } from "./aws-pricing";
import { awsS3 } from "./aws-s3";
import { awsS3Demonstration } from "./aws-s3-demonstration";
import { awsServicesAndCategories } from "./aws-services-and-categories";
import { awsSharedResponsibilityModel } from "./aws-shared-responsibility-model";
import { basicComputingConcepts } from "./basic-computing-concepts";
import { developmentTeamRoles } from "./development-team-roles";
import { introductionToComputing } from "./introduction-to-computing";
import { whatIsAws } from "./what-is-aws";
import { whatIsCloudComputing } from "./what-is-cloud-computing";

export const cloudFoundations: CourseModule = {
  slug: "cloud-foundations",
  title: "Cloud Foundations",
  description:
    "ปูพื้นฐานคอมพิวเตอร์และทีมพัฒนา แล้วทำความรู้จัก cloud กับ AWS ตั้งแต่ราคา โครงสร้าง ความปลอดภัย ไปจนถึง S3 และ EC2",
  lessons: [
    introductionToComputing,
    basicComputingConcepts,
    developmentTeamRoles,
    whatIsCloudComputing,
    advantagesOfCloudComputing,
    whatIsAws,
    awsPricing,
    awsInfrastructureOverview,
    awsServicesAndCategories,
    awsSharedResponsibilityModel,
    awsS3,
    awsS3Demonstration,
    awsElasticCompute,
    awsEc2Demonstration,
  ],
};
