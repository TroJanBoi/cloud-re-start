import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const awsConfig: Lesson = {
  slug: "aws-config",
  title: "AWS Config",
  summary: "จำได้ว่าทรัพยากรแต่ละตัวตั้งค่าไว้อย่างไร เปลี่ยนเมื่อไร และตรงกับกฎของเราหรือไม่",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076632",
  sections: [
    {
      id: "problem",
      title: "ตรวจเองไม่ไหวเมื่อมีเป็นพันตัว",
      body: (
        <>
          <p>สมมติบริษัทมีกฎสามข้อ</p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>รหัสผ่านต้องมีตัวใหญ่ ตัวเล็ก ตัวเลข และสัญลักษณ์</li>
            <li>S3 bucket ต้องไม่เปิดสาธารณะ</li>
            <li>EC2 ใน private subnet ต้องไม่มี public IP</li>
          </ul>
          <p>
            มีเครื่องหลักสิบยังพอเปิดดูทีละตัวได้ แต่หลักพันทำไม่ไหว <strong>AWS Config</strong> ช่วยได้
            โดยเขียนกฎไว้ครั้งเดียว แล้วระบบบอกเองว่าตัวไหนผิดกฎ
          </p>
        </>
      ),
    },
    {
      id: "what",
      title: "Config ทำอะไรได้",
      body: (
        <>
          <DetailExplorer
            items={[
              { name: "ทำรายการ", summary: "รู้ว่ามีทรัพยากรอะไรบ้างใน account", points: ["เจอของใหม่และของที่ถูกลบ", "ดูความสัมพันธ์ได้ เช่น security group นี้ใช้กับ instance ไหน จึงประเมินผลก่อนแก้ได้"] },
              { name: "เก็บประวัติ", summary: "ย้อนดูได้ว่าเมื่อวานตั้งค่าไว้อย่างไร", points: ["เช่น เมื่อวันอังคาร security group เปิด port อะไรอยู่", "ดูได้เฉพาะช่วงที่เปิดบันทึกไว้แล้ว"] },
              { name: "ตรวจตามกฎ", summary: "เทียบค่าจริงกับค่าที่ควรเป็น", points: ["ผลคือ compliant หรือ noncompliant", "รวมไว้ใน dashboard เดียว"] },
              { name: "แจ้งเตือน", summary: "ส่งข่าวเมื่อมีการเปลี่ยนหรือผิดกฎ", points: ["ส่งผ่าน Amazon SNS ไปยังทีม"] },
            ]}
          />
          <DataTable
            caption="Config กับ CloudTrail"
            head={["", "AWS Config", "AWS CloudTrail"]}
            rows={[
              ["มองที่", "ตัวทรัพยากร", "การกระทำ"],
              ["ตอบคำถาม", "ตอนนี้และก่อนหน้านี้ตั้งค่าไว้อย่างไร", "ใครเป็นคนเปลี่ยน"],
              ["เทียบกับ", "รูปถ่ายห้องก่อนและหลัง", "กล้องที่เห็นว่าใครเดินเข้าไป"],
            ]}
          />
          <p>ใช้คู่กัน Config บอกว่า port 22 ถูกเปิดเมื่อบ่ายสอง แล้ว CloudTrail บอกว่าใครเปิด</p>
        </>
      ),
    },
    {
      id: "flow",
      title: "ทำงานอย่างไร",
      body: (
        <>
          <FlowFigure
            nodes={[
              { name: "ทรัพยากรเปลี่ยน", detail: "เช่น แก้ security group" },
              { name: "Config บันทึก", detail: "จัดรูปแบบแล้วเก็บลง S3" },
              { name: "ตรวจกฎ", detail: "ผ่านหรือไม่ผ่าน" },
              { name: "Amazon SNS", detail: "แจ้งทีม" },
            ]}
            caption="ดูประวัติและผลตรวจได้จาก console หรือ API"
          />
          <Note title="Config เห็นหลังเกิดแล้ว">
            Config ไม่ได้ห้ามการแก้ค่า แค่บอกว่าผิดกฎ ถ้าต้องการให้แก้กลับเองให้ตั้ง remediation
            ถ้าต้องการห้ามตั้งแต่แรกให้ใช้ IAM policy หรือ service control policy
          </Note>
        </>
      ),
    },
    {
      id: "rules",
      title: "กฎสำเร็จรูปและกฎที่เขียนเอง",
      body: (
        <>
          <p>
            <strong>Managed rules</strong> คือกฎที่ AWS เขียนไว้ให้ เลือกใช้และปรับค่าได้ ส่วน <strong>custom rules</strong>{" "}
            เขียนเองด้วย AWS Lambda หรือภาษา Guard กฎทำงานเมื่อทรัพยากรเปลี่ยน หรือทำตามรอบเวลา
          </p>
          <DataTable
            caption="ตัวอย่าง managed rules ด้าน security"
            head={["ชื่อ", "ตรวจว่า"]}
            rows={[
              ["`iam-password-policy`", "นโยบายรหัสผ่านของ account ตรงตามที่กำหนด"],
              ["`s3-bucket-level-public-access-prohibited`", "Bucket ปิดการเข้าถึงแบบสาธารณะ"],
              ["`ec2-instance-no-public-ip`", "Instance ไม่มี public IP"],
              ["`ec2-ebs-encryption-by-default`", "Account เปิดให้เข้ารหัส EBS เป็นค่าเริ่มต้น"],
            ]}
          />
          <p>
            ข้อสุดท้ายดูแค่ค่าเริ่มต้นของ account volume เก่าที่ไม่ได้เข้ารหัสจะไม่ถูกจับ ต้องใช้กฎ <code>encrypted-volumes</code> เพิ่ม
          </p>
        </>
      ),
    },
    {
      id: "start",
      title: "เริ่มใช้",
      body: (
        <>
          <StepList
            steps={[
              { title: "เปิด recorder", detail: "เลือกชนิดของทรัพยากรที่จะบันทึก ต้องเปิดแยกในแต่ละ Region" },
              { title: "เลือก S3 bucket และ SNS topic", detail: "สำหรับเก็บประวัติและส่งข่าว" },
              { title: "เพิ่มกฎ", detail: "เริ่มจาก managed rules ไม่กี่ข้อที่สำคัญที่สุด" },
              { title: "ดู dashboard แล้วแก้", detail: "ไล่จากรายการที่เปิดสู่ internet ก่อน" },
            ]}
          />
          <p>
            Config คิดเงินตามจำนวนการเปลี่ยนแปลงที่บันทึกและจำนวนครั้งที่ตรวจกฎ ระบบที่สร้างและลบเครื่องบ่อยควรเลือกบันทึกเฉพาะชนิดที่ต้องใช้
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "Config เก็บว่าทรัพยากรตั้งค่าไว้อย่างไรและเปลี่ยนเมื่อไร",
    "กฎบอกว่าตัวไหน compliant หรือ noncompliant แต่ไม่ได้ห้ามการแก้",
    "Config บอกว่าอะไรเปลี่ยน CloudTrail บอกว่าใครเปลี่ยน",
  ],
  selfCheck: [
    { question: "อยากรู้ว่าเมื่อสัปดาห์ก่อน security group นี้เปิด port 3389 อยู่ไหม ใช้บริการไหน", answer: "AWS Config ดูประวัติการตั้งค่าของ security group นั้น ถ้าเปิดบันทึกไว้แล้วในตอนนั้น" },
    { question: "มีกฎว่า bucket ห้ามเปิดสาธารณะ แล้วมีคนเปิด Config จะหยุดไหม", answer: "ไม่หยุด แต่จะขึ้น noncompliant และแจ้งเตือน ต้องตั้ง remediation หรือใช้ policy ห้ามจึงจะหยุดได้" },
    { question: "กฎเฉพาะของบริษัทที่ไม่มีใน managed rules ทำอย่างไร", answer: "เขียน custom rule ด้วย Lambda หรือ Guard" },
  ],
};
