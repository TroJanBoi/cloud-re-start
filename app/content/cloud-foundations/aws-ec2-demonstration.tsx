import { FlowFigure } from "@/components/diagrams/flow-figure";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const awsEc2Demonstration: Lesson = {
  slug: "aws-ec2-demonstration",
  title: "AWS EC2 Demonstration",
  summary: "สรุปจากวิดีโอสาธิต: เปิดเครื่อง Windows บน EC2 เข้าใช้ผ่าน Remote Desktop แล้วลบทิ้ง",
  sourceUrl:
    "https://awsrestart.instructure.com/courses/4839/modules/items/3076538",
  sections: [
    {
      id: "overview",
      title: "ภาพรวม",
      body: (
        <>
          <FlowFigure
            nodes={[
              { name: "Launch", detail: "เลือก Windows แล้วเปิดเครื่อง" },
              { name: "Connect", detail: "ต่อด้วย Remote Desktop" },
              { name: "Terminate", detail: "ลบเมื่อเลิกใช้" },
            ]}
            caption="วิดีโอยาวราว 3 นาทีครึ่ง ทำครบทั้งวงจร"
          />
          <Note title="หน้าจอไม่เหมือนในวิดีโอ">
            วิดีโออัดในปี 2018 หน้า launch ตอนนี้รวมเป็นหน้าเดียว
            แต่สิ่งที่ต้องเลือกยังเหมือนเดิม
          </Note>
        </>
      ),
    },
    {
      id: "launch",
      title: "เปิดเครื่อง",
      body: (
        <StepList
          steps={[
            { title: "เปิดหน้า EC2 แล้วเลือก Launch instance", detail: "ดู Region มุมขวาบนให้ถูกก่อน" },
            { title: "เลือก AMI ที่เป็น Windows", detail: "AMI เป็นตัวกำหนด OS ของเครื่อง" },
            {
              title: "ตรวจค่าที่เหลือ",
              detail: "วิดีโอใช้ค่าเริ่มต้นทั้งหมด ได้เครื่องขนาด t2.micro",
            },
            {
              title: "เลือก key pair",
              detail: "ใช้อันที่มีอยู่หรือสร้างใหม่ก็ได้ และต้องยืนยันว่ามีไฟล์ private key อยู่กับตัว",
            },
            {
              title: "รอให้พร้อม",
              detail:
                "สถานะเปลี่ยนจาก pending เป็น running แล้ว status check ยังตรวจต่ออีกครู่หนึ่ง ควรรอให้ผ่านก่อนเชื่อมต่อ",
            },
          ]}
        />
      ),
    },
    {
      id: "connect",
      title: "เชื่อมต่อด้วย Remote Desktop",
      body: (
        <>
          <p>ต้องมีข้อมูลสามอย่าง</p>
          <DataTable
            caption="ข้อมูลที่ใช้เชื่อมต่อ Windows instance"
            head={["ต้องใช้", "หาจากไหน"]}
            rows={[
              ["ที่อยู่เครื่อง", "Public DNS name หรือ public IPv4 ในรายละเอียดของ instance"],
              ["ชื่อผู้ใช้", "Administrator"],
              ["รหัสผ่าน", "เมนู Get Windows password แล้วใช้ private key ถอดรหัส"],
            ]}
          />
          <StepList
            steps={[
              { title: "คัดลอก DNS name", detail: "เลือก instance แล้วดูในรายละเอียดด้านล่าง" },
              { title: "เปิด Remote Desktop แล้วใส่ที่อยู่", detail: "ใช้ชื่อผู้ใช้ Administrator" },
              { title: "ขอรหัสผ่านจาก console", detail: "เลือกไฟล์ private key ที่ตรงกับตอนเปิดเครื่อง แล้วกดถอดรหัส" },
              { title: "ใส่รหัสผ่านแล้วยอมรับการเชื่อมต่อ", detail: "ครั้งแรก Windows ใช้เวลาเตรียม desktop เล็กน้อย" },
            ]}
          />
          <Note title="ทำไมต้องใช้กุญแจถอดรหัส">
            AWS เข้ารหัสรหัสผ่านด้วย public key มีแต่คนที่ถือ private key จึงอ่านได้
            ถ้ากุญแจหายก็ขอดูรหัสผ่านนี้ไม่ได้
          </Note>
        </>
      ),
    },
    {
      id: "troubleshooting",
      title: "ถ้าต่อไม่ได้",
      body: (
        <>
          <p>วิดีโอทำผ่านในครั้งเดียว ส่วนนี้เพิ่มไว้เผื่อลองเองแล้วติด</p>
          <DataTable
            caption="อาการที่พบบ่อยเมื่อเชื่อมต่อไม่ได้"
            head={["อาการ", "ตรวจ"]}
            rows={[
              ["หมุนนานแล้วหมดเวลา", "Security group เปิด port 3389 (RDP) ให้ IP ของเราหรือยัง"],
              ["ไม่มี public IP", "Subnet หรือการตั้งค่าตอนเปิดเครื่องไม่ได้แจก public IP"],
              ["ยังขอรหัสผ่านไม่ได้", "เครื่องเพิ่งเปิด ให้รอสักครู่แล้วลองใหม่"],
              ["ถอดรหัสไม่ผ่าน", "ใช้ private key ผิดคู่กับเครื่องนี้"],
            ]}
          />
          <Note title="อย่าเปิด port ให้ทุกคน">
            ตั้งต้นทางเป็น My IP แทน 0.0.0.0/0 เพราะ port 3389 และ 22
            ถูกสุ่มโจมตีจากอินเทอร์เน็ตอยู่ตลอด
          </Note>
          <DataTable
            caption="เทียบการเข้า Windows กับ Linux"
            head={["", "Windows", "Linux"]}
            rows={[
              ["โปรแกรม", "Remote Desktop", "SSH"],
              ["Port", "3389", "22"],
              ["ใช้ private key", "ถอดรหัสผ่าน", "ยืนยันตัวตอนเชื่อมต่อโดยตรง"],
              ["ชื่อผู้ใช้", "Administrator", "ขึ้นกับ AMI เช่น ec2-user บน Amazon Linux"],
            ]}
          />
        </>
      ),
    },
    {
      id: "clean-up",
      title: "ลบเมื่อเลิกใช้",
      body: (
        <>
          <p>
            การปิดหน้าต่าง Remote Desktop ไม่ได้ปิดเครื่อง เครื่องยังรันและคิดเงินอยู่
            วิดีโอจึงจบด้วยการสั่ง <strong>terminate</strong>
          </p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>จะใช้ต่อให้เลือก stop ข้อมูลใน EBS ยังอยู่ แต่ยังมีค่าพื้นที่</li>
            <li>ไม่ใช้แล้วให้เลือก terminate ซึ่งลบถาวรและกู้คืนไม่ได้</li>
            <li>ดูด้วยว่ามี EBS volume หรือ Elastic IP ค้างอยู่หรือไม่ เพราะคิดเงินแยก</li>
          </ul>
        </>
      ),
    },
  ],
  takeaways: [
    "เปิด EC2 ได้ด้วยค่าเริ่มต้นเกือบทั้งหมด ขอแค่เลือก AMI และ key pair",
    "เข้า Windows instance ต้องมีที่อยู่เครื่อง ชื่อ Administrator และรหัสผ่านที่ถอดด้วย private key",
    "ปิดหน้าต่าง Remote Desktop ไม่เท่ากับปิดเครื่อง",
    "Terminate ลบถาวร ใช้เมื่อแน่ใจว่าไม่ต้องใช้แล้ว",
  ],
  selfCheck: [
    {
      question: "สถานะเป็น running แล้วแต่ยังต่อไม่ได้ เป็นไปได้ไหม",
      answer: "ได้ เพราะ OS อาจยังบูตไม่เสร็จ ให้รอ status check ผ่านก่อน ถ้ายังไม่ได้ให้ดู security group",
    },
    {
      question: "ทำไฟล์ private key หาย จะดูรหัสผ่าน Administrator จาก console ได้หรือไม่",
      answer: "ไม่ได้ เพราะรหัสผ่านถูกเข้ารหัสไว้ ต้องใช้ private key ที่คู่กันเท่านั้น",
    },
    {
      question: "ทดลองเสร็จวันนี้และจะกลับมาทำต่อพรุ่งนี้ ควร stop หรือ terminate",
      answer: "Stop เพราะข้อมูลใน EBS ยังอยู่และไม่เสียค่าเครื่องระหว่างคืน",
    },
  ],
};
