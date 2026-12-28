import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const awsSecurityResources: Lesson = {
  slug: "aws-security-resources",
  title: "AWS Security Resources",
  summary: "มีปัญหาแล้วถามใคร หาข่าวช่องโหว่จากไหน และ support plan ปัจจุบันมีอะไรบ้าง",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076645",
  sections: [
    {
      id: "who",
      title: "ใครช่วยเรื่องอะไร",
      body: (
        <>
          <DetailExplorer
            items={[
              { name: "Account team", summary: "จุดติดต่อแรกของลูกค้าองค์กร", points: ["ช่วยวางแผนการย้ายขึ้น cloud", "พาไปหาทีมที่ตรงกับปัญหา"] },
              { name: "AWS Support", summary: "ช่วยแก้ปัญหาทางเทคนิค", points: ["ระดับความช่วยเหลือขึ้นกับ support plan"] },
              { name: "Professional Services", summary: "ทีมที่ปรึกษาของ AWS เอง", points: ["ช่วยโครงการใหญ่ เช่น ออกแบบระบบความปลอดภัยให้ผ่านข้อกำหนด"] },
              {
                name: "AWS Partner Network",
                summary: "บริษัทภายนอกที่ AWS รับรอง",
                points: [
                  { term: "กลุ่มที่ปรึกษา", description: "ช่วยติดตั้ง ดูแล และเขียนนโยบาย" },
                  { term: "กลุ่มเทคโนโลยี", description: "ขายซอฟต์แวร์ที่ทำงานบน AWS" },
                ],
              },
              { name: "ชุมชน", summary: "ถามคนอื่นและอ่านเอง", points: ["AWS re:Post คือเว็บถามตอบ", "AWS Knowledge Center รวมวิธีแก้ปัญหาที่พบบ่อย"] },
            ]}
          />
        </>
      ),
    },
    {
      id: "support",
      title: "Support plan",
      body: (
        <>
          <p>ทุก account ได้ Basic ฟรี คือติดต่อเรื่องบิล อ่านเอกสารและชุมชน Trusted Advisor บางข้อ และ AWS Health Dashboard</p>
          <DataTable
            caption="Plan ที่เสียเงินในสไลด์"
            head={["Plan", "เหมาะกับ", "ตอบเร็วสุด"]}
            rows={[
              ["Developer", "ทดลองและพัฒนา ติดต่อทางอีเมลในเวลาทำการ", "12 ชั่วโมง เมื่อระบบมีปัญหา"],
              ["Business", "ระบบที่ใช้จริง ติดต่อได้ 24 ชั่วโมง", "1 ชั่วโมง เมื่อระบบจริงล่ม"],
              ["Enterprise", "ระบบที่ธุรกิจหยุดไม่ได้ มี technical account manager", "15 นาที เมื่อระบบสำคัญล่ม"],
            ]}
          />
          <DataTable
            caption="Plan ปัจจุบัน"
            head={["Plan", "ตอบเร็วสุดเมื่อวิกฤต"]}
            rows={[
              ["Business Support+", "30 นาที"],
              ["Enterprise Support", "15 นาที"],
              ["Unified Operations", "5 นาที"],
            ]}
          />
          <Note title="ชื่อ plan เปลี่ยนแล้ว">
            Developer, Business และ Enterprise On-Ramp ปิดรับลูกค้าใหม่ไปแล้ว และสิ้นสุดวันที่ 1 มกราคม 2027 ถ้า KC
            ถามสาม plan ให้ตอบตามสไลด์ คือ Developer, Business และ Enterprise
          </Note>
        </>
      ),
    },
    {
      id: "news",
      title: "ตามข่าวช่องโหว่",
      body: (
        <>
          <DataTable
            caption="แหล่งข่าวที่ควรติดตาม"
            head={["แหล่ง", "มีอะไร"]}
            rows={[
              ["AWS Security Bulletins", "ประกาศช่องโหว่ที่กระทบบริการของ AWS และสิ่งที่เราต้องทำ"],
              ["AWS Health Dashboard", "เหตุการณ์ที่กระทบทรัพยากรใน account ของเราโดยตรง"],
              ["AWS Security Blog", "วิธีใช้และตัวอย่างการตั้งค่า"],
              ["CVE", "ทะเบียนช่องโหว่ของซอฟต์แวร์ทุกยี่ห้อ"],
            ]}
          />
          <FlowFigure
            nodes={[
              { name: "มีประกาศใหม่", detail: "จาก Security Bulletins หรือ CVE" },
              { name: "เราใช้ไหม", detail: "ดูจากรายการ asset" },
              { name: "รุนแรงแค่ไหน", detail: "เปิดสู่ internet หรือเปล่า" },
              { name: "ลง patch", detail: "แล้วตรวจซ้ำ" },
            ]}
            caption="ข่าวมีประโยชน์เมื่อรู้ว่าเรามีอะไรอยู่บ้าง"
          />
        </>
      ),
    },
    {
      id: "audit",
      title: "สำหรับคนสายตรวจสอบ",
      body: (
        <>
          <p>
            AWS มีเส้นทางการเรียนสำหรับผู้ตรวจสอบ ฝ่ายกฎหมาย และ compliance ชื่อ <strong>Cloud Audit Academy</strong>{" "}
            สอนว่าตรวจระบบบน cloud ต่างจากศูนย์ข้อมูลเดิมอย่างไร และใช้หลักฐานอะไร
            หน้า compliance ของ AWS รวมเอกสารและแบบฝึกไว้ด้วย
          </p>
        </>
      ),
    },
    {
      id: "benefits",
      title: "ข้อดีของ security บน AWS",
      body: (
        <>
          <DataTable
            caption="สี่งานและบริการที่ใช้"
            head={["งาน", "บริการ"]}
            rows={[
              ["Prevent กันไว้ก่อน", "IAM, AWS WAF, AWS KMS"],
              ["Detect ตรวจให้เจอ", "CloudTrail, CloudWatch, GuardDuty"],
              ["Respond ตอบโต้", "EventBridge และ Lambda"],
              ["Remediate แก้ให้ถูก", "AWS Config และ Systems Manager"],
            ]}
          />
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>ขยายระบบได้โดยกฎเดิมยังใช้ได้ เพราะเขียนเป็น policy</li>
            <li>ทำงานซ้ำ ๆ ให้เป็นอัตโนมัติ ลดความผิดพลาดของคน</li>
            <li>ได้โครงสร้างที่ผ่านการตรวจแล้วโดยไม่ต้องสร้างเอง</li>
          </ul>
          <p>
            สไลด์บอกว่า AWS เป็น cloud เดียวที่ผ่านการอนุมัติให้ใช้กับงานลับสุดยอด ตอนนี้ไม่ใช่แล้ว
            Microsoft และ Google ก็ประกาศว่าได้รับอนุมัติระดับ Top Secret ของสหรัฐฯ เช่นกัน
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "Account team ชี้ทาง, Support แก้ปัญหา, Professional Services และ partner ช่วยลงมือทำ",
    "Support plan รุ่นใหม่คือ Business Support+, Enterprise Support และ Unified Operations",
    "ติดตาม AWS Security Bulletins และ AWS Health Dashboard",
  ],
  selfCheck: [
    { question: "มีข่าวช่องโหว่ใน Linux อยากรู้ว่าบริการของ AWS กระทบไหม ดูที่ไหน", answer: "AWS Security Bulletins ซึ่งบอกว่าบริการไหนกระทบและเราต้องทำอะไร" },
    { question: "บริษัทไม่มีคนทำ security แต่ต้องวางระบบให้ผ่านข้อกำหนด ขอใครช่วย", answer: "AWS Professional Services หรือที่ปรึกษาใน AWS Partner Network" },
    { question: "AWS Health Dashboard กับ Security Bulletins ต่างกันอย่างไร", answer: "Health Dashboard บอกเหตุที่กระทบบริการและทรัพยากรของเรา ส่วน Security Bulletins ประกาศช่องโหว่ให้ทุกคน" },
  ],
};
