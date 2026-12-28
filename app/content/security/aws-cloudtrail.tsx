import { FlowFigure } from "@/components/diagrams/flow-figure";
import { LineAnatomy } from "@/components/diagrams/line-anatomy";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const awsCloudtrail: Lesson = {
  slug: "aws-cloudtrail",
  title: "AWS CloudTrail",
  summary: "กล้องวงจรปิดของ AWS account บันทึกว่าใครทำอะไร เมื่อไร และจากที่ไหน",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076630",
  sections: [
    {
      id: "what",
      title: "ทุกการกระทำคือ API call",
      body: (
        <>
          <p>
            กดปุ่มใน console พิมพ์คำสั่งใน CLI หรือให้โปรแกรมสั่งงาน สุดท้ายคือการเรียก API เหมือนกัน
            CloudTrail บันทึกการเรียกเหล่านี้ แต่ละรายการเรียกว่า <strong>event</strong> ใช้ตรวจสอบย้อนหลัง หาสาเหตุ
            และแสดงหลักฐานให้ผู้ตรวจ
          </p>
          <DataTable
            caption="คำถามที่ event ตอบได้"
            head={["คำถาม", "Field"]}
            rows={[
              ["ใคร", "`userIdentity`"],
              ["เมื่อไร", "`eventTime` เป็นเวลา UTC"],
              ["ทำอะไร", "`eventSource` และ `eventName`"],
              ["ที่ Region ไหน", "`awsRegion`"],
              ["จาก IP อะไร", "`sourceIPAddress`"],
              ["ใช้เครื่องมืออะไร", "`userAgent`"],
              ["ขออะไร และได้อะไรกลับ", "`requestParameters` และ `responseElements`"],
            ]}
          />
        </>
      ),
    },
    {
      id: "read",
      title: "ลองอ่าน event",
      body: (
        <>
          <CodeBlock
            label="ตัวอย่าง CloudTrail event แบบย่อ"
            code={`{
  "eventTime": "2026-03-10T02:14:09Z",
  "userIdentity": { "type": "IAMUser", "userName": "nida" },
  "eventSource": "ec2.amazonaws.com",
  "eventName": "StopInstances",
  "awsRegion": "ap-southeast-1",
  "sourceIPAddress": "203.0.113.25",
  "userAgent": "aws-cli/2.15.0",
  "requestParameters": {
    "instancesSet": { "items": [{ "instanceId": "i-0abc123" }] }
  },
  "responseElements": {
    "instancesSet": { "items": [{
      "instanceId": "i-0abc123",
      "previousState": { "name": "running" },
      "currentState": { "name": "stopping" }
    }] }
  }
}`}
          />
          <p>
            อ่านได้ว่า user ชื่อ nida สั่งหยุด instance ผ่าน AWS CLI ที่ Singapore เวลา 02:14 UTC หรือ 09:14 น. ในไทย
            และเครื่องเปลี่ยนจาก running เป็น stopping ถ้าคำสั่งล้มเหลวจะมี <code>errorCode</code> เช่น AccessDenied
          </p>
        </>
      ),
    },
    {
      id: "history-trail",
      title: "Event history กับ trail",
      body: (
        <>
          <DataTable
            caption="ดูย้อนหลังได้แค่ไหน"
            head={["", "Event history", "Trail"]}
            rows={[
              ["ต้องเปิดไหม", "มีให้ทุก account", "ต้องสร้างเอง"],
              ["เก็บนาน", "90 วันล่าสุด", "นานเท่าที่เราเก็บไว้ใน S3"],
              ["เก็บอะไร", "Management events ในแต่ละ Region", "Management events และเลือกเพิ่ม data events ได้"],
              ["ราคา", "ฟรี", "Management events ชุดแรกส่งฟรี จ่ายค่า S3 และส่วนที่เพิ่ม"],
            ]}
          />
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>
              <strong>Management events</strong> คือการจัดการทรัพยากร เช่น สร้าง bucket หรือแก้ policy
            </li>
            <li>
              <strong>Data events</strong> คือการใช้ข้อมูลข้างใน เช่น อ่านไฟล์ใน S3 มีจำนวนมาก จึงไม่ถูกบันทึกถ้าไม่ได้เปิดเพิ่ม
            </li>
          </ul>
          <Note title="ไฟล์ถูกโหลดไป แต่หาใน CloudTrail ไม่เจอ">
            สาเหตุที่พบบ่อยคือไม่ได้เปิด data events ของ bucket นั้นไว้ก่อน เปิดทีหลังแล้วดูย้อนไม่ได้
          </Note>
        </>
      ),
    },
    {
      id: "files",
      title: "หาไฟล์ log ใน S3",
      body: (
        <>
          <p>Trail ส่งไฟล์ JSON ที่บีบอัดแล้วเข้า S3 path แบ่งตาม account, Region และวัน</p>
          <LineAnatomy
            parts={[
              { text: "my-bucket", label: "Bucket", detail: "ที่เลือกตอนสร้าง trail" },
              { text: "/AWSLogs/" },
              { text: "123456789012", label: "Account ID" },
              { text: "/CloudTrail/" },
              { text: "ap-southeast-1", label: "Region" },
              { text: "/" },
              { text: "2026/03/10", label: "วันที่", detail: "ปี เดือน วัน แบบ UTC" },
              { text: "/" },
              { text: "….json.gz", label: "ไฟล์", detail: "ต้องคลาย gzip ก่อนอ่าน" },
            ]}
            caption="เปิดเองทีละไฟล์ลำบาก งานจริงมักใช้ Amazon Athena ค้นด้วย SQL"
          />
          <p>
            สไลด์บอกว่าใช้เวลาส่งเฉลี่ย 15 นาที เอกสารปัจจุบันบอกว่าประมาณ 5 นาทีและไม่รับประกัน
            จึงไม่เหมาะกับงานที่ต้องตอบทันทีในระดับวินาที
          </p>
        </>
      ),
    },
    {
      id: "practices",
      title: "ตั้งค่าให้เชื่อถือได้",
      body: (
        <>
          <StepList
            steps={[
              { title: "เปิดทุก Region", detail: "คนร้ายชอบใช้ Region ที่เราไม่เคยเข้าไปดู" },
              { title: "เปิด log file integrity validation", detail: "ตรวจได้ว่าไฟล์ log ถูกแก้หรือลบหลังส่งหรือไม่" },
              { title: "รวมทุก account ไว้ bucket เดียว", detail: "ค้นง่าย และควรอยู่ใน account แยกที่คนทั่วไปเข้าไม่ได้" },
              { title: "จำกัดคนเข้าถึง bucket", detail: "เปิด MFA delete ด้วย เพราะคนร้ายมักลบ log เพื่อกลบร่องรอย" },
              { title: "ต่อกับ CloudWatch", detail: "ตั้งแจ้งเตือน เช่น มีคน login ด้วย root หรือมีการปิด CloudTrail" },
            ]}
          />
          <FlowFigure
            nodes={[
              { name: "มีคนใช้ root", detail: "Login เข้า console" },
              { name: "CloudTrail", detail: "บันทึก event" },
              { name: "CloudWatch", detail: "ตรงเงื่อนไข alarm" },
              { name: "Amazon SNS", detail: "ส่งอีเมลหาทีม" },
            ]}
            caption="ตัวอย่างการแจ้งเตือนจาก event"
          />
        </>
      ),
    },
  ],
  takeaways: [
    "CloudTrail ตอบว่าใครทำอะไร เมื่อไร จากไหน",
    "Event history ดูได้ 90 วัน อยากเก็บนานกว่านั้นให้สร้าง trail ลง S3",
    "Data events ต้องเปิดเพิ่มเอง",
    "เปิดทุก Region ตรวจ integrity และจำกัดคนที่แตะ log ได้",
  ],
  selfCheck: [
    { question: "อยากรู้ว่าใครลบ security group เมื่อวาน ดูที่ไหน", answer: "CloudTrail event history ค้น event name `DeleteSecurityGroup` ใน Region นั้น ไม่ต้องสร้าง trail ก่อน" },
    { question: "กฎให้เก็บ log 1 ปี event history พอไหม", answer: "ไม่พอ เพราะเก็บ 90 วัน ต้องสร้าง trail ส่งเข้า S3 แล้วตั้งอายุการเก็บเอง" },
    { question: "CloudTrail กับ CloudWatch ต่างกันอย่างไร", answer: "CloudTrail บันทึกว่าใครเรียก API อะไร ส่วน CloudWatch ดูสุขภาพของระบบ เช่น CPU, log ของแอป และตั้ง alarm" },
  ],
};
