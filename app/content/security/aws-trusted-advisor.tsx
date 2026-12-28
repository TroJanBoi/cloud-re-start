import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const awsTrustedAdvisor: Lesson = {
  slug: "aws-trusted-advisor",
  title: "AWS Trusted Advisor",
  summary: "ที่ปรึกษาอัตโนมัติ ตรวจ account เทียบกับ best practice แล้วบอกว่าควรแก้อะไรก่อน",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076639",
  sections: [
    {
      id: "what",
      title: "ตรวจสุขภาพ account",
      body: (
        <>
          <p>
            Trusted Advisor เหมือนการตรวจสุขภาพประจำปี ไล่ดูตามรายการแล้วบอกว่าข้อไหนผิดปกติ
            แต่ไม่ได้แก้ให้ เราต้องตัดสินใจและลงมือเอง
          </p>
          <DetailExplorer
            items={[
              { name: "Cost optimization", summary: "จ่ายเกินตรงไหน", points: ["Instance ที่แทบไม่ได้ใช้", "ใช้ส่วนลดแบบจองล่วงหน้าคุ้มไหม"] },
              { name: "Performance", summary: "ช้าตรงไหน", points: ["เครื่องที่ใช้หนักเกินไป", "ใช้ throughput ที่จ่ายไว้เต็มที่หรือยัง"] },
              { name: "Security", summary: "เปิดช่องไว้ตรงไหน", points: ["Port ที่เปิดให้ทั้ง internet", "Root ที่ยังไม่เปิด MFA"] },
              { name: "Fault tolerance", summary: "เสียตัวเดียวแล้วล่มไหม", points: ["อยู่หลาย Availability Zone หรือยัง", "มี backup ไหม"] },
              { name: "Service limits", summary: "ใกล้เต็มโควตาหรือยัง", points: ["เตือนเมื่อใช้เกิน 80 เปอร์เซ็นต์", "ขอเพิ่มก่อนเต็ม ไม่อย่างนั้นวันที่ต้องขยายจะเปิดเครื่องไม่ได้"] },
              { name: "Operational excellence", summary: "ดูแลระบบได้ดีพอไหม", points: ["เช่น เปิด log ไว้หรือยัง", "หมวดนี้เพิ่มมาหลังสไลด์ทำ"] },
            ]}
          />
          <Note title="ห้าหรือหกหมวด">
            สไลด์มี 5 หมวด ปัจจุบันมี 6 โดยเพิ่ม operational excellence ถ้าเจอใน KC ให้ดูว่าตัวเลือกมาจากสไลด์หรือไม่
          </Note>
        </>
      ),
    },
    {
      id: "status",
      title: "อ่านสี",
      body: (
        <>
          <DataTable
            caption="ความหมายของสถานะ"
            head={["สี", "ความหมาย", "ควรทำ"]}
            rows={[
              ["แดง", "แนะนำให้แก้", "ทำก่อน"],
              ["เหลือง", "ควรตรวจสอบ", "เปิดดูรายละเอียดแล้วตัดสินใจ"],
              ["เขียว", "ไม่พบปัญหา", "ไม่ต้องทำอะไร"],
            ]}
          />
          <p>
            เปิดแต่ละข้อจะเห็นคำอธิบาย เกณฑ์ที่ใช้เตือน วิธีแก้ และรายการทรัพยากรที่มีปัญหา
            ข้อที่ตั้งใจให้เป็นแบบนั้น เช่น web server ที่ต้องเปิดสาธารณะ ซ่อนออกจากผลได้
          </p>
        </>
      ),
    },
    {
      id: "plans",
      title: "ใครใช้ได้แค่ไหน",
      body: (
        <>
          <p>ทุก account ใช้ได้ฟรีบางส่วน คือ service limits ทั้งหมดและ security ข้อสำคัญ รายการในสไลด์มี 6 ข้อ</p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>มี IAM user อย่างน้อยหนึ่งคน จะได้ไม่ใช้ root</li>
            <li>Root เปิด MFA แล้ว</li>
            <li>Security group ไม่เปิด port เสี่ยงให้ทุกคน</li>
            <li>สิทธิ์ของ S3 bucket ไม่เปิดกว้างเกินไป</li>
            <li>EBS snapshot ไม่เป็นสาธารณะ</li>
            <li>RDS snapshot ไม่เป็นสาธารณะ</li>
          </ul>
          <p>
            รายการนี้เปลี่ยนตามเวลา ดูล่าสุดได้ในเอกสารของ Trusted Advisor ถ้าต้องการครบทุกข้อและเรียกผ่าน API
            ต้องมี support plan ระดับ Business Support+ ขึ้นไป
          </p>
        </>
      ),
    },
    {
      id: "practice",
      title: "ลองแปลผลสี่ข้อ",
      body: (
        <>
          <p>กิจกรรมในสไลด์ให้ช่วยเพื่อนอ่านผล แต่ละข้อถามว่าปัญหาคืออะไรและควรทำอะไร</p>
          <DataTable
            caption="คำแนะนำและสิ่งที่ควรทำ"
            head={["ผลตรวจ", "เสี่ยงอย่างไร", "แก้อย่างไร"]}
            rows={[
              ["Root ไม่มี MFA", "รหัสหลุดครั้งเดียวเสียทั้ง account", "Login ด้วย root แล้วเพิ่ม passkey หรือแอป MFA"],
              ["Password policy อ่อน", "เดารหัสของ IAM user ได้ง่าย", "ตั้งความยาวและเงื่อนไข มีผลกับรหัสที่ตั้งใหม่ ไม่บังคับคนเดิมให้เปลี่ยนทันที"],
              ["Security group เปิด port 22 ให้ `0.0.0.0/0`", "ทั้ง internet ลองเดารหัสหรือใช้ช่องโหว่ได้", "จำกัดเป็น IP ของเรา แบบ `/32`"],
              ["S3 ไม่ได้เปิด access logging", "เกิดเหตุแล้วไม่รู้ว่าใครเข้ามา", "เปิด logging ไปยัง bucket อื่น"],
            ]}
          />
          <p>แก้ security group โดยเพิ่มกฎใหม่ก่อน ทดสอบว่ายังเข้าได้ แล้วค่อยลบกฎเก่า จะได้ไม่ล็อกตัวเองอยู่ข้างนอก</p>
          <CodeBlock
            label="เพิ่มกฎใหม่แล้วลบกฎที่เปิดกว้าง"
            code={`aws ec2 authorize-security-group-ingress \\
  --group-id sg-0abc123 --protocol tcp --port 22 --cidr 203.0.113.25/32

aws ec2 revoke-security-group-ingress \\
  --group-id sg-0abc123 --protocol tcp --port 22 --cidr 0.0.0.0/0`}
          />
        </>
      ),
    },
    {
      id: "features",
      title: "ใช้ให้เป็นกิจวัตร",
      body: (
        <>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>รับอีเมลสรุปรายสัปดาห์</li>
            <li>กดลิงก์จากผลตรวจไปหน้าที่ต้องแก้ได้เลย</li>
            <li>ดูว่ามีข้อไหนเพิ่งเปลี่ยนสถานะ</li>
            <li>กด refresh หลังแก้ แต่ละข้อทำซ้ำได้หลังผ่านไป 5 นาที</li>
            <li>ใช้ IAM คุมว่าใครเห็นหมวดไหน</li>
          </ul>
        </>
      ),
    },
  ],
  takeaways: [
    "Trusted Advisor ตรวจแล้วแนะนำ แต่ไม่ได้แก้ให้",
    "แดงให้แก้ เหลืองให้ตรวจ เขียวไม่พบปัญหา",
    "ทุก account ได้ข้อตรวจพื้นฐานฟรี ครบทุกข้อต้องมี support plan ที่สูงขึ้น",
  ],
  selfCheck: [
    { question: "Dashboard เป็นสีเขียวทั้งหมด แปลว่าปลอดภัยแล้วไหม", answer: "ไม่แน่ แปลว่าไม่พบปัญหาในข้อที่ตรวจเท่านั้น โดยเฉพาะ plan พื้นฐานที่ตรวจแค่บางข้อ และไม่ได้ดูช่องโหว่ใน application" },
    { question: "Port 443 เปิดให้ `0.0.0.0/0` บน web server ต้องแก้ไหม", answer: "ไม่ต้อง เพราะเว็บสาธารณะต้องรับจากทุกคน ข้อที่ต้องกังวลคือ port ดูแลระบบ เช่น 22 และ 3389" },
    { question: "Trusted Advisor กับ AWS Config ต่างกันอย่างไร", answer: "Trusted Advisor ตรวจตามรายการที่ AWS กำหนดในหลายด้าน รวมถึงราคา ส่วน Config ตรวจตามกฎที่เราเลือกหรือเขียนเอง และเก็บประวัติการตั้งค่า" },
  ],
};
