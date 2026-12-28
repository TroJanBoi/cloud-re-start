import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const preventionSystemHardening: Lesson = {
  slug: "prevention-system-hardening",
  title: "Prevention: System Hardening",
  summary: "ลดช่องที่ใช้โจมตีเครื่อง ด้วย baseline, การปิดบริการที่ไม่ใช้, patch และการอบรมคน",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076613",
  sections: [
    {
      id: "idea",
      title: "เปิดน้อย เสี่ยงน้อย",
      body: (
        <>
          <p>
            System hardening คือการลดช่องที่ใช้โจมตีเครื่องได้ เรียกช่องทั้งหมดรวมกันว่า <strong>attack surface</strong>{" "}
            ระบบที่เพิ่งติดตั้งมักเปิดบริการเผื่อไว้ให้ใช้ง่าย จึงยังไม่ปลอดภัยพอ เราต้องปิดเอง
          </p>
          <p>
            ทำได้กับ desktop, server, มือถือ และ application แต่ต้องหาจุดพอดี ถ้าเข้มจนทำงานไม่ได้ คนจะหาทางเลี่ยง
            และกลายเป็นช่องใหม่ที่เรามองไม่เห็น
          </p>
          <DefinitionGrid
            items={[
              { term: "Authentication", description: "คุณคือใคร" },
              { term: "Authorization", description: "คุณทำอะไรได้" },
              { term: "Accounting", description: "คุณทำอะไรไปแล้วบ้าง" },
            ]}
          />
          <p>
            ก่อนถึงเรื่องซอฟต์แวร์ ต้องคุมตัวเครื่องให้ได้ก่อน เช่น ห้องที่ล็อก กล้อง และเครื่องสแกนนิ้ว
            ถ้าคนแปลกหน้าถอดดิสก์ออกไปได้ การตั้งค่าในเครื่องก็ช่วยได้จำกัด บน AWS ส่วนนี้ AWS ดูแลให้
          </p>
        </>
      ),
    },
    {
      id: "baseline",
      title: "Baseline คือภาพของเครื่องที่ปกติ",
      body: (
        <>
          <p>
            Security baseline บอกว่าเครื่องที่ถูกต้องหน้าตาเป็นอย่างไร เช่น เปิดบริการอะไร port ไหน และลงโปรแกรมอะไร
            ถ้าเครื่อง 4 เครื่องควรเหมือนกันแต่เครื่องหนึ่งต่างออกไป เราจะรู้ทันทีว่าต้องไปดูเครื่องไหน
          </p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>มี baseline น้อยแบบ เช่น web server หนึ่งแบบ จะดูแลง่ายกว่าให้แต่ละเครื่องต่างกันหมด</li>
            <li>แก้ระบบแล้วต้องแก้เอกสารตาม</li>
            <li>บน AWS เก็บ baseline เป็น AMI ที่ตั้งค่าแล้ว และใช้ AWS Config เฝ้าดูว่ามีอะไรเพี้ยนไป</li>
          </ul>
        </>
      ),
    },
    {
      id: "how",
      title: "สามวิธีหลัก",
      body: (
        <>
          <DetailExplorer
            items={[
              {
                name: "ปิดบริการที่ไม่ใช้",
                summary: "โปรแกรมที่ไม่ได้ทำงาน โจมตีไม่ได้",
                points: [
                  "บริการหนึ่งตัวคือทางเข้าหนึ่งทาง และต้องตาม patch อีกหนึ่งอย่าง",
                  "ตัวอย่างคือ DNS server ที่ตอบคำถามให้ใครก็ได้ อาจถูกยืมไปใช้ถล่มคนอื่น",
                ],
              },
              {
                name: "Group policy",
                summary: "ตั้งค่าจากที่เดียวแล้วมีผลทุกเครื่อง",
                points: ["คนทั่วไปได้ค่าชุดหนึ่ง ผู้ดูแลได้อีกชุด", "ลดการตั้งค่าพลาดทีละเครื่อง"],
              },
              {
                name: "ลง patch",
                summary: "แก้ช่องโหว่ที่คนรู้กันแล้ว",
                points: [
                  "หลังประกาศ patch คนร้ายก็รู้ช่องโหว่เดียวกัน จึงต้องลงให้เร็ว",
                  "ลองในเครื่องทดสอบก่อน แล้วค่อยลงเครื่องจริง",
                  "Patch Manager ใน AWS Systems Manager ช่วยลงให้หลายเครื่องตามตารางเวลา",
                ],
              },
            ]}
          />
          <CodeBlock
            label="ดูและปิดบริการบน Linux"
            code={`# บริการอะไรทำงานอยู่
systemctl list-units --type=service --state=running

# โปรแกรมไหนเปิด port รออยู่
sudo ss -tulpn

# หยุดเดี๋ยวนี้ และไม่ให้เปิดเองตอนบูต
sudo systemctl disable --now cups`}
          />
          <Note title="ศัพท์เรื่อง patch">
            Hotfix แก้ปัญหาเฉพาะจุดแบบเร่งด่วน patch แก้ช่องโหว่หรือข้อผิดพลาด ส่วน service pack คือการรวมหลายตัวมาในชุดเดียว
          </Note>
        </>
      ),
    },
    {
      id: "checklist",
      title: "รายการตรวจตามชนิดของเครื่อง",
      body: (
        <>
          <DataTable
            caption="สิ่งที่ควรทำ แยกตามเครื่อง"
            head={["เครื่อง", "ควรทำ"]}
            rows={[
              ["Client", "เปิด antivirus และ firewall ลงโปรแกรมเท่าที่ใช้ คุม USB และการดาวน์โหลด"],
              ["Server", "หนึ่งเครื่องหนึ่งหน้าที่ เข้ารหัส ตั้งแจ้งเตือน และจำกัดคนที่เป็น admin"],
              ["Application", "ลง patch ของ library ด้วย เก็บรหัสผ่านให้ถูกวิธี และใช้ application firewall"],
              ["FTP server", "ปิด anonymous จำกัด IP และพื้นที่ หรือเปลี่ยนไปใช้ SFTP"],
              ["Directory server", "วางไว้ชั้นในสุด ห้ามส่งรหัสแบบไม่เข้ารหัส และใช้การยืนยันตัวที่แข็งแรง"],
              ["DHCP server", "เปิด port security เฝ้าดู และแยกหน้าที่ออกจากบริการอื่น"],
              ["DNS server", "ใช้ DNSSEC และป้องกันการยัดคำตอบปลอมลง cache"],
            ]}
          />
          <p>
            <strong>Pharming</strong> คือการพาไปเว็บปลอมทั้งที่พิมพ์ชื่อเว็บถูก เช่น แก้คำตอบของ DNS
            ต่างจาก phishing ที่ต้องหลอกให้กดลิงก์
          </p>
          <p>
            มือถือของพนักงานใช้ <strong>mobile device management (MDM)</strong> บังคับกติกา เช่น ต้องล็อกจอ และลบข้อมูลจากไกล ๆ ได้
            จำเป็นมากเมื่อให้คนใช้เครื่องส่วนตัวทำงาน
          </p>
        </>
      ),
    },
    {
      id: "people",
      title: "คนคือด่านที่ถูกหลอกได้",
      body: (
        <>
          <p>Social engineering ข้ามเครื่องมือทั้งหมดด้วยการหลอกคน การอบรมจึงเป็นการป้องกันที่ได้ผลที่สุดสำหรับเรื่องนี้</p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>มีนโยบายก่อน แล้วอบรมตามนโยบาย และบังคับใช้จริง</li>
            <li>ผู้บริหารต้องทำตามด้วย ถ้ามีข้อยกเว้นให้คนตำแหน่งสูง คนร้ายก็จะปลอมเป็นคนนั้น</li>
            <li>ทำให้การถามคนที่ไม่ติดบัตรเป็นเรื่องปกติ ไม่ใช่เรื่องเสียมารยาท</li>
            <li>ให้คนกล้าแจ้งเมื่อเผลอกดลิงก์ ยิ่งรู้เร็วยิ่งแก้ทัน</li>
          </ul>
          <p>Social media ก็เป็นแหล่งข้อมูลของคนร้าย ตำแหน่งงาน ชื่อหัวหน้า หรือรูปบัตรพนักงาน ช่วยให้เรื่องที่แต่งน่าเชื่อขึ้น</p>
        </>
      ),
    },
    {
      id: "aws",
      title: "เครื่องมือบน AWS",
      body: (
        <>
          <DataTable
            caption="บริการที่ช่วยเรื่อง hardening"
            head={["บริการ", "ทำอะไร"]}
            rows={[
              ["AWS Trusted Advisor", "ตรวจบัญชีเทียบกับ best practice แล้วแนะนำ"],
              ["Amazon GuardDuty", "หาพฤติกรรมน่าสงสัยจาก log"],
              ["AWS Shield", "ป้องกัน DDoS"],
              ["AWS CloudTrail", "บันทึกว่าใครเรียก API อะไร"],
            ]}
          />
          <FlowFigure
            nodes={[
              { name: "CloudTrail", detail: "บันทึกการกระทำ" },
              { name: "GuardDuty", detail: "พบว่ามาจาก IP อันตราย" },
              { name: "EventBridge", detail: "ส่งเหตุการณ์ต่อ" },
              { name: "Lambda", detail: "ตอบโต้อัตโนมัติ เช่น กักเครื่อง" },
              { name: "Security Hub", detail: "รวมผลไว้สืบต่อ" },
            ]}
            caption="ตัวอย่างการต่อบริการให้ตรวจจับและตอบโต้เอง"
          />
        </>
      ),
    },
  ],
  takeaways: [
    "Hardening คือการลด attack surface แต่ต้องยังทำงานได้สะดวก",
    "Baseline ทำให้รู้ว่าเครื่องไหนผิดปกติ",
    "ปิดบริการที่ไม่ใช้ คุมค่าจากส่วนกลาง และลง patch สม่ำเสมอ",
    "การอบรมคือการป้องกัน social engineering ที่สำคัญที่สุด",
  ],
  selfCheck: [
    { question: "ไม่มี baseline แล้วเกิดปัญหาอะไร", answer: "แยกไม่ออกว่าสิ่งที่เห็นผิดปกติหรือเป็นแบบนี้มาแต่แรก จึงตรวจจับการเปลี่ยนแปลงไม่ได้" },
    { question: "ทำไมไม่ลง patch บน production ทันทีโดยไม่ทดสอบ", answer: "Patch อาจทำให้โปรแกรมบางตัวพัง ควรทดสอบก่อนแต่ต้องเร็ว เพราะช่องโหว่เปิดเผยแล้ว" },
    { question: "Server เดียวเป็นทั้ง web, database และ DNS มีข้อเสียด้านความปลอดภัยอย่างไร", answer: "เจาะบริการใดได้ก็ได้ทั้งเครื่อง และต้องเปิด port มากขึ้น แยกหน้าที่ช่วยจำกัดความเสียหาย" },
    { question: "GuardDuty กับ Trusted Advisor ต่างกันอย่างไร", answer: "GuardDuty หาพฤติกรรมที่น่าสงสัยซึ่งกำลังเกิด ส่วน Trusted Advisor ตรวจการตั้งค่าว่าตรงกับ best practice ไหม" },
  ],
};
