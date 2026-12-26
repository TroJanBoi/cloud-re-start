import { ArchitectureFigure } from "@/components/diagrams/architecture-figure";
import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const whatIsAws: Lesson = {
  slug: "what-is-aws",
  title: "What Is AWS?",
  summary: "AWS คืออะไร มีบริการแบบไหน สั่งงานได้กี่ทาง และหาคำตอบจากเอกสารอย่างไร",
  sourceUrl:
    "https://awsrestart.instructure.com/courses/4839/modules/items/3076524",
  sections: [
    {
      id: "web-service",
      title: "Web service คืออะไร",
      body: (
        <>
          <p>
            คือซอฟต์แวร์ที่เปิดให้โปรแกรมอื่นเรียกใช้ผ่านอินเทอร์เน็ต
            โดยคุยกันด้วยรูปแบบมาตรฐานอย่าง JSON หรือ XML
            ช่องทางที่เปิดให้เรียกนี้เรียกว่า <strong>API</strong>
          </p>
          <FlowFigure
            nodes={[
              { name: "Client", detail: "ส่ง request ว่าต้องการอะไร" },
              { name: "Web service", detail: "ตรวจสิทธิ์แล้วทำงานให้" },
              { name: "Client", detail: "ได้ response กลับมา" },
            ]}
            caption="ผู้เรียกไม่ต้องรู้ว่าข้างในทำงานอย่างไร รู้แค่ต้องส่งอะไรและจะได้อะไร"
          />
          <p>
            เพราะรูปแบบเป็นมาตรฐาน โปรแกรมที่เขียนด้วยภาษา Python
            จึงเรียกบริการที่เขียนด้วยภาษา Java ได้
            บริการของ AWS ทั้งหมดทำงานแบบนี้ แม้แต่ปุ่มในหน้าเว็บของ AWS
            ก็เรียก API ให้อยู่เบื้องหลัง
          </p>
        </>
      ),
    },
    {
      id: "aws",
      title: "AWS คืออะไร",
      body: (
        <>
          <p>
            Amazon Web Services (AWS) คือผู้ให้บริการ cloud ที่มีบริการให้เลือกกว่า 20 หมวด
            ตั้งแต่ compute, storage, database ไปจนถึง machine learning และ IoT
            แต่ละบริการเป็นเหมือนชิ้นส่วนที่หยิบมาต่อกันเป็นระบบได้
          </p>
          <ArchitectureFigure />
          <p>
            ระบบง่าย ๆ ในภาพใช้สามหมวด: compute รันโปรแกรม storage เก็บไฟล์
            และ database เก็บข้อมูล โดยไม่ต้องซื้อเครื่องเลยสักตัว
          </p>
        </>
      ),
    },
    {
      id: "on-premises-to-aws",
      title: "ของเดิมใน data center เทียบกับ AWS",
      body: (
        <>
          <p>ถ้าเคยดูแลเครื่องเองมาก่อน จะพบว่า AWS มีของที่ทำหน้าที่เดียวกันเกือบทุกอย่าง</p>
          <DataTable
            caption="เทียบอุปกรณ์ on-premises กับบริการ AWS"
            head={["ด้าน", "On-premises", "AWS"]}
            rows={[
              ["ความปลอดภัย", "Firewall, ACL, ผู้ดูแลระบบ", "Security group, network ACL, IAM"],
              ["เครือข่าย", "Router, switch, สายเครือข่าย", "Amazon VPC, Elastic Load Balancing"],
              ["เซิร์ฟเวอร์", "เครื่องจริงในตู้ rack", "EC2 instance ที่สร้างจาก AMI"],
              ["ที่เก็บข้อมูล", "DAS, SAN, NAS", "EBS, EFS, S3"],
              ["ฐานข้อมูล", "RDBMS ที่ติดตั้งเอง", "Amazon RDS"],
            ]}
          />
          <Note title="ตัวย่อฝั่ง storage">
            DAS คือดิสก์ที่ต่อกับเครื่องโดยตรง (ใกล้เคียง EBS) NAS
            คือที่เก็บไฟล์ที่หลายเครื่องใช้ร่วมกัน (ใกล้เคียง EFS) ส่วน SAN
            คือเครือข่ายดิสก์ความเร็วสูงสำหรับเซิร์ฟเวอร์
          </Note>
        </>
      ),
    },
    {
      id: "choosing-services",
      title: "เลือกบริการอย่างไร",
      body: (
        <>
          <p>
            เริ่มจากเป้าหมายของธุรกิจและข้อกำหนดทางเทคนิค ไม่ใช่จากชื่อบริการ
            งานเดียวกันมักทำได้หลายทาง ตัวอย่างในหมวด compute
          </p>
          <DataTable
            caption="ตัวอย่างการเลือกบริการ compute"
            head={["ความต้องการ", "บริการที่น่าดู"]}
            rows={[
              ["คุมทุกอย่างในเครื่องเอง", "Amazon EC2"],
              ["รันโค้ดสั้น ๆ เมื่อมีเหตุการณ์ ไม่อยากดูแลเครื่อง", "AWS Lambda"],
              ["มีโค้ดเว็บแล้ว อยากให้ AWS จัดเครื่องให้", "AWS Elastic Beanstalk"],
              ["เว็บเล็ก ๆ ราคาเหมารายเดือน", "Amazon Lightsail"],
              ["รันงานชุดใหญ่เป็นรอบ", "AWS Batch"],
              ["รัน container", "Amazon ECS, Amazon EKS, AWS Fargate"],
              ["ต้องให้เครื่องอยู่ในอาคารของเรา", "AWS Outposts"],
            ]}
          />
          <p>รายละเอียดของแต่ละหมวดอยู่ในบท AWS Services and Categories</p>
        </>
      ),
    },
    {
      id: "interacting",
      title: "สั่งงาน AWS ได้ 3 ทาง",
      body: (
        <>
          <DefinitionGrid
            items={[
              {
                term: "Management Console",
                description: "หน้าเว็บให้กดดูและตั้งค่า มี app บนมือถือด้วย เหมาะกับการเริ่มเรียนรู้",
              },
              {
                term: "AWS CLI",
                description: "พิมพ์คำสั่งใน terminal หรือเขียนเป็น script เหมาะกับงานที่ทำซ้ำ",
              },
              {
                term: "SDK",
                description: "เรียก AWS จากโค้ดของเรา เช่น Python หรือ Java",
              },
            ]}
          />
          <p>ตัวอย่างเช่น ดูรายชื่อที่เก็บไฟล์ใน S3 ด้วย CLI</p>
          <CodeBlock label="คำสั่ง AWS CLI" code="aws s3 ls" />
          <p>หรือทำอย่างเดียวกันจากโค้ด Python</p>
          <CodeBlock
            label="ตัวอย่าง Python SDK"
            code={`import boto3

s3 = boto3.client("s3")
for bucket in s3.list_buckets()["Buckets"]:
    print(bucket["Name"])`}
          />
          <p>
            ทั้งสามทางเรียก API ชุดเดียวกัน ของที่สร้างจาก CLI
            จึงเห็นใน console ด้วย
          </p>
          <Note title="CloudShell">
            เป็น terminal ในเบราว์เซอร์ที่เปิดจาก console มี CLI ติดตั้งไว้
            และล็อกอินด้วยบัญชีที่ใช้อยู่ให้แล้ว จึงลองคำสั่งได้โดยไม่ต้องลงอะไรในเครื่อง
          </Note>
        </>
      ),
    },
    {
      id: "caf",
      title: "AWS Cloud Adoption Framework (CAF)",
      body: (
        <>
          <p>
            การย้ายขึ้น cloud ไม่ใช่งานของฝ่ายไอทีฝ่ายเดียว CAF
            เป็นแนวทางที่ช่วยให้ฝ่ายธุรกิจกับฝ่ายไอทีวางแผนร่วมกัน
            แบ่งเป็นมุมมอง (perspective) 6 ด้าน
          </p>
          <DetailExplorer
            items={[
              {
                name: "Business",
                summary: "ลงทุนกับ cloud แล้วธุรกิจได้อะไร",
                points: ["ผูกงานด้านไอทีเข้ากับเป้าหมายของธุรกิจ", "คนที่เกี่ยวข้อง เช่น ผู้บริหารและฝ่ายการเงิน"],
              },
              {
                name: "People",
                summary: "คนพร้อมหรือยัง",
                points: ["ดูทักษะที่ขาด วางแผนฝึกอบรม และปรับโครงสร้างทีม", "คนที่เกี่ยวข้อง เช่น ฝ่ายบุคคลและหัวหน้าทีม"],
              },
              {
                name: "Governance",
                summary: "คุมงบและความเสี่ยงอย่างไร",
                points: ["จัดการโครงการ งบประมาณ และวัดผล", "คนที่เกี่ยวข้อง เช่น CIO และผู้จัดการโครงการ"],
              },
              {
                name: "Platform",
                summary: "ระบบจะหน้าตาเป็นอย่างไร",
                points: ["ออกแบบสถาปัตยกรรม และวางแผนย้ายระบบเดิม", "คนที่เกี่ยวข้อง เช่น solutions architect"],
              },
              {
                name: "Security",
                summary: "ปลอดภัยและตรวจสอบได้หรือไม่",
                points: ["กำหนดสิทธิ์ การตรวจจับ และการรับมือเหตุการณ์", "คนที่เกี่ยวข้อง เช่น ทีมความปลอดภัย"],
              },
              {
                name: "Operations",
                summary: "ดูแลระบบในแต่ละวันอย่างไร",
                points: ["เฝ้าระบบ แก้ปัญหา และกู้คืน", "คนที่เกี่ยวข้อง เช่น ทีม operations และ support"],
              },
            ]}
          />
          <p>
            จำง่าย ๆ ว่าสามด้านแรกเน้นฝั่งธุรกิจ สามด้านหลังเน้นฝั่งเทคนิค
          </p>
        </>
      ),
    },
    {
      id: "documentation",
      title: "หาคำตอบจากเอกสารของ AWS",
      body: (
        <>
          <p>
            บริการมีมากเกินกว่าจะจำหมด ทักษะที่ใช้ได้นานกว่าคือรู้ว่าต้องเปิดเอกสารแบบไหน
            ทั้งหมดอยู่ที่ docs.aws.amazon.com
          </p>
          <DataTable
            caption="ชนิดของเอกสาร AWS"
            head={["อยากรู้ว่า", "เปิด"]}
            rows={[
              ["บริการนี้ทำงานและตั้งค่าอย่างไร", "User Guide หรือ Developer Guide"],
              ["คำสั่งหรือ API นี้รับค่าอะไรบ้าง", "CLI Command Reference หรือ API Reference"],
              ["อยากลองทำตามทีละขั้น", "Tutorial และหัวข้อ Getting started"],
              ["แนวคิดและแนวปฏิบัติที่ดี", "Whitepaper"],
            ]}
          />
          <Note title="ถ้าจะสอบ Cloud Practitioner">
            Whitepaper ที่คอร์สแนะนำให้อ่านคือ Overview of Amazon Web Services
            และ How AWS Pricing Works
          </Note>
        </>
      ),
    },
  ],
  takeaways: [
    "Web service คือซอฟต์แวร์ที่เรียกใช้ผ่านอินเทอร์เน็ตด้วยรูปแบบมาตรฐาน และทุกบริการของ AWS เป็นแบบนี้",
    "บริการของ AWS แบ่งเป็นหมวดและออกแบบให้นำมาต่อกันได้",
    "สั่งงานได้ผ่าน Management Console, AWS CLI และ SDK",
    "CAF มี 6 มุมมอง: Business, People, Governance, Platform, Security, Operations",
    "เลือกบริการจากเป้าหมายของธุรกิจและข้อกำหนดทางเทคนิค แล้วใช้เอกสารเป็นที่พึ่งหลัก",
  ],
  selfCheck: [
    {
      question: "ต้องสร้างเครื่องแบบเดียวกันทุกเช้าวันจันทร์ ควรใช้ทางไหนสั่งงาน",
      answer: "AWS CLI เพราะเขียนเป็น script แล้วให้รันซ้ำได้ ไม่ต้องกดหน้าเว็บเองทุกครั้ง",
    },
    {
      question: "Application ภาษา Python ต้องเก็บไฟล์ที่ผู้ใช้อัปโหลดลง S3 ควรใช้อะไร",
      answer: "SDK เพราะเรียก AWS จากในโค้ดของ application ได้โดยตรง",
    },
    {
      question: "Firewall หน้าเซิร์ฟเวอร์ใน data center เทียบได้กับอะไรใน AWS",
      answer: "Security group ซึ่งคุม traffic เข้าออกของ instance",
    },
    {
      question: "บริษัทกังวลว่าพนักงานยังไม่มีทักษะ cloud เป็นเรื่องของมุมมองไหนใน CAF",
      answer: "People ซึ่งดูเรื่องทักษะ การฝึกอบรม และโครงสร้างทีม",
    },
  ],
};
