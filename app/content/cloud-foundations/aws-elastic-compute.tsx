import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { InstanceLifecycle } from "@/components/diagrams/instance-lifecycle";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const awsElasticCompute: Lesson = {
  slug: "aws-elastic-compute",
  title: "AWS Elastic Compute",
  summary: "Amazon EC2 คืออะไร ต้องเลือกอะไรบ้างก่อนเปิดเครื่อง และจ่ายเงินแบบไหนถึงคุ้ม",
  sourceUrl:
    "https://awsrestart.instructure.com/courses/4839/modules/items/3076537",
  sections: [
    {
      id: "compute-options",
      title: "ทางเลือกในการรันโปรแกรมบน AWS",
      body: (
        <>
          <p>
            เรียงจากคุมเองได้มากที่สุดไปน้อยที่สุด
            ยิ่งลงมาข้างล่าง ยิ่งดูแลน้อยลงและ deploy ได้เร็วขึ้น
          </p>
          <DataTable
            caption="ทางเลือกด้าน compute"
            head={["แบบ", "บริการ", "เราดูแล"]}
            rows={[
              ["Virtual machine", "Amazon EC2, Amazon Lightsail", "OS, runtime และ application"],
              ["Container", "Amazon ECS", "Container image และการตั้งค่า"],
              ["PaaS", "AWS Elastic Beanstalk", "โค้ดของ application"],
              ["Serverless", "AWS Lambda, AWS Fargate", "โค้ดหรือ container เท่านั้น"],
            ]}
          />
          <p>
            มีแบบเฉพาะทางด้วย เช่น AWS Outposts ที่นำเครื่องของ AWS มาตั้งในองค์กร
            และ AWS Batch สำหรับรันงานเป็นชุด
          </p>
        </>
      ),
    },
    {
      id: "ec2",
      title: "Amazon EC2 คืออะไร",
      body: (
        <>
          <p>
            EC2 ให้เช่า virtual machine เรียกว่า <strong>instance</strong>{" "}
            เราคุม OS ได้เต็มที่ ทั้ง Linux และ Windows
            ใช้แทนเซิร์ฟเวอร์จริงได้แทบทุกงาน เช่น web server, database server
            หรือ game server
          </p>
          <DefinitionGrid
            items={[
              { term: "Elastic", description: "เพิ่มลดจำนวนเครื่อง หรือเปลี่ยนขนาดเครื่องได้" },
              { term: "Compute", description: "ให้ CPU และ memory สำหรับรันงาน" },
              { term: "Cloud", description: "เครื่องอยู่ใน data center ของ AWS" },
            ]}
          />
          <Note title="แก้ปัญหาอะไร">
            เซิร์ฟเวอร์ที่ซื้อเองมักเผื่อไว้สำหรับช่วงที่งานมากที่สุด
            เวลาส่วนใหญ่จึงว่าง EC2 ให้เปิดเท่าที่ใช้แล้วปิดได้
          </Note>
        </>
      ),
    },
    {
      id: "launch-decisions",
      title: "9 เรื่องที่ต้องเลือกตอนเปิดเครื่อง",
      body: (
        <>
          <p>
            ข้อที่ขาดไม่ได้คือ AMI กับ instance type ที่เหลือมีค่าเริ่มต้นให้
            แต่ควรเข้าใจก่อนกดผ่าน
          </p>
          <DetailExplorer
            items={[
              {
                name: "1. AMI",
                summary: "แม่แบบของเครื่อง มี OS และอาจมีซอฟต์แวร์มาด้วย",
                points: [
                  { term: "Quick Start", description: "Linux และ Windows ที่ AWS เตรียมไว้" },
                  { term: "My AMIs", description: "แม่แบบที่เราสร้างเอง" },
                  { term: "AWS Marketplace", description: "แม่แบบพร้อมซอฟต์แวร์จากบริษัทอื่น" },
                  { term: "Community AMIs", description: "ใครก็แชร์ได้ AWS ไม่ได้ตรวจ ไม่ควรใช้กับงานจริง" },
                ],
              },
              {
                name: "2. Instance type",
                summary: "ขนาดของ CPU, memory, storage และ network",
                points: ["เริ่มจากถามว่าเครื่องนี้จะใช้ทำอะไร", "รายละเอียดอยู่ในหัวข้อถัดไป"],
              },
              {
                name: "3. Network",
                summary: "เครื่องจะอยู่ที่ไหนและเข้าจากอินเทอร์เน็ตได้หรือไม่",
                points: [
                  "เลือก Region ก่อน แล้วเลือก VPC และ subnet ซึ่งเป็นตัวกำหนด AZ",
                  "เลือกว่าจะให้ public IP หรือไม่ ฐานข้อมูลไม่ควรมี",
                ],
              },
              {
                name: "4. IAM role",
                summary: "ให้โปรแกรมในเครื่องเรียกบริการอื่นได้ (ไม่บังคับ)",
                points: [
                  "เช่น ให้ web server อ่านไฟล์จาก S3",
                  "ห้ามเก็บ access key ไว้ในเครื่อง ใช้ role แทน และแนบทีหลังได้",
                ],
              },
              {
                name: "5. User data",
                summary: "Script ที่รันตอนเปิดเครื่องครั้งแรก (ไม่บังคับ)",
                points: ["ใช้อัปเดต OS และติดตั้งโปรแกรมให้อัตโนมัติ", "รันด้วยสิทธิ์สูงสุดของ OS และโดยปกติรันครั้งเดียว"],
              },
              {
                name: "6. Storage",
                summary: "ดิสก์ของเครื่อง",
                points: ["Root volume เก็บ OS และเพิ่มดิสก์อื่นได้", "เลือกขนาด ชนิด การเข้ารหัส และจะลบพร้อมเครื่องหรือไม่"],
              },
              {
                name: "7. Tags",
                summary: "ป้ายชื่อแบบ key กับ value",
                points: [
                  "เช่น Name = My Web Server หรือ Environment = Test",
                  "ช่วยค้นหา แยกค่าใช้จ่าย และทำงานอัตโนมัติ ตัวพิมพ์เล็กใหญ่ถือว่าต่างกัน",
                ],
              },
              {
                name: "8. Security group",
                summary: "Firewall ของเครื่อง",
                points: [
                  "กำหนด protocol, port และต้นทางที่ให้เข้าได้",
                  "ขาเข้าปิดหมดจนกว่าจะเปิด ขาออกเปิดหมดเป็นค่าเริ่มต้น",
                  "แก้กฎแล้วมีผลกับทุกเครื่องที่ใช้กลุ่มนั้น",
                ],
              },
              {
                name: "9. Key pair",
                summary: "กุญแจสำหรับเข้าเครื่องแทนรหัสผ่าน",
                points: [
                  "AWS เก็บ public key เราเก็บ private key",
                  "ดาวน์โหลด private key ได้ครั้งเดียวตอนสร้าง หายแล้วขอใหม่ไม่ได้",
                  "Linux ใช้กับ SSH ส่วน Windows ใช้ถอดรหัสผ่านของ Administrator",
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "ami",
      title: "ทำไมต้องใช้ AMI",
      body: (
        <>
          <FlowFigure
            nodes={[
              { name: "ตั้งค่าเครื่องหนึ่ง", detail: "ลงโปรแกรมให้พร้อม" },
              { name: "สร้าง AMI", detail: "บันทึกเป็นแม่แบบ" },
              { name: "เปิดกี่เครื่องก็ได้", detail: "ทุกเครื่องเหมือนกัน" },
            ]}
            caption="ตั้งค่าครั้งเดียวแล้วใช้ซ้ำ"
          />
          <DefinitionGrid
            items={[
              { term: "Repeatability", description: "เปิดเครื่องซ้ำได้แม่นยำทุกครั้ง" },
              { term: "Reusability", description: "ได้เครื่องที่ตั้งค่าเหมือนกันทั้งกลุ่ม" },
              { term: "Recoverability", description: "เครื่องเสียก็เปิดใหม่จาก AMI เดิม" },
            ]}
          />
        </>
      ),
    },
    {
      id: "instance-types",
      title: "อ่านชื่อและเลือก instance type",
      body: (
        <>
          <p>
            ชื่ออย่าง <strong>t3.large</strong> แบ่งเป็นสามส่วน: t คือ family, 3 คือรุ่น
            และ large คือขนาด รุ่นที่ใหม่กว่ามักเร็วกว่าและคุ้มกว่า
          </p>
          <DataTable
            caption="ขนาดของ T3"
            head={["ชื่อ", "vCPU", "Memory (GiB)"]}
            rows={[
              ["t3.nano", "2", "0.5"],
              ["t3.micro", "2", "1"],
              ["t3.small", "2", "2"],
              ["t3.medium", "2", "4"],
              ["t3.large", "2", "8"],
              ["t3.xlarge", "4", "16"],
              ["t3.2xlarge", "8", "32"],
            ]}
          />
          <p>
            Memory เพิ่มเป็นสองเท่าทุกขั้น แต่ vCPU เริ่มเพิ่มที่ xlarge
            ขนาดใหญ่ขึ้นมักได้ network เร็วขึ้นด้วย
          </p>
          <DataTable
            caption="กลุ่มของ instance type"
            head={["กลุ่ม", "ตัวอย่าง family", "เหมาะกับ"]}
            rows={[
              ["General purpose", "T, M", "เว็บ ระบบทดสอบ งานทั่วไป"],
              ["Compute optimized", "C", "คำนวณหนัก เช่น เข้ารหัสวิดีโอ เกม"],
              ["Memory optimized", "R, X", "ฐานข้อมูลใน memory วิเคราะห์ข้อมูล"],
              ["Accelerated computing", "P, G", "Machine learning งานกราฟิก"],
              ["Storage optimized", "I, D", "อ่านเขียนดิสก์หนัก ระบบไฟล์แบบกระจาย"],
            ]}
          />
          <Note title="T ต่างจากตัวอื่นตรงไหน">
            T เป็นแบบ burstable มีความเร็วพื้นฐานระดับหนึ่งและเร่งได้เป็นช่วง ๆ
            เหมาะกับเว็บที่ว่างเป็นส่วนใหญ่ ไม่เหมาะกับงานที่ใช้ CPU เต็มตลอดเวลา
          </Note>
          <p>
            ถ้าหลายเครื่องต้องคุยกันตลอด ให้วางใกล้กันด้วย{" "}
            <strong>cluster placement group</strong> และใช้{" "}
            <strong>enhanced networking</strong> ซึ่งลด latency และส่งข้อมูลได้มากขึ้น
          </p>
        </>
      ),
    },
    {
      id: "storage",
      title: "EBS กับ instance store",
      body: (
        <>
          <DataTable
            caption="เปรียบเทียบ EBS กับ instance store"
            head={["", "Amazon EBS", "Instance store"]}
            rows={[
              ["อยู่ที่ไหน", "แยกจากเครื่อง ต่อผ่านเครือข่าย", "ดิสก์ที่ติดกับ host"],
              ["Reboot", "ข้อมูลอยู่", "ข้อมูลอยู่"],
              ["Stop แล้ว start", "ข้อมูลอยู่", "ข้อมูลหาย"],
              ["Terminate", "ตามที่ตั้งไว้ โดย root volume ลบเป็นค่าเริ่มต้น", "ข้อมูลหาย"],
              ["เหมาะกับ", "OS และฐานข้อมูล", "Cache และไฟล์ชั่วคราว"],
            ]}
          />
          <p>
            ถ้าหลายเครื่องต้องใช้ไฟล์ร่วมกันให้ดู EFS
            และถ้าเป็นไฟล์จำนวนมากที่เปิดผ่านเว็บให้ดู S3
            แต่สองตัวนี้ใช้เป็น root volume ไม่ได้
          </p>
        </>
      ),
    },
    {
      id: "lifecycle",
      title: "วงจรชีวิตของ instance",
      body: (
        <>
          <p>กดปุ่มเพื่อเปลี่ยนสถานะ แล้วดูว่าค่าใช้จ่ายและข้อมูลเป็นอย่างไร</p>
          <InstanceLifecycle />
          <p>
            Stop เหมือนปิดคอมพิวเตอร์ ส่วน terminate เหมือนทิ้งเครื่อง
            ถ้าอยากให้ public IP ไม่เปลี่ยนเมื่อเปิดใหม่ ต้องใช้ Elastic IP
          </p>
        </>
      ),
    },
    {
      id: "cli",
      title: "เปิดเครื่องด้วยคำสั่ง",
      body: (
        <>
          <p>ทุกอย่างที่เลือกในหน้าเว็บ เขียนเป็นคำสั่งเดียวได้</p>
          <CodeBlock
            label="คำสั่งเปิด EC2 instance"
            code={`aws ec2 run-instances \\
  --image-id ami-xxxxxxxx \\
  --instance-type t3.micro \\
  --count 1 \\
  --key-name my-key \\
  --security-group-ids sg-xxxxxxxx \\
  --user-data file://setup.sh \\
  --region ap-southeast-1`}
          />
          <p>และ setup.sh ที่ใช้เป็น user data อาจหน้าตาแบบนี้</p>
          <CodeBlock
            label="ตัวอย่าง user data"
            code={`#!/bin/bash
yum update -y          # อัปเดต OS
yum install -y httpd   # ติดตั้ง web server
systemctl enable --now httpd`}
          />
          <p>
            คำสั่งจะสำเร็จเมื่อ key pair และ security group มีอยู่แล้ว
            เรามีสิทธิ์พอ และ AMI อยู่ใน Region เดียวกัน
            เพราะรหัส AMI ของแต่ละ Region ไม่เหมือนกัน
          </p>
        </>
      ),
    },
    {
      id: "pricing",
      title: "เลือกวิธีจ่ายเงิน",
      body: (
        <>
          <DetailExplorer
            items={[
              {
                name: "On-Demand",
                summary: "จ่ายตามเวลาที่ใช้ ไม่มีข้อผูกมัด",
                points: ["ราคาต่อชั่วโมงสูงกว่าแบบอื่น แต่ยืดหยุ่นที่สุด", "งานที่คาดเดาไม่ได้ ทดสอบ หรือใช้ช่วงสั้น"],
              },
              {
                name: "Reserved",
                summary: "ผูกมัด 1 หรือ 3 ปี แลกส่วนลด",
                points: ["จ่ายล่วงหน้าทั้งหมด บางส่วน หรือไม่จ่ายก็ได้", "งานที่เปิดตลอดและรู้ขนาดแน่นอน"],
              },
              {
                name: "Spot",
                summary: "ใช้เครื่องที่ว่างอยู่ ถูกที่สุด แต่ถูกเรียกคืนได้",
                points: [
                  "AWS เตือนล่วงหน้า 2 นาทีก่อนเรียกคืน",
                  "งานที่หยุดแล้วทำต่อได้ เช่น ประมวลผลข้อมูลเป็นชุด",
                ],
              },
              {
                name: "Dedicated Hosts",
                summary: "ได้เครื่องจริงทั้งเครื่องคนเดียว",
                points: ["ใช้ license เดิมที่นับตาม socket หรือ core ได้", "งานที่มีข้อกำหนดด้านกฎหมาย"],
              },
              {
                name: "Dedicated Instances",
                summary: "ใช้ hardware ที่ไม่แบ่งกับลูกค้ารายอื่น",
                points: ["ต่างจาก Dedicated Hosts ตรงที่เราไม่เห็นและไม่ได้เลือกเครื่องจริง"],
              },
            ]}
          />
          <Note title="Spot ไม่ต้องประมูลแล้ว">
            บทเรียนบอกว่าต้องเสนอราคา แต่ AWS เลิกระบบประมูลไปตั้งแต่ปี 2017
            ตอนนี้จ่ายราคา Spot ขณะนั้น และจะตั้งราคาสูงสุดหรือไม่ก็ได้
          </Note>
          <p>
            ระบบจริงมักผสมกัน เช่น จอง Reserved สำหรับจำนวนเครื่องที่ต้องมีเสมอ ใช้ On-Demand
            ในช่วงคนเยอะ และใช้ Spot กับงานเบื้องหลัง
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "EC2 คือ virtual machine บน cloud ที่เราคุม OS เองได้เต็มที่",
    "AMI บอกว่าในเครื่องมีอะไร ส่วน instance type บอกว่าเครื่องแรงแค่ไหน",
    "Security group เป็น firewall ของเครื่อง และ IAM role ใช้แทนการเก็บ access key ในเครื่อง",
    "Stop แล้วข้อมูลใน EBS ยังอยู่ แต่ใน instance store หาย",
    "On-Demand ยืดหยุ่น Reserved คุ้มเมื่อใช้ยาว Spot ถูกแต่ถูกเรียกคืนได้ Dedicated Hosts เหมาะกับ license และข้อกำหนด",
  ],
  selfCheck: [
    {
      question: "c5.xlarge บอกอะไรเราบ้าง",
      answer: "Family C เน้นการคำนวณ รุ่นที่ 5 ขนาด xlarge",
    },
    {
      question: "Stop instance ไว้ทั้งเดือน ทำไมยังมีค่าใช้จ่าย",
      answer: "ค่าเครื่องหยุดคิด แต่ EBS volume ยังเก็บข้อมูลอยู่จึงคิดค่าพื้นที่ต่อ",
    },
    {
      question: "โปรแกรมบน EC2 ต้องอ่านไฟล์จาก S3 ควรให้สิทธิ์อย่างไร",
      answer: "แนบ IAM role ที่อ่าน bucket นั้นได้ ไม่ควรใส่ access key ไว้ในเครื่อง",
    },
    {
      question: "งานแปลงวิดีโอตอนกลางคืนที่หยุดแล้วเริ่มต่อได้ ควรจ่ายแบบไหน",
      answer: "Spot เพราะถูกที่สุดและงานทนต่อการถูกเรียกเครื่องคืนได้",
    },
    {
      question: "เปิดเว็บบน EC2 แล้วเข้าไม่ได้ ทั้งที่ web server ทำงานอยู่ ควรดูอะไรก่อน",
      answer: "Security group ว่าเปิด port 80 หรือ 443 ขาเข้าไว้หรือยัง แล้วดูว่าเครื่องมี public IP หรือไม่",
    },
  ],
};
