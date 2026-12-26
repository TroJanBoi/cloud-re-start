import { LayerExplorer } from "@/components/diagrams/layer-explorer";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const awsSharedResponsibilityModel: Lesson = {
  slug: "aws-shared-responsibility-model",
  title: "AWS Shared Responsibility Model",
  summary: "ความปลอดภัยบน cloud ส่วนไหน AWS ดูแล ส่วนไหนเราต้องดูแลเอง",
  sourceUrl:
    "https://awsrestart.instructure.com/courses/4839/modules/items/3076532",
  sections: [
    {
      id: "idea",
      title: "แบ่งกันรับผิดชอบ",
      body: (
        <>
          <p>
            เมื่อย้ายขึ้น AWS ความปลอดภัยไม่ได้กลายเป็นเรื่องของ AWS ทั้งหมด
            แต่แบ่งเป็นสองส่วน จำได้จากคำบุพบทคำเดียว
          </p>
          <DefinitionGrid
            items={[
              {
                term: "Security of the cloud",
                description: "AWS ดูแลตัว cloud เอง คืออาคาร เครื่อง เครือข่าย และระบบที่ทำให้บริการรันได้",
              },
              {
                term: "Security in the cloud",
                description: "เราดูแลสิ่งที่เอาไปไว้ใน cloud คือข้อมูล การตั้งค่า และ application",
              },
            ]}
          />
          <p>
            เทียบกับการเช่าคอนโด เจ้าของตึกดูแลโครงสร้าง ลิฟต์ และยามหน้าประตู
            แต่ถ้าเราลืมล็อกห้องแล้วของหาย ก็เป็นความรับผิดชอบของเรา
          </p>
        </>
      ),
    },
    {
      id: "aws-side",
      title: "สิ่งที่ AWS ดูแล",
      body: (
        <>
          <DataTable
            caption="ความรับผิดชอบของ AWS"
            head={["ส่วน", "ทำอะไร"]}
            rows={[
              ["ตัวอาคาร", "ยาม 24 ชั่วโมง ยืนยันตัวสองชั้น กล้องวงจรปิด และให้เข้าเฉพาะคนที่จำเป็น"],
              ["Hardware", "ดูแลเซิร์ฟเวอร์และดิสก์ รวมถึงทำลายดิสก์ที่เลิกใช้เพื่อไม่ให้กู้ข้อมูลได้"],
              ["Software ของบริการ", "ดูแล host OS และบันทึกการเข้าถึงไว้ตรวจสอบ"],
              ["เครือข่าย", "ดูแล router, switch, firewall และตรวจจับการบุกรุก"],
              ["Virtualization", "แยก instance ของลูกค้าแต่ละรายออกจากกัน"],
            ]}
          />
          <Note title="แล้วจะเชื่อได้อย่างไร">
            ลูกค้าเข้าไปดู data center เองไม่ได้ AWS
            จึงให้ผู้ตรวจสอบภายนอกมาตรวจ แล้วเปิดรายงานให้ดาวน์โหลดผ่าน AWS Artifact
          </Note>
        </>
      ),
    },
    {
      id: "customer-side",
      title: "สิ่งที่เราดูแล",
      body: (
        <>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li><strong>ข้อมูล</strong> เลือกว่าเก็บอะไร เก็บประเทศไหน และเข้ารหัสหรือไม่</li>
            <li><strong>สิทธิ์</strong> ใครเข้าถึงอะไรได้ และถอนสิทธิ์เมื่อไม่ใช้แล้ว</li>
            <li><strong>Guest OS</strong> อัปเดตและ patch OS ใน EC2</li>
            <li><strong>Application</strong> รหัสผ่าน ช่องโหว่ในโค้ด และ library ที่ใช้</li>
            <li><strong>Network</strong> ตั้งค่า security group, firewall และ VPC</li>
          </ul>
          <p>
            ปัญหาบน cloud จำนวนมากเกิดจากฝั่งนี้ เช่น เปิดที่เก็บไฟล์ให้ทุกคนอ่านได้โดยไม่ตั้งใจ
            หรือให้สิทธิ์ผู้ใช้มากเกินจำเป็น ซึ่ง AWS ป้องกันแทนไม่ได้ทั้งหมด
            เพราะไม่รู้ว่าเราตั้งใจหรือเปล่า
          </p>
        </>
      ),
    },
    {
      id: "depends-on-service",
      title: "เส้นแบ่งขยับตามบริการ",
      body: (
        <>
          <p>
            ยิ่งใช้บริการที่ AWS จัดการให้มาก งานของเรายิ่งน้อยลง
            เลือกบริการเพื่อดูว่าเส้นอยู่ตรงไหน
          </p>
          <LayerExplorer
            providerLabel="AWS ดูแล"
            layers={[
              "ข้อมูล",
              "สิทธิ์เข้าถึง",
              "ตั้งค่า VPC และ security group",
              "ซอฟต์แวร์ที่ติดตั้ง เช่น ฐานข้อมูล",
              "Guest OS และ patch",
              "Virtualization",
              "Hardware และเครือข่ายจริง",
              "อาคาร data center",
            ]}
            options={[
              {
                name: "Amazon EC2",
                managedByUs: 5,
                detail: "เป็น IaaS เราได้เครื่องเปล่ามา จึงดูแลตั้งแต่ OS ขึ้นไปทั้งหมด",
              },
              {
                name: "Amazon RDS",
                managedByUs: 3,
                detail: "เป็น PaaS AWS ดูแล OS และ patch ฐานข้อมูลให้ เราดูแลข้อมูล สิทธิ์ และเครือข่ายที่เข้าถึงได้",
              },
              {
                name: "Amazon S3",
                managedByUs: 2,
                detail: "ไม่มีเครื่องให้ดูแลเลย เหลือแค่ข้อมูลและการกำหนดว่าใครเข้าถึงได้",
              },
            ]}
          />
          <p>
            สังเกตว่าสองชั้นบนสุดเป็นของเราเสมอ ไม่ว่าจะใช้บริการไหน
          </p>
          <DataTable
            caption="ตัวอย่างบริการตาม service model"
            head={["แบบ", "ตัวอย่าง", "เราต้องทำ"]}
            rows={[
              ["IaaS", "EC2, EBS, VPC", "ตั้งค่าความปลอดภัยเองเกือบทั้งหมด"],
              ["PaaS", "Lambda, RDS, Elastic Beanstalk", "ดูแลโค้ดหรือข้อมูล และสิทธิ์"],
              ["SaaS", "Trusted Advisor, Shield", "เปิดใช้และจัดการผู้ใช้"],
            ]}
          />
          <p>
            Elastic Beanstalk อยู่กลาง ๆ เพราะ AWS จัดเครื่องให้
            แต่ EC2 ที่สร้างขึ้นยังอยู่ในบัญชีของเรา
            (บทเรียนยก Amazon Chime เป็น SaaS อีกตัว
            แต่ AWS เลิกให้บริการไปเมื่อกุมภาพันธ์ 2026)
          </p>
        </>
      ),
    },
    {
      id: "practice",
      title: "ลองแยกว่าเป็นงานของใคร",
      body: (
        <>
          <p>
            สมมติว่ามีระบบที่ใช้ EC2, S3 และฐานข้อมูล Oracle
            งานต่อไปนี้เป็นของใคร
          </p>
          <DataTable
            caption="ตัวอย่างงานและผู้รับผิดชอบ"
            head={["งาน", "ใครทำ", "เพราะ"]}
            rows={[
              ["Patch OS ใน EC2", "เรา", "Guest OS อยู่ในเครื่องที่เราคุม"],
              ["Patch Oracle ที่ลงเองบน EC2", "เรา", "เราเป็นคนติดตั้ง"],
              ["Patch Oracle บน RDS", "AWS", "RDS เป็นบริการที่ AWS จัดการให้"],
              ["ตั้ง security group", "เรา", "AWS ให้เครื่องมือ แต่เราเป็นคนกำหนดกฎ"],
              ["กำหนดว่าใครอ่าน S3 bucket ได้", "เรา", "เป็นสิทธิ์เข้าถึงข้อมูลของเรา"],
              ["ซ่อมดิสก์ที่เสียใน data center", "AWS", "เป็น hardware"],
            ]}
          />
          <Note title="คำถามที่ใช้แยกได้เกือบทุกครั้ง">
            ถ้าเราเข้าไปแก้มันเองได้จาก console หรือจากในเครื่อง
            ส่วนใหญ่เป็นความรับผิดชอบของเรา
          </Note>
        </>
      ),
    },
  ],
  takeaways: [
    "AWS ดูแลความปลอดภัยของตัว cloud ส่วนเราดูแลความปลอดภัยของสิ่งที่อยู่ใน cloud",
    "AWS รับผิดชอบอาคาร เครื่อง เครือข่าย และ virtualization",
    "ข้อมูลและสิทธิ์เข้าถึงเป็นหน้าที่ของเราเสมอ",
    "ใช้ IaaS อย่าง EC2 ต้อง patch OS และตั้ง firewall เอง ส่วน RDS นั้น AWS patch ฐานข้อมูลให้",
  ],
  selfCheck: [
    {
      question: "ข้อมูลลูกค้ารั่วเพราะตั้ง S3 bucket ให้ทุกคนอ่านได้ เป็นความรับผิดชอบของใคร",
      answer: "ของเรา เพราะการตั้งสิทธิ์เข้าถึงเป็น security in the cloud",
    },
    {
      question: "ทีมเล็กไม่มีคนคอย patch ฐานข้อมูล ควรลงเองบน EC2 หรือใช้ RDS",
      answer: "RDS เพราะ AWS ดูแล OS และ patch ฐานข้อมูลให้ ทีมจึงเหลือแค่ดูแลข้อมูลกับสิทธิ์",
    },
    {
      question: "ใช้ RDS แล้วยังต้องตั้ง security group เองหรือไม่",
      answer: "ต้องตั้ง เพราะเราเป็นคนกำหนดว่าใครเชื่อมต่อฐานข้อมูลได้",
    },
    {
      question: "ผู้ตรวจสอบขอหลักฐานว่า data center ของ AWS ได้มาตรฐาน จะหาได้จากไหน",
      answer: "ดาวน์โหลดรายงานจาก AWS Artifact",
    },
  ],
};
