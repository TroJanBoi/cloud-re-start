import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const awsServicesAndCategories: Lesson = {
  slug: "aws-services-and-categories",
  title: "AWS Services and Categories",
  summary: "บริการหลักของ AWS ใน 8 หมวด แต่ละตัวทำอะไร และแยกตัวที่คล้ายกันอย่างไร",
  sourceUrl:
    "https://awsrestart.instructure.com/courses/4839/modules/items/3076530",
  sections: [
    {
      id: "categories",
      title: "บริการหลักใน 8 หมวด",
      body: (
        <>
          <p>
            AWS มีมากกว่า 20 หมวด แต่คอร์สนี้และข้อสอบ Cloud Practitioner
            เน้น 8 หมวดนี้ เลือกหมวดเพื่อดูว่ามีอะไรบ้าง
          </p>
          <DetailExplorer
            items={[
              {
                name: "Storage",
                summary: "เก็บข้อมูล",
                points: [
                  { term: "Amazon S3", description: "เก็บไฟล์เป็น object เข้าถึงผ่านอินเทอร์เน็ต เก็บได้แทบไม่จำกัด" },
                  { term: "Amazon EBS", description: "ดิสก์สำหรับต่อกับ EC2" },
                  { term: "Amazon EFS", description: "ที่เก็บไฟล์ที่หลายเครื่องใช้ร่วมกัน ขยายและหดเอง" },
                  { term: "Amazon S3 Glacier", description: "เก็บข้อมูลระยะยาวที่แทบไม่เปิด ในราคาถูก" },
                ],
              },
              {
                name: "Compute",
                summary: "รันโปรแกรม",
                points: [
                  { term: "Amazon EC2", description: "เครื่องเสมือนที่เราดูแล OS เอง" },
                  { term: "Amazon EC2 Auto Scaling", description: "เพิ่มลดจำนวน EC2 ตามเงื่อนไขที่ตั้งไว้" },
                  { term: "AWS Elastic Beanstalk", description: "ส่งโค้ดเว็บให้ แล้ว AWS จัดเครื่องและ deploy ให้" },
                  { term: "AWS Lambda", description: "รันโค้ดโดยไม่ต้องมีเครื่อง จ่ายเฉพาะตอนโค้ดทำงาน" },
                ],
              },
              {
                name: "Containers",
                summary: "รัน application ที่ห่อมาพร้อมสิ่งที่ต้องใช้",
                points: [
                  { term: "Amazon ECR", description: "คลังเก็บ container image" },
                  { term: "Amazon ECS", description: "สั่งรันและดูแล container แบบของ AWS เอง" },
                  { term: "Amazon EKS", description: "ทำหน้าที่เดียวกันแต่ใช้ Kubernetes" },
                  { term: "AWS Fargate", description: "ให้ container มีที่รันโดยเราไม่ต้องดูแลเครื่อง ใช้คู่กับ ECS หรือ EKS" },
                ],
              },
              {
                name: "Database",
                summary: "เก็บข้อมูลที่ต้องค้นและแก้ไขบ่อย",
                points: [
                  { term: "Amazon RDS", description: "ฐานข้อมูล relational ที่ AWS ช่วย patch และสำรองให้" },
                  { term: "Amazon Aurora", description: "ฐานข้อมูล relational ของ AWS ที่ใช้แทน MySQL และ PostgreSQL ได้ และเร็วกว่า" },
                  { term: "Amazon DynamoDB", description: "ฐานข้อมูล key-value ที่ตอบในไม่กี่มิลลิวินาที" },
                  { term: "Amazon Redshift", description: "data warehouse สำหรับวิเคราะห์ข้อมูลปริมาณมาก" },
                ],
              },
              {
                name: "Networking",
                summary: "เชื่อมต่อและส่งเนื้อหา (ชื่อเต็มคือ Networking and Content Delivery)",
                points: [
                  { term: "Amazon VPC", description: "เครือข่ายส่วนตัวของเราใน AWS" },
                  { term: "Elastic Load Balancing", description: "กระจายผู้ใช้ไปหลายเครื่อง" },
                  { term: "Amazon CloudFront", description: "CDN ส่งเนื้อหาจากจุดใกล้ผู้ใช้" },
                  { term: "Amazon Route 53", description: "DNS แปลงชื่อเว็บเป็น IP address" },
                  { term: "AWS Transit Gateway", description: "จุดกลางเชื่อมหลาย VPC กับเครือข่ายขององค์กร" },
                  { term: "AWS Direct Connect", description: "สายส่วนตัวจากองค์กรไป AWS ไม่ผ่านอินเทอร์เน็ต" },
                  { term: "AWS Client VPN", description: "อุโมงค์เข้ารหัสให้พนักงานต่อเข้า AWS" },
                ],
              },
              {
                name: "Security",
                summary: "คุมสิทธิ์และป้องกัน (ชื่อเต็มคือ Security, Identity, and Compliance)",
                points: [
                  { term: "AWS IAM", description: "กำหนดว่าใครทำอะไรกับทรัพยากรไหนได้" },
                  { term: "AWS Organizations", description: "จัดการหลายบัญชี และจำกัดสิ่งที่แต่ละบัญชีทำได้" },
                  { term: "Amazon Cognito", description: "ระบบสมัครและล็อกอินสำหรับผู้ใช้ app ของเรา" },
                  { term: "AWS KMS", description: "สร้างและจัดการกุญแจเข้ารหัส" },
                  { term: "AWS Shield", description: "ป้องกันการโจมตีแบบ DDoS" },
                  { term: "AWS Artifact", description: "ดาวน์โหลดรายงานการตรวจสอบมาตรฐานของ AWS" },
                ],
              },
              {
                name: "Cost management",
                summary: "ดูและคุมค่าใช้จ่าย",
                points: [
                  { term: "AWS Cost Explorer", description: "กราฟดูแนวโน้มค่าใช้จ่าย" },
                  { term: "AWS Budgets", description: "ตั้งงบแล้วเตือนเมื่อเกินหรือมีแนวโน้มจะเกิน" },
                  { term: "AWS Cost and Usage Report", description: "ข้อมูลดิบที่ละเอียดที่สุด ไว้วิเคราะห์ต่อ" },
                ],
              },
              {
                name: "Management",
                summary: "ดูแลและตรวจสอบระบบ (ชื่อเต็มคือ Management and Governance)",
                points: [
                  { term: "Management Console และ AWS CLI", description: "ช่องทางสั่งงาน ผ่านหน้าเว็บและผ่านคำสั่ง" },
                  { term: "Amazon CloudWatch", description: "ดูตัวเลขการทำงานและตั้งการเตือน" },
                  { term: "AWS CloudTrail", description: "บันทึกว่าใครเรียก API อะไรเมื่อไร" },
                  { term: "AWS Config", description: "ติดตามว่าการตั้งค่าของทรัพยากรเปลี่ยนไปอย่างไร" },
                  { term: "AWS Trusted Advisor", description: "แนะนำจุดที่ควรปรับ เช่น ค่าใช้จ่ายและความปลอดภัย" },
                  { term: "AWS Well-Architected Tool", description: "ทบทวนระบบเทียบกับแนวปฏิบัติที่ดี" },
                  { term: "AWS Auto Scaling", description: "ปรับขนาดหลายบริการพร้อมกัน" },
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "working-together",
      title: "ทำงานร่วมกันอย่างไร",
      body: (
        <>
          <p>ลองตามผู้ใช้หนึ่งคนที่เปิดเว็บร้านค้า จะเห็นหลายหมวดทำงานต่อกัน</p>
          <FlowFigure
            nodes={[
              { name: "Route 53", detail: "หา IP address ของเว็บ" },
              { name: "Load balancer", detail: "เลือกเครื่องที่ว่าง" },
              { name: "EC2", detail: "รันโค้ดของร้าน" },
              { name: "RDS", detail: "ค้นข้อมูลสินค้า" },
            ]}
            caption="ระหว่างนั้น IAM คุมสิทธิ์ CloudWatch เฝ้าดูระบบ และ Budgets คอยเตือนเรื่องเงิน"
          />
        </>
      ),
    },
    {
      id: "often-confused",
      title: "คู่ที่มักสับสน",
      body: (
        <DataTable
          caption="เปรียบเทียบบริการที่คล้ายกัน"
          head={["คู่", "ตัวแรก", "ตัวที่สอง"]}
          rows={[
            ["CloudWatch กับ CloudTrail", "ระบบเป็นอย่างไร เช่น CPU สูงแค่ไหน", "ใครทำอะไร เช่น ใครลบเครื่อง"],
            ["CloudTrail กับ Config", "เหตุการณ์ที่เกิดขึ้น", "หน้าตาการตั้งค่าก่อนและหลัง"],
            ["IAM กับ Cognito", "สิทธิ์ของทีมงานและบริการใน AWS", "บัญชีของลูกค้าที่ใช้ app เรา"],
            ["EBS กับ EFS", "ดิสก์ของ EC2 โดยทั่วไปต่อทีละเครื่อง", "ไฟล์ที่หลายเครื่องเปิดพร้อมกัน"],
            ["RDS กับ Redshift", "งานประจำวัน อ่านเขียนทีละไม่กี่แถว", "วิเคราะห์ข้อมูลจำนวนมากในครั้งเดียว"],
            ["Budgets กับ Cost Explorer", "เตือนเมื่อจะเกินงบ", "ย้อนดูว่าเงินไปไหน"],
          ]}
        />
      ),
    },
    {
      id: "scope",
      title: "บริการอยู่ระดับไหน",
      body: (
        <>
          <p>
            เวลาใช้ console มุมขวาบนจะมีชื่อ Region ให้เลือก
            ของที่สร้างไว้ใน Region หนึ่งจะไม่เห็นเมื่อสลับไปอีก Region
            แต่บางบริการไม่ผูกกับ Region เลย
          </p>
          <DataTable
            caption="ระดับของบริการและทรัพยากร"
            head={["ระดับ", "ตัวอย่าง", "หมายความว่า"]}
            rows={[
              ["Global", "IAM, Route 53, CloudFront", "ตั้งค่าครั้งเดียวใช้ได้ทุก Region"],
              ["Region", "VPC, Lambda, S3 bucket, EC2 (ตัวบริการ)", "ต้องเลือก Region ตอนสร้าง"],
              ["Availability Zone", "Subnet, EC2 instance, EBS volume", "ถ้า AZ นั้นล่มก็ใช้ไม่ได้"],
            ]}
          />
          <Note title="ของหายจาก console">
            ถ้าเปิดมาแล้วไม่เจอ instance ที่เพิ่งสร้าง ให้ดูชื่อ Region มุมขวาบนก่อน
            ส่วนใหญ่แค่เลือกผิด Region
          </Note>
        </>
      ),
    },
  ],
  takeaways: [
    "บริการของ AWS จัดเป็นหมวดตามหน้าที่ เช่น compute, storage, database และ networking",
    "ระบบหนึ่งมักใช้หลายหมวดร่วมกัน จึงควรรู้หน้าที่ของแต่ละตัวมากกว่าจำรายละเอียด",
    "CloudWatch ดูสุขภาพระบบ ส่วน CloudTrail ดูว่าใครทำอะไร",
    "IAM และ Route 53 เป็นบริการระดับ global ส่วน VPC อยู่ระดับ Region และ subnet อยู่ระดับ AZ",
  ],
  selfCheck: [
    {
      question: "มีคนลบฐานข้อมูลทดสอบไปเมื่อคืน อยากรู้ว่าใครทำ ต้องดูที่บริการไหน",
      answer: "AWS CloudTrail เพราะบันทึกการเรียก API พร้อมผู้เรียกและเวลา",
    },
    {
      question: "มีรูปที่ผู้ใช้อัปโหลดหลายล้านไฟล์ ควรเก็บใน EBS หรือ S3",
      answer: "S3 เพราะเก็บได้แทบไม่จำกัดและเปิดผ่านอินเทอร์เน็ตได้ โดยไม่ต้องผูกกับเครื่องใด",
    },
    {
      question: "ทีมใช้ Kubernetes อยู่แล้วและอยากย้ายขึ้น AWS โดยไม่อยากดูแลเครื่อง ใช้อะไร",
      answer: "Amazon EKS คู่กับ AWS Fargate",
    },
    {
      question: "ถ้าอยากได้อีเมลเตือนเมื่อค่าใช้จ่ายใกล้ถึง 30 ดอลลาร์ ใช้บริการไหน",
      answer: "AWS Budgets",
    },
  ],
};
