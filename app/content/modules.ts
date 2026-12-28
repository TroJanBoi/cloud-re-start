import { cloudFoundations } from "./cloud-foundations";
import { linux } from "./linux";
import { networking } from "./networking";
import { security } from "./security";
import type { CourseModule } from "./types";

/** module ที่มีในคอร์สแต่ยังไม่ได้เขียนสรุป */
function planned(slug: string, title: string): CourseModule {
  return { slug, title, lessons: [] };
}

/** เรียงตามลำดับใน Canvas */
export const modules: CourseModule[] = [
  cloudFoundations,
  linux,
  networking,
  security,
  planned("python-programming", "Python Programming"),
  planned("databases", "Databases"),
  planned("aws-architecture", "AWS Architecture"),
  planned("systems-operations", "Systems Operations"),
  planned("tooling-and-automation", "Tooling and Automation"),
  planned("servers", "Servers"),
  planned("scaling-and-name-resolution", "Scaling and Name Resolution"),
  planned("serverless-and-containers", "Serverless and Containers"),
  planned("aws-database-services", "AWS Database Services"),
  planned("aws-networking-services", "AWS Networking Services"),
  planned("storage-and-archiving", "Storage and Archiving"),
  planned("monitoring-and-security", "Monitoring and Security"),
  planned("managing-resource-consumption", "Managing Resource Consumption"),
  planned(
    "automated-and-repeatable-deployments",
    "Automated and Repeatable Deployments",
  ),
  planned(
    "machine-learning-and-generative-ai",
    "AWS Machine Learning And Generative AI",
  ),
  planned("exam-prep", "Exam Prep"),
  planned("professional-skills", "Professional Skills"),
];
