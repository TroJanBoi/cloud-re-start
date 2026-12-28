import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const analysis: Lesson = {
  slug: "analysis",
  title: "Analysis",
  summary: "เรียนรู้จากเหตุที่เกิด หาต้นตอ ประเมินความเสี่ยง และวางระบบ monitoring กับ logging",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076636",
  sections: [
    {
      id: "goal",
      title: "ดับไฟแล้วต้องถามว่าไฟมาจากไหน",
      body: (
        <>
          <p>
            Analysis คือขั้นสุดท้ายของวงจร ย้อนดูว่าเกิดอะไร แล้วเอาไปทำให้ prevention แข็งแรงขึ้น
            ยางแบนเพราะตะปูกับยางแบนเพราะเก่าแก้คนละแบบ ถ้าไม่รู้สาเหตุก็จะแบนอีก
          </p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>เกิดกี่ครั้ง เกิดได้อย่างไร ตั้งใจหรือพลาด</li>
            <li>กระทบใครบ้าง</li>
            <li>ทำอย่างไรไม่ให้เกิดอีก</li>
          </ul>
          <p>
            แม้โจมตีไม่สำเร็จก็ควรดู เพราะบอกได้ว่าคนร้ายกำลังลองอะไร และให้ทดลองวิธีแก้ในระบบทดสอบก่อนใช้จริง
          </p>
        </>
      ),
    },
    {
      id: "tests",
      title: "ทดสอบความปลอดภัย",
      body: (
        <>
          <DataTable
            caption="สามแบบของการทดสอบ"
            head={["แบบ", "ใครทำ", "ทำอะไร"]}
            rows={[
              ["Vulnerability assessment", "คนนอกที่รู้เรื่องระบบน้อย", "หาว่ามีจุดอ่อนอะไรบ้าง"],
              ["Penetration test", "คนนอกที่รู้เรื่องระบบน้อย", "ลองเจาะเข้ามาจริงภายใต้ข้อตกลง"],
              ["Internal review", "คนที่รู้จักระบบ", "ตรวจว่า control ที่มีใช้ได้ผลไหม"],
            ]}
          />
          <p>Assessment บอกว่าหน้าต่างบานไหนไม่ได้ล็อก ส่วน penetration test คือลองปีนเข้าไปดูว่าไปได้ไกลแค่ไหน</p>
          <Note title="ทดสอบบน AWS">
            ทดสอบทรัพยากรของตัวเองในบริการที่ AWS อนุญาต เช่น EC2, RDS และ Lambda ได้โดยไม่ต้องขอก่อน
            แต่ห้ามยิง DoS และการทดสอบแบบ command and control ต้องขออนุญาต อ่านหน้า Penetration Testing ของ AWS ทุกครั้งก่อนเริ่ม
          </Note>
        </>
      ),
    },
    {
      id: "rca",
      title: "Root cause analysis",
      body: (
        <>
          <StepList
            steps={[
              { title: "อธิบายปัญหา", detail: "เกิดอะไร ที่ไหน ผลคืออะไร" },
              { title: "ย้อนกลับไปตอนที่ยังปกติ", detail: "แล้วไล่เหตุการณ์จากตรงนั้นมาจนถึงตอนเกิดเหตุ" },
              { title: "หาความเชื่อมโยง", detail: "เหตุการณ์ไหนน่าจะเป็นต้นเหตุ เรียกว่า event correlation" },
              { title: "วาดเป็นภาพ", detail: "ลำดับตั้งแต่ต้นตอจนถึงผลสุดท้าย คนอื่นจะช่วยตรวจได้" },
            ]}
          />
          <p>ตัวอย่างไฟล์สำคัญหายไปจากโฟลเดอร์</p>
          <FlowFigure
            nodes={[
              { name: "ย้ายไฟล์เข้าโฟลเดอร์ใหม่", detail: "วันจันทร์" },
              { name: "ตั้งสิทธิ์ผิด", detail: "ทุกคนลบได้ นี่คือต้นตอ" },
              { name: "มีคนลบไฟล์", detail: "วันพุธ" },
              { name: "พบว่าข้อมูลหาย", detail: "วันศุกร์" },
            ]}
            caption="กู้ไฟล์คืนอย่างเดียวไม่จบ ต้องแก้สิทธิ์และวิธีตั้งโฟลเดอร์ใหม่ด้วย"
          />
        </>
      ),
    },
    {
      id: "risk",
      title: "ประเมินความเสี่ยงแล้วเลือกวิธีรับมือ",
      body: (
        <>
          <p>
            ความเสี่ยงคือโอกาสที่จะเกิดรวมกับผลเมื่อเกิด ทำตามลำดับ คือหา threat, หา vulnerability, ประเมินโอกาส, ประเมินผล
            แล้วสรุปเป็นระดับความเสี่ยง เริ่มจากของที่สำคัญที่สุดก่อน
          </p>
          <DetailExplorer
            items={[
              { name: "Avoidance", summary: "เลิกทำสิ่งที่เสี่ยง", points: ["เช่น ไม่เก็บเลขบัตรเครดิตไว้เลย"] },
              { name: "Transference", summary: "ให้คนอื่นรับแทน", points: ["เช่น ซื้อประกัน หรือใช้บริการรับชำระเงินภายนอก", "โอนภาระได้ แต่ลูกค้ายังมองว่าเป็นชื่อเสียงของเรา"] },
              { name: "Mitigation", summary: "ใส่ control ให้เสี่ยงน้อยลง", points: ["เช่น เปิด MFA และเข้ารหัส", "เป็นทางที่ใช้บ่อยที่สุด"] },
              { name: "Acceptance", summary: "ยอมรับไว้ เพราะแก้แล้วไม่คุ้ม", points: ["ต้องตั้งใจเลือก มีคนรับผิดชอบ และเฝ้าดูต่อ", "ไม่ใช่การไม่ทำอะไรเพราะไม่รู้"] },
            ]}
          />
        </>
      ),
    },
    {
      id: "monitoring",
      title: "Monitoring และ logging",
      body: (
        <>
          <p>
            Monitoring คือเฝ้าดูตอนนี้ logging คือจดไว้ดูย้อนหลัง ใช้คู่กัน log เป็นข้อมูลให้ monitoring
            และผลของ monitoring ก็เก็บเป็น log ได้
          </p>
          <DataTable
            caption="นโยบายสองฉบับที่ควรมี"
            head={["นโยบาย", "ต้องตอบ"]}
            rows={[
              ["Monitoring policy", "ดูอะไร ละเอียดแค่ไหน บ่อยแค่ไหน ใครดู และใครตรวจคนที่ดูอีกที"],
              ["Logging policy", "จดอะไร เก็บที่ไหน เก็บนานเท่าไร และใครเข้าถึงได้"],
            ]}
          />
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>
              <strong>แยก log ออกจากเครื่องต้นทาง</strong> คนร้ายที่ยึดเครื่องได้จะลบร่องรอยไม่ได้
            </li>
            <li>
              <strong>ตั้งนาฬิกาให้ตรงกัน</strong> ไม่อย่างนั้นเรียงเหตุการณ์จากหลายเครื่องไม่ได้
            </li>
            <li>
              <strong>กำหนดอายุการเก็บ</strong> ตามกฎหมายและความจำเป็น เก็บนานเกินก็เป็นภาระถ้าข้อมูลรั่ว
            </li>
            <li>
              <strong>บอกพนักงานก่อน</strong> ว่าเฝ้าดูอะไรบ้าง โดยเขียนไว้ใน AUP
            </li>
          </ul>
          <p>
            วัดผลด้วยตัวเลข เช่น จำนวนการโจมตีที่หยุดได้ เวลาที่ใช้กว่าจะพบ และจำนวนคนที่อบรมแล้ว
          </p>
        </>
      ),
    },
    {
      id: "aws",
      title: "บริการของ AWS",
      body: (
        <>
          <DataTable
            caption="อยากรู้อะไร ใช้อะไร"
            head={["อยากรู้", "บริการ"]}
            rows={[
              ["ระบบทำงานปกติไหม CPU เท่าไร log มี error กี่ครั้ง", "Amazon CloudWatch"],
              ["ใครเรียก API อะไร", "AWS CloudTrail"],
              ["ค่าถูกเปลี่ยนไหม ตรงกฎไหม", "AWS Config"],
              ["เครื่องไหนคุยกับ IP อะไร", "VPC Flow Logs"],
              ["มีพฤติกรรมน่าสงสัยไหม", "Amazon GuardDuty"],
              ["มีข้อมูลส่วนตัวหลงอยู่ใน S3 ไหม", "Amazon Macie"],
              ["Container ที่ใช้ Prometheus เป็นอย่างไร", "Amazon Managed Service for Prometheus"],
            ]}
          />
          <p>
            VPC Flow Logs เก็บแค่ข้อมูลหัว packet เช่น IP, port และผ่านหรือไม่ผ่าน ไม่ได้เก็บเนื้อหาข้างใน
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "Analysis เปลี่ยนเหตุที่เกิดให้เป็นการป้องกันที่ดีขึ้น",
    "RCA ไล่จากตอนที่ยังปกติมาจนเจอต้นตอ",
    "รับมือความเสี่ยงได้สี่ทาง คือเลี่ยง โอน ลด หรือยอมรับ",
    "Log ต้องแยกเก็บ จำกัดคนเข้าถึง และเวลาต้องตรงกัน",
  ],
  selfCheck: [
    { question: "ย้ายไปใช้บริการรับบัตรเครดิตภายนอก เป็นการรับมือความเสี่ยงแบบไหน", answer: "Transference เพราะให้ผู้ให้บริการรับภาระ และมีส่วนของ avoidance ด้วยถ้าเราเลิกเก็บเลขบัตรเอง" },
    { question: "Vulnerability assessment กับ penetration test ต่างกันอย่างไร", answer: "Assessment หาและรายงานจุดอ่อน ส่วน penetration test ลองใช้จุดอ่อนนั้นเจาะเข้าไปจริงแบบควบคุม" },
    { question: "นาฬิกาของ server สองเครื่องต่างกัน 5 นาที มีผลอย่างไร", answer: "ลำดับเหตุการณ์ในการทำ RCA จะผิด อาจสรุปว่าเหตุเกิดหลังผล" },
    { question: "อยากหาว่ามีไฟล์ที่มีเลขบัตรประชาชนอยู่ใน S3 ไหม ใช้อะไร", answer: "Amazon Macie ซึ่งค้นข้อมูลอ่อนไหวใน S3 ถ้าเป็นรูปแบบเฉพาะของเรา ให้ตั้ง custom data identifier เพิ่ม" },
  ],
};
