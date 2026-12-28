import { FlowFigure } from "@/components/diagrams/flow-figure";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const amazonCertificateManagerDemonstration: Lesson = {
  slug: "amazon-certificate-manager-demonstration",
  title: "Amazon Certificate Manager (ACM) Demonstration",
  summary: "เปลี่ยนเว็บจาก HTTP เป็น HTTPS ด้วย ACM, Route 53 และ Application Load Balancer",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076620",
  sections: [
    {
      id: "goal",
      title: "ก่อนและหลัง",
      body: (
        <>
          <p>
            บทนี้เป็นวิดีโอสาธิตประมาณ 9 นาที เริ่มจากเว็บบน EC2 ที่ browser ขึ้นว่าไม่ปลอดภัย แล้วทำให้เป็น HTTPS
            ชื่อเต็มของบริการคือ AWS Certificate Manager แม้ชื่อบทใน Canvas จะเขียนว่า Amazon
          </p>
          <FlowFigure
            nodes={[
              { name: "ผู้ใช้", detail: "เปิดเว็บด้วย HTTP" },
              { name: "EC2", detail: "ข้อมูลไม่ถูกเข้ารหัสตลอดทาง" },
            ]}
            caption="ก่อน"
          />
          <FlowFigure
            nodes={[
              { name: "ผู้ใช้", detail: "เปิดเว็บด้วย HTTPS" },
              { name: "Application Load Balancer", detail: "ถือ certificate จาก ACM และถอดรหัส" },
              { name: "EC2", detail: "รับต่อเป็น HTTP ภายใน VPC" },
            ]}
            caption="หลัง"
          />
          <p>
            การให้ load balancer ถอดรหัสแทนเรียกว่า <strong>TLS termination</strong> ดูแล certificate ที่เดียว
            ไม่ต้องติดตั้งในทุกเครื่อง
          </p>
        </>
      ),
    },
    {
      id: "steps",
      title: "ทำตามทีละขั้น",
      body: (
        <>
          <StepList
            steps={[
              { title: "มี domain ก่อน", detail: "ในวิดีโอจดไว้ใน Route 53 แล้ว ถ้าจดที่อื่นก็ใช้ได้ ขอแค่เพิ่ม DNS record ได้" },
              { title: "ขอ certificate ใน ACM", detail: "เลือก public certificate ใส่ชื่อ เช่น `www.example.com` และเลือกยืนยันด้วย DNS" },
              { title: "ใส่ CNAME ที่ ACM ให้มา", detail: "เพิ่มใน hosted zone เพื่อพิสูจน์ว่าคุม domain นี้จริง สถานะจะเปลี่ยนจาก pending validation เป็น issued" },
              { title: "สร้าง Application Load Balancer", detail: "แบบ internet-facing เลือก subnet อย่างน้อยสอง Availability Zone และชี้ไปที่ target group ของ EC2" },
              { title: "ชี้ domain มาที่ load balancer", detail: "สร้าง record ชนิด A แบบ alias ใน Route 53" },
              { title: "เพิ่ม HTTPS listener", detail: "Port 443 เลือก certificate จาก ACM แล้วส่งต่อไป target group เดิม" },
              { title: "ทดสอบ", detail: "เปิดด้วย `https://` แล้วกดดู certificate ใน browser ว่าออกโดย Amazon และชื่อตรง" },
              { title: "เปลี่ยน HTTP เป็น redirect", detail: "แก้ listener port 80 ให้พาไป HTTPS คนที่พิมพ์แบบเดิมจะได้ไม่หลุดไปใช้ทางที่ไม่เข้ารหัส" },
            ]}
          />
          <p>ตรวจจาก command line ได้เช่นกัน</p>
          <CodeBlock
            label="ตรวจว่า redirect และ HTTPS ทำงาน"
            code={`$ curl -I http://www.example.com
HTTP/1.1 301 Moved Permanently
Location: https://www.example.com:443/

$ curl -I https://www.example.com
HTTP/2 200`}
          />
          <Note title="อย่าลืม security group">
            Load balancer ต้องเปิดรับ port 443 ด้วย ส่วน EC2 ควรรับเฉพาะจาก security group ของ load balancer
            คนจะได้อ้อมไปเข้าเครื่องตรงไม่ได้
          </Note>
        </>
      ),
    },
    {
      id: "validation",
      title: "DNS หรือ email validation",
      body: (
        <>
          <DataTable
            caption="วิธีพิสูจน์ว่าเป็นเจ้าของ domain"
            head={["", "DNS", "Email"]}
            rows={[
              ["ทำอย่างไร", "เพิ่ม CNAME หนึ่งรายการ", "กดยืนยันในอีเมลของผู้ดูแล domain"],
              ["ตอนต่ออายุ", "ทำเองอัตโนมัติถ้า CNAME ยังอยู่", "ต้องกดยืนยันใหม่"],
              ["เหมาะกับ", "แทบทุกกรณี", "เมื่อแก้ DNS ไม่ได้"],
            ]}
          />
          <p>ห้ามลบ CNAME หลังได้ certificate แล้ว เพราะ ACM ใช้ตรวจซ้ำทุกครั้งที่ต่ออายุ</p>
        </>
      ),
    },
    {
      id: "facts",
      title: "เรื่องที่ควรรู้ก่อนใช้จริง",
      body: (
        <>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>Public certificate ที่ใช้กับบริการของ AWS เช่น load balancer และ CloudFront ไม่คิดเงิน แต่ load balancer คิดเงินตามปกติ</li>
            <li>ใบที่ ACM ออกตั้งแต่ปี 2026 มีอายุ 198 วัน และ ACM เริ่มต่ออายุให้ 45 วันก่อนหมด</li>
            <li>ต่ออายุให้เองเมื่อใบถูกใช้งานอยู่กับบริการของ AWS ในวิดีโอจึงเห็นว่ายังไม่เข้าเงื่อนไขตอนที่เพิ่งออก</li>
            <li>Certificate อยู่คนละ Region ใช้ข้ามกันไม่ได้ ถ้าใช้กับ CloudFront ต้องขอที่ us-east-1</li>
            <li>
              เดิมเอา public certificate ไปติดบน EC2 เองไม่ได้ ตั้งแต่ปี 2025 ขอแบบ exportable ได้
              ดูราคาล่าสุดในหน้า pricing ก่อนใช้
            </li>
          </ul>
        </>
      ),
    },
  ],
  takeaways: [
    "ACM ออก ดูแล และต่ออายุ certificate ให้",
    "ติด certificate ที่ load balancer แล้วไม่ต้องติดตั้งในทุก instance",
    "ใช้ DNS validation และเก็บ CNAME ไว้เพื่อให้ต่ออายุเองได้",
    "เปิด HTTPS แล้วต้อง redirect HTTP มาด้วย",
  ],
  selfCheck: [
    { question: "ขอ certificate แล้วค้างที่ pending validation ควรดูอะไร", answer: "CNAME ถูกเพิ่มใน DNS ของ domain นั้นแล้วหรือยัง และชื่อกับค่าตรงกับที่ ACM ให้มาไหม" },
    { question: "HTTPS ใช้ได้แล้ว ทำไมต้องยุ่งกับ port 80 อีก", answer: "คนยังเปิดแบบ HTTP ได้และข้อมูลจะไม่ถูกเข้ารหัส จึงต้อง redirect ไป HTTPS" },
    { question: "ระหว่าง load balancer กับ EC2 ในตัวอย่างเข้ารหัสไหม", answer: "ไม่ เป็น HTTP ภายใน VPC ถ้ากฎต้องการเข้ารหัสตลอดทาง ให้ตั้ง target เป็น HTTPS และติด certificate บนเครื่องด้วย" },
  ],
};
