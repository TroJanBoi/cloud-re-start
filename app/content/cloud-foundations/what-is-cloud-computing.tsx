import { LayerExplorer } from "@/components/diagrams/layer-explorer";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const whatIsCloudComputing: Lesson = {
  slug: "what-is-cloud-computing",
  title: "What Is Cloud Computing?",
  summary:
    "Cloud คืออะไร ต่างจากการซื้อเครื่องเองอย่างไร และเลือกใช้ได้กี่แบบ",
  sourceUrl:
    "https://awsrestart.instructure.com/courses/4839/modules/items/3076520",
  sections: [
    {
      id: "definition",
      title: "Cloud computing คืออะไร",
      body: (
        <>
          <p>
            คือการใช้ทรัพยากรไอที เช่น เครื่องประมวลผล ฐานข้อมูล ที่เก็บข้อมูล
            และ application ผ่านอินเทอร์เน็ต โดยมีคำสำคัญสองคำ
          </p>
          <DefinitionGrid
            items={[
              {
                term: "On-demand",
                description: "ต้องการเมื่อไรก็เปิดใช้ได้เมื่อนั้น",
              },
              {
                term: "Pay-as-you-go",
                description: "จ่ายตามที่ใช้ ไม่ต้องซื้อเครื่องล่วงหน้า",
              },
            ]}
          />
          <p>
            พูดง่าย ๆ คือใช้คอมพิวเตอร์ที่ตั้งอยู่ที่อื่น เวลาใช้ AWS
            เราก็ใช้เครื่องใน data center ของ AWS ที่กระจายอยู่ทั่วโลก
            แล้วเลือกบริการต่าง ๆ มาประกอบกันเป็นระบบของเรา
          </p>
        </>
      ),
    },
    {
      id: "hardware-to-software",
      title: "จาก hardware สู่ software",
      body: (
        <>
          <p>
            แบบเดิมมองโครงสร้างพื้นฐานเป็น <strong>hardware</strong>{" "}
            ที่ต้องซื้อและติดตั้ง ส่วน cloud ให้มองเป็น{" "}
            <strong>software</strong> ที่สร้าง ปรับ และลบทิ้งได้เร็ว
          </p>
          <DataTable
            caption="เปรียบเทียบแบบเดิมกับ cloud"
            head={["", "แบบเดิม", "Cloud"]}
            rows={[
              ["เริ่มต้น", "ซื้อเครื่อง หาที่ตั้ง และจ้างคนดูแล", "เลือกสิ่งที่ต้องใช้ พร้อมในไม่กี่นาที"],
              ["ขนาดระบบ", "เดาช่วงที่คนใช้มากที่สุดไว้ก่อน", "เพิ่มและลดตามการใช้งานจริง"],
              ["เมื่อความต้องการเปลี่ยน", "เสียทั้งเวลา แรง และเงิน", "ปรับได้เร็วและถูกกว่า"],
            ]}
          />
          <Note title="ปัญหาของการเดา">
            เดามากไปก็จ่ายค่าเครื่องที่ไม่ได้ใช้ เดาน้อยไประบบก็รับไม่ไหว
          </Note>
        </>
      ),
    },
    {
      id: "service-models",
      title: "Service model: IaaS, PaaS, SaaS",
      body: (
        <>
          <p>
            แบ่งตามว่าเราควบคุมและรับผิดชอบเองมากแค่ไหน
            เลือกแต่ละแบบเพื่อดูว่าใครดูแลชั้นไหน
          </p>
          <LayerExplorer
            layers={[
              "Applications",
              "Data",
              "Runtime",
              "Middleware",
              "OS",
              "Virtualization",
              "Servers",
              "Storage",
              "Networking",
            ]}
            options={[
              {
                name: "On-premises",
                managedByUs: 9,
                detail: "ไม่ได้ใช้ cloud เราดูแลเองทุกชั้น",
              },
              {
                name: "IaaS",
                managedByUs: 5,
                detail:
                  "Infrastructure as a service: เช่าโครงสร้างพื้นฐาน แล้วดูแลตั้งแต่ OS ขึ้นไปเอง ควบคุมได้มากที่สุดในสามแบบ",
              },
              {
                name: "PaaS",
                managedByUs: 2,
                detail:
                  "Platform as a service: นำ application มารันได้เลย ไม่ต้องอัปเดตหรือ patch OS เอง",
              },
              {
                name: "SaaS",
                managedByUs: 0,
                detail:
                  "Software as a service: ใช้โปรแกรมสำเร็จรูปได้ทันที เช่น Dropbox เราแค่จัดการไฟล์และการใช้งานของตัวเอง",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "deployment-models",
      title: "Deployment model: วางระบบไว้ที่ไหน",
      body: (
        <>
          <DefinitionGrid
            items={[
              {
                term: "Cloud",
                description:
                  "ทุกส่วนของระบบอยู่บน cloud จะสร้างใหม่หรือย้ายมาจากของเดิมก็ได้",
              },
              {
                term: "Hybrid",
                description:
                  "เชื่อม cloud เข้ากับระบบเดิม ส่วนใหญ่คือเครื่องใน data center ขององค์กร",
              },
              {
                term: "Private (on-premises)",
                description:
                  "รัน cloud ใน data center ของตัวเอง ได้ทรัพยากรที่ไม่แบ่งกับใคร",
              },
            ]}
          />
          <Note title="ทำไมบางองค์กรยังเลือก private">
            เพราะต้องทำตามข้อกำหนด (compliance) บางอย่าง
            แม้จะไม่ได้ข้อดีของ cloud ครบทุกข้อ
          </Note>
        </>
      ),
    },
    {
      id: "cloud-vs-on-premises",
      title: "Cloud เทียบกับ on-premises",
      body: (
        <DataTable
          caption="เปรียบเทียบ cloud กับ on-premises"
          head={["", "Cloud", "On-premises"]}
          rows={[
            ["เงินลงทุนแรกเริ่ม", "ไม่มี", "สูง"],
            ["ค่าใช้จ่ายต่อเนื่อง", "ต่ำ จ่ายตามที่ใช้", "ค่าแรง การ patch และรอบอัปเกรด"],
            ["ความจุ", "ยืดหยุ่น", "ตายตัว"],
            ["ความเร็วในการเริ่ม", "แทบจะทันที", "จัดซื้อและติดตั้งนาน"],
            ["พื้นที่ให้บริการ", "เลือกได้หลาย Region ทั่วโลก", "จำกัดบางพื้นที่"],
            ["ทีมได้ใช้เวลากับ", "การพัฒนาสิ่งใหม่", "การดูแลระบบ"],
          ]}
        />
      ),
    },
    {
      id: "use-cases",
      title: "ใช้ cloud ทำอะไรได้บ้าง",
      body: (
        <ul className="list-disc space-y-2 pl-5 marker:text-accent">
          <li>รัน application และเว็บไซต์ ทั้งแบบ static และ dynamic</li>
          <li>เก็บและสำรองข้อมูล</li>
          <li>ส่งเนื้อหาไปยังผู้ใช้ทั่วโลกด้วยความเร็วสูง</li>
          <li>รันระบบไอทีขององค์กร ทั้งที่ใช้ภายในและให้คนนอกใช้</li>
          <li>ใช้ฐานข้อมูลที่ขยายขนาดได้ ทั้งแบบ relational และ non-relational</li>
        </ul>
      ),
    },
  ],
  takeaways: [
    "Cloud computing คือการใช้ทรัพยากรไอทีผ่านอินเทอร์เน็ตเมื่อต้องการ และจ่ายตามที่ใช้",
    "Cloud ทำให้มองโครงสร้างพื้นฐานเป็น software ที่ปรับเปลี่ยนได้เร็ว",
    "Service model มี 3 แบบ: IaaS, PaaS, SaaS เรียงจากควบคุมเองมากไปน้อย",
    "Deployment model มี 3 แบบ: cloud, hybrid และ private (on-premises)",
  ],
  selfCheck: [
    {
      question: "ทีมอยากเลือกและตั้งค่า OS เอง แต่ไม่อยากซื้อเครื่อง ควรใช้ service model ไหน",
      answer:
        "IaaS เพราะผู้ให้บริการดูแลเครื่องและ virtualization ให้ ส่วนเราดูแลตั้งแต่ OS ขึ้นไป",
    },
    {
      question: "PaaS กับ SaaS ต่างกันอย่างไร",
      answer:
        "PaaS เรานำ application ของตัวเองมารันและยังดูแล application กับข้อมูลเอง ส่วน SaaS เป็นโปรแกรมสำเร็จรูปที่ผู้ให้บริการดูแลทั้งหมด",
    },
    {
      question: "บริษัทย้ายหน้าเว็บขึ้น AWS แต่ยังเก็บฐานข้อมูลไว้ในสำนักงาน จัดเป็น deployment model ไหน",
      answer: "Hybrid เพราะเชื่อมส่วนที่อยู่บน cloud กับระบบเดิมที่อยู่ในองค์กร",
    },
    {
      question: "ร้านค้าออนไลน์มีคนเข้ามากเฉพาะช่วงลดราคา cloud ช่วยประหยัดได้อย่างไร",
      answer:
        "เพิ่มเครื่องเฉพาะช่วงที่คนเข้ามากแล้วลดลงเมื่อจบ จึงไม่ต้องซื้อเครื่องเผื่อช่วงสูงสุดไว้ทั้งปี",
    },
  ],
};
