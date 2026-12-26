import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const awsS3Demonstration: Lesson = {
  slug: "aws-s3-demonstration",
  title: "AWS S3 Demonstration",
  summary: "สรุปจากวิดีโอสาธิต: สร้าง bucket อัปโหลดไฟล์ และดูว่าทำไมไฟล์ถึงยังเปิดจากข้างนอกไม่ได้",
  sourceUrl:
    "https://awsrestart.instructure.com/courses/4839/modules/items/3076535",
  sections: [
    {
      id: "before",
      title: "ก่อนเริ่ม",
      body: (
        <>
          <p>
            วิดีโอยาวประมาณ 21 นาที ทำทุกอย่างผ่าน console ของ S3
            หน้ารายชื่อ bucket แสดงของทุก Region รวมกัน
            ทั้งที่แต่ละ bucket อยู่ใน Region ของตัวเอง
          </p>
          <Note title="หน้าจอไม่เหมือนในวิดีโอ">
            วิดีโออัดราวปี 2020 ตอนนี้ console รวมทุกอย่างไว้ในหน้าเดียวแทนการกด Next
            ทีละขั้น แต่หัวข้อที่ต้องตัดสินใจยังเหมือนเดิม
          </Note>
        </>
      ),
    },
    {
      id: "create-bucket",
      title: "สร้าง bucket",
      body: (
        <>
          <StepList
            steps={[
              {
                title: "ตั้งชื่อ",
                detail:
                  "ใช้ตัวพิมพ์เล็ก ตัวเลข และขีดกลาง วิดีโอลองชื่อ test แล้วไม่ผ่านเพราะมีคนใช้แล้ว และลองตัวพิมพ์ใหญ่ก็ไม่ผ่านเพราะใช้ใน URL ไม่ได้",
              },
              {
                title: "เลือก Region",
                detail:
                  "ดูจากข้อกฎหมาย ราคา ระยะห่างจากผู้ใช้ หรือเลือกที่ไกลออกไปเพื่อเก็บสำเนาไว้กู้ระบบ",
              },
              {
                title: "ตั้งค่าเพิ่มเติม",
                detail: "ข้ามได้ทั้งหมดแล้วกลับมาแก้ทีหลัง วิดีโอใช้ค่าเริ่มต้นทุกข้อ",
              },
              {
                title: "กำหนดการเข้าถึง",
                detail: "Block all public access เปิดอยู่แล้ว ให้ปล่อยไว้แบบนั้น",
              },
              {
                title: "ตรวจทานแล้วสร้าง",
                detail: "ได้ bucket ว่าง ๆ พร้อมใช้ภายในไม่กี่วินาที",
              },
            ]}
          />
          <DataTable
            caption="ตัวเลือกตอนสร้าง bucket"
            head={["ตัวเลือก", "ทำอะไร", "ข้อควรรู้"]}
            rows={[
              ["Versioning", "เก็บทุกเวอร์ชันของไฟล์ กู้คืนเมื่อลบหรือเขียนทับผิด", "จ่ายค่าเก็บทุกเวอร์ชัน"],
              ["Server access logging", "บันทึกคำขอที่เข้ามายัง bucket", "ต้องมีที่เก็บ log"],
              ["Object-level logging", "บันทึกว่าใครเรียกใช้ object ผ่าน CloudTrail", "มีค่าใช้จ่ายเพิ่ม"],
              ["Tags", "ป้ายบอกเจ้าของหรือโปรเจกต์", "ช่วยแยกค่าใช้จ่าย"],
              ["Default encryption", "เข้ารหัสไฟล์ให้อัตโนมัติ", "ตั้งแต่มกราคม 2023 S3 เข้ารหัส object ใหม่ให้เสมอ"],
            ]}
          />
        </>
      ),
    },
    {
      id: "upload",
      title: "อัปโหลดไฟล์",
      body: (
        <>
          <StepList
            steps={[
              { title: "เปิด bucket แล้วเลือก Upload", detail: "เพิ่มไฟล์จากเครื่อง" },
              { title: "ดูสิทธิ์", detail: "เจ้าของอ่านและเขียนได้คนเดียว ให้บัญชีอื่นเพิ่มได้ถ้าต้องการ" },
              { title: "เลือก storage class", detail: "ค่าเริ่มต้นคือ Standard และเปลี่ยนทีหลังได้" },
              { title: "อัปโหลด", detail: "มีแถบแสดงความคืบหน้า เสร็จแล้วไฟล์จะกลายเป็น object ใน bucket" },
            ]}
          />
          <p>
            เมื่อกดดู object จะเห็นข้อมูลกำกับ เช่น เจ้าของ วันที่แก้ไข
            storage class การเข้ารหัส และ object URL
          </p>
          <Note title="Folder ใน S3 ไม่ใช่ folder จริง">
            Console แสดงให้ดูเหมือน folder แต่ที่จริงเป็นแค่ชื่อ key ที่มีเครื่องหมาย /
            คั่น เช่น trip/beach.jpg ใช้จัดระเบียบและค้นหาเท่านั้น
          </Note>
        </>
      ),
    },
    {
      id: "public-access",
      title: "ทำไมเปิด URL แล้วเข้าไม่ได้",
      body: (
        <>
          <p>
            วิดีโอลองเปิด object URL จากเบราว์เซอร์แล้วถูกปฏิเสธ
            เพราะทุกอย่างใน S3 ปิดไว้ตั้งแต่ต้น การเปิดให้สาธารณะต้องทำสองชั้น
          </p>
          <StepList
            steps={[
              {
                title: "ปิด Block public access ของ bucket",
                detail: "ระบบให้พิมพ์คำว่า confirm เพื่อยืนยัน เพราะมีผลกับทุกไฟล์ใน bucket",
              },
              {
                title: "เปิดสิทธิ์ที่ object",
                detail: "วิดีโอใช้คำสั่ง Make public กับไฟล์เดียว จากนั้นจึงดาวน์โหลดผ่าน URL ได้",
              },
            ]}
          />
          <p>
            สองชั้นนี้ตั้งใจให้เปิดพลาดได้ยาก
            ผู้สอนทำให้ดูเพื่อสาธิตเท่านั้น และย้ำว่าไม่ควรทำกับงานจริง
            ควรเขียน <strong>bucket policy</strong> ที่ให้สิทธิ์เท่าที่จำเป็น
          </p>
          <Note title="ตอนนี้อาจไม่เจอปุ่ม Make public">
            Bucket ใหม่ปิด access control list (ACL) มาตั้งแต่แรก
            และ Make public ใช้ ACL จึงกดไม่ได้ ให้ใช้ bucket policy แทน
          </Note>
        </>
      ),
    },
    {
      id: "cli",
      title: "ทำแบบเดียวกันด้วย CLI",
      body: (
        <>
          <p>ส่วนนี้ไม่มีในวิดีโอ เพิ่มไว้ให้เห็นว่าขั้นตอนเดียวกันสั้นลงแค่ไหน</p>
          <CodeBlock
            label="คำสั่ง AWS CLI สำหรับ S3"
            code={`# สร้าง bucket (เปลี่ยนชื่อให้ไม่ซ้ำกับใคร)
aws s3 mb s3://my-unique-bucket-name --region ap-southeast-1

# อัปโหลดไฟล์
aws s3 cp beach.jpg s3://my-unique-bucket-name/trip/beach.jpg

# ดูรายการไฟล์
aws s3 ls s3://my-unique-bucket-name/trip/`}
          />
        </>
      ),
    },
    {
      id: "more-features",
      title: "ความสามารถอื่นที่วิดีโอพูดถึง",
      body: (
        <ul className="list-disc space-y-2 pl-5 marker:text-accent">
          <li><strong>Static website hosting</strong> เปิด bucket เป็นเว็บที่ไม่มีการประมวลผลฝั่งเซิร์ฟเวอร์</li>
          <li><strong>Lifecycle</strong> ย้าย class หรือลบไฟล์ตามอายุ</li>
          <li><strong>Events</strong> เรียก Lambda ให้ทำงานเมื่อมีไฟล์ใหม่ เช่น ย่อรูปอัตโนมัติ</li>
          <li><strong>Requester pays</strong> ให้คนที่มาดาวน์โหลดเป็นผู้จ่ายค่าส่งข้อมูล</li>
        </ul>
      ),
    },
  ],
  takeaways: [
    "สร้าง bucket ต้องเลือกชื่อที่ไม่ซ้ำใครและเลือก Region ส่วนการตั้งค่าอื่นแก้ทีหลังได้",
    "ทุกอย่างเป็น private ตั้งแต่ต้น ต้องตั้งใจเปิดเองถึงจะเป็นสาธารณะ",
    "Folder ใน S3 เป็นแค่ส่วนหนึ่งของชื่อ key",
    "Versioning ช่วยกู้ไฟล์ที่ลบหรือเขียนทับผิด แต่ใช้พื้นที่เพิ่ม",
  ],
  selfCheck: [
    {
      question: "ชื่อ My_Photos ใช้ตั้งชื่อ bucket ได้หรือไม่",
      answer: "ไม่ได้ เพราะมีตัวพิมพ์ใหญ่และขีดล่าง ใช้ my-photos แล้วเติมคำให้ไม่ซ้ำแทน",
    },
    {
      question: "เปิดสิทธิ์อ่านให้ object แล้วแต่คนข้างนอกยังเปิดไม่ได้ ควรดูอะไรต่อ",
      answer: "ดูว่า Block public access ของ bucket ยังเปิดอยู่หรือไม่ เพราะมันบังทับสิทธิ์ที่ให้ไว้",
    },
    {
      question: "ไฟล์ 1 GB ถูกเขียนทับ 3 ครั้งใน bucket ที่เปิด versioning ใช้พื้นที่เท่าไร",
      answer: "ประมาณ 4 GB เพราะเก็บไฟล์แรกและเวอร์ชันใหม่อีกสาม ทุกเวอร์ชันคิดค่าเก็บ",
    },
  ],
};
