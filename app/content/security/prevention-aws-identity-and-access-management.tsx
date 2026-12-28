import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { PolicyEvaluator } from "@/components/diagrams/policy-evaluator";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const preventionAwsIam: Lesson = {
  slug: "prevention-aws-identity-and-access-management",
  title: "Prevention: AWS Identity and Access Management (IAM)",
  summary: "User, group, role และ policy ทำงานร่วมกันอย่างไร และ IAM ตัดสินว่าอนุญาตหรือปฏิเสธจากอะไร",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076624",
  sections: [
    {
      id: "what",
      title: "IAM คุมประตูทุกบานของ AWS",
      body: (
        <>
          <p>
            <strong>AWS Identity and Access Management (IAM)</strong> กำหนดว่าใครเข้า AWS ได้ และทำอะไรกับทรัพยากรไหนได้
            ใช้ฟรี และเป็นบริการแบบ global ตั้งครั้งเดียวมีผลทุก Region
          </p>
          <FlowFigure
            nodes={[
              { name: "Principal", detail: "คนหรือโปรแกรมที่ส่งคำขอ" },
              { name: "Authentication", detail: "ยืนยันว่าเป็นใคร" },
              { name: "Authorization", detail: "ตรวจ policy" },
              { name: "Action", detail: "เช่น เปิด instance หรืออ่านไฟล์" },
            ]}
            caption="ทุกคำขอผ่านเส้นทางนี้ ไม่ว่ามาจาก console, CLI หรือ SDK"
          />
        </>
      ),
    },
    {
      id: "identities",
      title: "Root, user, group และ role",
      body: (
        <>
          <DetailExplorer
            items={[
              {
                name: "Root user",
                summary: "บัญชีแรกที่ได้ตอนเปิด AWS account ทำได้ทุกอย่างและจำกัดด้วย IAM policy ไม่ได้",
                points: [
                  "Login ด้วยอีเมลที่ใช้สมัคร",
                  "ใช้เฉพาะงานที่ต้องเป็น root เท่านั้น",
                  "เปิด MFA และอย่าสร้าง access key ให้",
                ],
              },
              {
                name: "User",
                summary: "ตัวตนถาวรของคนหรือโปรแกรมหนึ่งตัว",
                points: [
                  "สร้างใหม่ยังไม่มีรหัสและไม่มีสิทธิ์ ต้องให้ทีละอย่าง",
                  "มีรหัสผ่านสำหรับ console หรือ access key สำหรับ CLI",
                ],
              },
              {
                name: "Group",
                summary: "กลุ่มของ user เอาไว้ให้สิทธิ์ทีเดียว",
                points: [
                  "User หนึ่งคนอยู่ได้หลายกลุ่ม แต่ใส่กลุ่มซ้อนกลุ่มไม่ได้",
                  "ไม่มีกลุ่มเริ่มต้นที่รวมทุกคนไว้ให้",
                  "ย้ายแผนกก็ย้ายกลุ่ม ไม่ต้องไล่แก้สิทธิ์",
                ],
              },
              {
                name: "Role",
                summary: "หมวกที่ใครได้รับอนุญาตก็หยิบมาสวมชั่วคราว",
                points: [
                  "ได้ credential ชั่วคราวที่หมดอายุเอง ไม่มีรหัสผ่านถาวรให้หลุด",
                  { term: "Trust policy", description: "ใครสวมได้" },
                  { term: "Permissions policy", description: "สวมแล้วทำอะไรได้" },
                  "ใช้กับ EC2, Lambda, คนจากอีก account และ federated user",
                ],
              },
            ]}
          />
          <p>
            ตัวอย่างที่เจอบ่อยคือโปรแกรมบน EC2 ต้องอ่านไฟล์ใน S3 อย่าฝัง access key ในโค้ด ให้ติด role กับ instance
            แล้ว AWS จะส่ง credential ชั่วคราวและหมุนให้เอง
          </p>
          <Note title="คำแนะนำปัจจุบันเรื่องคน">
            สไลด์ให้สร้าง IAM user สำหรับทุกคน ปัจจุบัน AWS แนะนำให้คนเข้าผ่าน IAM Identity Center หรือ federation
            เพื่อได้ credential ชั่วคราว และเหลือ IAM user ไว้เฉพาะกรณีที่ใช้ทางอื่นไม่ได้
          </Note>
        </>
      ),
    },
    {
      id: "credentials",
      title: "Credential แต่ละแบบ",
      body: (
        <>
          <DataTable
            caption="ชนิดของ security credential"
            head={["Credential", "ใช้ทำอะไร"]}
            rows={[
              ["อีเมลและรหัสผ่าน", "Login เป็น root user"],
              ["IAM user name และรหัสผ่าน", "Login เข้า console พร้อมเลข account"],
              ["Access key ID และ secret access key", "เรียกผ่าน CLI, SDK และ API"],
              ["MFA", "ชั้นที่สองของ root และ IAM user"],
              ["Key pair", "ใช้กับบางบริการ เช่น SSH เข้า EC2"],
            ]}
          />
          <p>
            Secret access key เห็นได้ครั้งเดียวตอนสร้าง ถ้าหายต้องสร้างใหม่ และห้าม commit ลง Git
            คนร้ายมีโปรแกรมไล่หา key ใน repository สาธารณะอยู่ตลอด
          </p>
          <p>
            MFA ของ IAM ใช้ passkey, security key หรือแอปสร้างรหัส เช่น Google Authenticator สไลด์พูดถึงการรับรหัสทางอีเมลและ SMS
            ซึ่งไม่อยู่ในตัวเลือกของ IAM user ในปัจจุบัน
          </p>
        </>
      ),
    },
    {
      id: "evaluation",
      title: "IAM ตัดสินอย่างไร",
      body: (
        <>
          <p>ค่าเริ่มต้นคือปฏิเสธ ต้องมี Allow จึงผ่าน และถ้ามี Deny แม้ข้อเดียวจะชนะทุกอย่าง ลองติ๊กดู</p>
          <PolicyEvaluator
            request="ลบไฟล์ใน bucket ชื่อ reports"
            statements={[
              { name: "`s3:*` จาก group Developers", effect: "Allow" },
              { name: "`s3:DeleteObject` จาก policy ของ user", effect: "Allow" },
              { name: "`s3:DeleteObject` จาก policy ป้องกันการลบ", effect: "Deny" },
            ]}
          />
          <p>
            ลำดับของ policy ไม่มีผล IAM อ่านทุกข้อแล้วค่อยสรุป นี่คือกรณีพื้นฐานใน account เดียว
            ในองค์กรใหญ่ยังมีเพดานสิทธิ์อื่น เช่น service control policy ที่ต้องผ่านด้วย
          </p>
        </>
      ),
    },
    {
      id: "policies",
      title: "อ่าน policy ให้เป็น",
      body: (
        <>
          <p>Policy เป็นเอกสาร JSON ตัวอย่างนี้ให้ดูรายชื่อและอ่านไฟล์ใน bucket เดียว</p>
          <CodeBlock
            label="ตัวอย่าง IAM policy"
            code={`{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::reports"
    },
    {
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::reports/*"
    }
  ]
}`}
          />
          <DataTable
            caption="ส่วนต่าง ๆ ของ statement"
            head={["ส่วน", "ความหมาย"]}
            rows={[
              ["`Version`", "รุ่นของภาษา policy ใช้ `2012-10-17` เสมอ ไม่ใช่วันที่เราเขียน"],
              ["`Effect`", "`Allow` หรือ `Deny`"],
              ["`Action`", "คำสั่งของบริการ เช่น `s3:GetObject`"],
              ["`Resource`", "ทำกับอะไร ระบุด้วย ARN ตัว bucket กับไฟล์ข้างใน (`/*`) เป็นคนละ ARN"],
              ["`Condition`", "เงื่อนไขเพิ่ม เช่น ต้องมาจาก IP นี้ หรือต้องใช้ MFA"],
              ["`Principal`", "ใคร มีเฉพาะใน policy ที่ติดกับทรัพยากร"],
            ]}
          />
          <DataTable
            caption="Policy ติดไว้ที่ไหน"
            head={["แบบ", "ติดกับ", "จุดสังเกต"]}
            rows={[
              ["Identity-based", "User, group หรือ role", "ไม่มี `Principal`"],
              ["Resource-based", "ทรัพยากร เช่น S3 bucket", "มี `Principal` และเป็น inline เสมอ"],
            ]}
          />
          <p>
            Identity-based แบ่งเป็น <strong>managed</strong> ที่ใช้ซ้ำได้หลายที่ กับ <strong>inline</strong> ที่ฝังอยู่กับตัวเดียว
            ถ้าหลายคนต้องใช้ policy เดียวกัน ให้ติดที่ group ไม่ใช่ติดทีละคน
          </p>
          <Note title="ตัวอย่างในสไลด์ติดป้ายผิดแบบ">
            สไลด์เรียก policy ตัวอย่างของ DynamoDB กับ S3 ว่า resource-based แต่ไม่มี <code>Principal</code> และอ้างถึงสองบริการพร้อมกัน
            จึงเป็น identity-based
          </Note>
        </>
      ),
    },
    {
      id: "practice",
      title: "นิสัยที่ควรมี",
      body: (
        <>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>ให้สิทธิ์น้อยที่สุดที่ทำงานได้ แล้วค่อยเพิ่มเมื่อจำเป็น</li>
            <li>ใช้ role แทน access key ทุกครั้งที่ทำได้</li>
            <li>เปิด MFA โดยเฉพาะบัญชีที่มีสิทธิ์สูง</li>
            <li>ลบ user, key และสิทธิ์ที่ไม่ได้ใช้</li>
            <li>ทดสอบ policy ด้วย IAM policy simulator ก่อนใช้จริง</li>
          </ul>
        </>
      ),
    },
  ],
  takeaways: [
    "User เป็นตัวตนถาวร, group รวม user, role ให้สิทธิ์ชั่วคราว, policy บอกว่าทำอะไรได้",
    "ปฏิเสธไว้ก่อน, Allow ทำให้ผ่าน และ Deny ชนะเสมอ",
    "อย่าใช้ root ทำงานประจำวัน",
    "โปรแกรมบน AWS ใช้ role ไม่ใช่ access key",
  ],
  selfCheck: [
    { question: "User ใหม่ที่ยังไม่ได้ติด policy อ่าน S3 ได้ไหม", answer: "ไม่ได้ เพราะเป็น implicit deny ต้องมี Allow ก่อน" },
    { question: "Group ให้ `s3:*` แต่ user มี Deny `s3:DeleteBucket` ลบ bucket ได้ไหม", answer: "ไม่ได้ Explicit deny ชนะ Allow เสมอ แต่ทำอย่างอื่นกับ S3 ได้" },
    { question: "Trust policy กับ permissions policy ของ role ต่างกันอย่างไร", answer: "Trust policy บอกว่าใครสวม role ได้ ส่วน permissions policy บอกว่าสวมแล้วทำอะไรได้" },
    { question: "Lambda ต้องเขียน DynamoDB ควรให้สิทธิ์แบบไหน", answer: "ใช้ role ที่ Lambda สวมได้ แล้วให้สิทธิ์เขียนเฉพาะ table นั้น ไม่ฝัง access key ในโค้ด" },
  ],
};
