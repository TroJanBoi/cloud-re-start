import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const securityBestPractices: Lesson = {
  slug: "security-best-practices",
  title: "Security Best Practices",
  summary: "เปิด AWS account ใหม่แล้วทำสี่อย่างนี้ก่อน เลิกใช้ root เปิด MFA เปิด CloudTrail และดูค่าใช้จ่าย",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076641",
  sections: [
    {
      id: "overview",
      title: "สี่อย่างแรกของ account ใหม่",
      body: (
        <>
          <FlowFigure
            nodes={[
              { name: "1. เลิกใช้ root", detail: "สร้างผู้ดูแลแยก" },
              { name: "2. เปิด MFA", detail: "ทุกคนที่ login ได้" },
              { name: "3. เปิด CloudTrail", detail: "มี log ตั้งแต่วันแรก" },
              { name: "4. ดูค่าใช้จ่าย", detail: "รายงานและ budget" },
            ]}
            caption="ใช้เวลาไม่นาน แต่กันปัญหาใหญ่ได้มาก"
          />
          <p>
            ทั้งหมดนี้เป็นหน้าที่ของเราตาม shared responsibility model AWS ดูแลตัว cloud แต่ไม่ได้ล็อก account ให้เรา
          </p>
        </>
      ),
    },
    {
      id: "root",
      title: "1. เลิกใช้ root",
      body: (
        <>
          <p>Root ทำได้ทุกอย่างและจำกัดสิทธิ์ไม่ได้ จึงเหมือนกุญแจผีของทั้งตึก ใช้เปิดครั้งแรกแล้วเก็บเข้าตู้นิรภัย</p>
          <StepList
            steps={[
              { title: "สร้างผู้ดูแล", detail: "ตามสไลด์คือสร้าง IAM user ให้ตัวเอง ปัจจุบัน AWS แนะนำให้ใช้ IAM Identity Center" },
              { title: "สร้าง group ที่มีสิทธิ์ administrator", detail: "แล้วใส่ user เข้าไป" },
              { title: "Login ด้วยตัวตนใหม่", detail: "ลองให้แน่ใจว่าทำงานได้ก่อนเลิกใช้ root" },
              { title: "ลบ access key ของ root", detail: "ตรวจก่อนว่าไม่มีโปรแกรมไหนใช้อยู่" },
              { title: "เก็บรหัส root ไว้ในที่ปลอดภัย", detail: "Root ลบทิ้งไม่ได้ ทำได้แค่เก็บให้ดี" },
            ]}
          />
          <p>งานเหล่านี้ยังต้องใช้ root</p>
          <DetailExplorer
            items={[
              { name: "ตัว account", summary: "เปลี่ยนสิ่งที่ผูกกับเจ้าของ", points: ["เปลี่ยนอีเมล รหัสผ่าน และ access key ของ root", "ปิด account"] },
              { name: "กู้สิทธิ์", summary: "เมื่อผู้ดูแลล็อกตัวเองอยู่ข้างนอก", points: ["ผู้ดูแลคนเดียวเผลอลบสิทธิ์ตัวเอง ให้ root คืนสิทธิ์", "แก้ S3 bucket policy ที่ปฏิเสธทุกคน"] },
              { name: "Billing", summary: "งานด้านการเงินบางอย่าง", points: ["เปิดให้ IAM เข้าหน้า Billing", "ดูใบแจ้งภาษีบางประเภท", "สมัครเป็นผู้ขายใน Reserved Instance Marketplace"] },
              { name: "S3", summary: "ตั้งค่าที่ต้องยืนยันตัวพิเศษ", points: ["เปิด MFA delete ให้ bucket"] },
            ]}
          />
          <Note title="รายการนี้เปลี่ยนได้">
            สไลด์นับการเปลี่ยน support plan ด้วย แต่ตอนนี้ให้สิทธิ์ผ่าน IAM ทำแทนได้
            ก่อนหยิบ root มาใช้ให้เช็กหน้า Tasks that require root user credentials ในคู่มือ IAM
          </Note>
        </>
      ),
    },
    {
      id: "mfa",
      title: "2. เปิด MFA",
      body: (
        <>
          <p>
            รหัสผ่านหลุดได้จาก phishing หรือจากเว็บอื่นที่ใช้รหัสซ้ำกัน MFA ทำให้คนร้ายที่รู้แค่รหัสยังเข้าไม่ได้
            ปัจจุบัน AWS บังคับให้ root เปิด MFA แล้ว
          </p>
          <DataTable
            caption="เลือก MFA แบบไหน"
            head={["แบบ", "จุดเด่น", "ข้อควรระวัง"]}
            rows={[
              ["Passkey หรือ security key", "กัน phishing ได้ แนะนำที่สุด", "ควรมีสำรองอีกตัว"],
              ["แอปบนมือถือ", "ฟรีและเริ่มได้ทันที", "เปลี่ยนเครื่องแล้วต้องย้าย และหลอกให้บอกรหัสได้"],
            ]}
          />
          <p>
            ใช้ MFA คุม API ได้ด้วย โดยเขียนเงื่อนไข <code>aws:MultiFactorAuthPresent</code> ใน policy
            เช่น ลบ database ได้เฉพาะตอนที่ login ด้วย MFA
          </p>
        </>
      ),
    },
    {
      id: "cloudtrail",
      title: "3. เปิด CloudTrail",
      body: (
        <>
          <p>
            Event history มีให้อยู่แล้ว 90 วัน แต่สร้าง trail ไว้ตั้งแต่ต้นเพื่อเก็บนานกว่านั้น
            สืบเหตุที่เกิดเมื่อสี่เดือนก่อนไม่ได้ถ้าไม่ได้เก็บไว้
          </p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>ใช้กับทุก Region รวมถึง Region ที่ยังไม่ได้ใช้</li>
            <li>ส่งเข้า S3 bucket ที่จำกัดคนเข้าถึง</li>
            <li>เปิดการตรวจว่า log ถูกแก้หรือไม่</li>
          </ul>
        </>
      ),
    },
    {
      id: "billing",
      title: "4. ดูค่าใช้จ่าย",
      body: (
        <>
          <p>
            บิลที่พุ่งขึ้นผิดปกติมักเป็นสัญญาณแรกว่า account ถูกยึด คนร้ายชอบเปิดเครื่องใหญ่จำนวนมากไปขุดเหรียญ
          </p>
          <DataTable
            caption="เครื่องมือด้านค่าใช้จ่าย"
            head={["เครื่องมือ", "ใช้เมื่อ"]}
            rows={[
              ["AWS Budgets", "อยากได้อีเมลเตือนเมื่อเกินวงเงิน เริ่มจากตัวนี้"],
              ["AWS Cost Explorer", "อยากดูกราฟว่าเงินไปกับบริการไหน"],
              ["AWS Cost and Usage Report", "อยากได้ข้อมูลละเอียดระดับชั่วโมงหรือวันลง S3 ไปวิเคราะห์ต่อ"],
            ]}
          />
          <p>
            รายงานตัวสุดท้ายมีรุ่นใหม่ชื่อ CUR 2.0 สร้างผ่าน AWS Data Exports
            และเพราะบอกได้ว่าเรามีระบบอะไรบ้าง จึงควรจำกัดคนที่เปิด bucket ได้
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "ใช้ root เท่าที่จำเป็น เปิด MFA และไม่มี access key",
    "ให้แต่ละคนมีตัวตนของตัวเอง",
    "เปิด CloudTrail ทุก Region ตั้งแต่วันแรก",
    "ค่าใช้จ่ายที่ผิดปกติเป็นสัญญาณด้านความปลอดภัยด้วย",
  ],
  selfCheck: [
    { question: "ทำงานคนเดียวใน account ส่วนตัว ใช้ root ไปเลยได้ไหม", answer: "ไม่ควร ถ้า credential หลุดจะเสียทั้ง account และจำกัดสิทธิ์ไม่ได้ ใช้ผู้ดูแลแยกจะปิดหรือลดสิทธิ์ได้" },
    { question: "ทำไมต้องเปิด CloudTrail ใน Region ที่ไม่ได้ใช้", answer: "คนร้ายมักเลือก Region ที่ไม่มีคนดู ถ้าไม่มี log จะไม่รู้ว่าเกิดอะไรขึ้น" },
    { question: "ลบ root user ทิ้งเพื่อความปลอดภัยได้ไหม", answer: "ไม่ได้ ทุก account ต้องมี root ทำได้แค่เปิด MFA ลบ access key และเก็บรหัสให้ดี" },
  ],
};
