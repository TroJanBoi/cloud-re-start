import type { CourseModule } from "../types";
import { additionalNetworkingProtocols } from "./additional-networking-protocols";
import { additionalNetworkingTechnologies } from "./additional-networking-technologies";
import { internetProtocol } from "./internet-protocol";
import { introductionToNetworking } from "./introduction-to-networking";
import { ipSubnetting } from "./ip-subnetting";
import { networkingConcepts } from "./networking-concepts";
import { networkingInTheAwsCloud } from "./networking-in-the-aws-cloud";

export const networking: CourseModule = {
  slug: "networking",
  title: "Networking",
  description:
    "เครื่องคุยกันได้อย่างไร ตั้งแต่ OSI model, IP และ subnet ไปจนถึงสร้างเครือข่ายของตัวเองบน AWS ด้วย Amazon VPC",
  lessons: [
    introductionToNetworking,
    networkingConcepts,
    internetProtocol,
    networkingInTheAwsCloud,
    ipSubnetting,
    additionalNetworkingProtocols,
    additionalNetworkingTechnologies,
  ],
};
