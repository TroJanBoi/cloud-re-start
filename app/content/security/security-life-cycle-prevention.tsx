import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const securityLifeCyclePrevention: Lesson = {
  slug: "security-life-cycle-prevention",
  title: "Security Life Cycle - Prevention",
  summary: "ป้องกันให้เป็นขั้นตอน รู้ว่ามีอะไร หาจุดอ่อน แล้ววางการป้องกันหลายชั้น",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076608",
  sections: [
    {
      id: "tasks",
      title: "สามงานของ prevention",
      body: (
        <>
          <p>Prevention เป็นขั้นแรกของวงจร และเป็นโอกาสเดียวที่จะหยุดภัยก่อนเกิดความเสียหาย งานมีสามขั้นตามลำดับ</p>
          <StepList
            steps={[
              { title: "Identify assets", detail: "ทำรายการของที่ต้องปกป้อง สิ่งที่ไม่รู้ว่ามีคือสิ่งที่ไม่มีใครดูแล" },
              { title: "Assess vulnerability", detail: "ตรวจทีละรายการว่ามีจุดอ่อนตรงไหน และต้องป้องกันระดับใด" },
              { title: "Implement countermeasures", detail: "ใส่ security control ให้ตรงกับจุดอ่อนที่เจอ" },
            ]}
          />
        </>
      ),
    },
    {
      id: "assets",
      title: "ทำรายการ asset",
      body: (
        <>
          <p>
            เริ่มจากเอกสารที่มีอยู่ เช่น แผนผังเครือข่ายและ architecture diagram แล้วใช้เครื่องมือช่วยหาของที่เอกสารตกหล่น
            แต่ละรายการควรบอกคุณสมบัติสำคัญ เช่น IP address และความเกี่ยวข้องกับเครื่องอื่น
          </p>
          <DataTable
            caption="เครื่องมือช่วยหา asset"
            head={["เครื่องมือ", "บอกอะไร"]}
            rows={[
              ["`ping`", "ปลายทางตอบกลับไหม และ IP อะไร"],
              ["Nmap", "มีเครื่องไหนในเครือข่าย และเปิดบริการอะไร"],
              ["AWS Systems Manager Inventory", "ในแต่ละ instance มีโปรแกรม ไฟล์ บริการ และ update อะไรบ้าง"],
            ]}
          />
          <p>
            Systems Manager เห็นเฉพาะเครื่องที่มี SSM Agent และได้รับสิทธิ์ผ่าน IAM role แล้ว
            ถ้า instance ไม่ขึ้นในรายการ ให้เช็กสองอย่างนี้ก่อน
          </p>
          <Note title="สแกนเฉพาะระบบที่ได้รับอนุญาต">
            Nmap เป็นเครื่องมือเดียวกับที่คนร้ายใช้ การสแกนเครือข่ายของคนอื่นโดยไม่ได้รับอนุญาตอาจผิดกฎหมายและผิด AUP
          </Note>
        </>
      ),
    },
    {
      id: "assessment",
      title: "ประเมินจุดอ่อน",
      body: (
        <>
          <DataTable
            caption="คำถามที่ควรถามแยกตามชนิดของ asset"
            head={["ชนิด", "คำถาม"]}
            rows={[
              ["Network", "Port ไหนเปิดอยู่ อุปกรณ์ไหนเข้าถึงได้จาก internet"],
              ["Host", "มีโปรแกรมและบริการอะไรทำงาน ลง patch ครบไหม"],
              ["Application", "Source code มีช่องโหว่ไหม"],
              ["Data", "เข้ารหัสทั้งตอนส่งและตอนเก็บหรือยัง"],
            ]}
          />
          <p>
            <strong>CVE</strong> ย่อมาจาก Common Vulnerabilities and Exposures เป็นทะเบียนช่องโหว่ที่เปิดเผยแล้ว
            แต่ละรายการมีเลขของตัวเอง เช่น CVE-2021-44228 คือช่องโหว่ Log4Shell ใน Apache Log4j
            ซึ่งทำให้คนร้ายรันคำสั่งบนเครื่องได้
          </p>
          <p>เครื่องมือสแกนมักอ้างเลข CVE ในรายงาน เอาเลขไปค้นต่อได้ว่ากระทบรุ่นไหนและแก้แล้วในรุ่นใด</p>
        </>
      ),
    },
    {
      id: "layers",
      title: "ป้องกันหลายชั้นเหมือนปราสาท",
      body: (
        <>
          <p>
            ปราสาทมีคูน้ำ กำแพงนอก กำแพงใน และหอคอยเก็บของมีค่า คนบุกต้องผ่านทุกชั้น
            ระบบก็ใช้หลักเดียวกัน เรียกว่า layered security หรือ defense in depth
            ชั้นหนึ่งพลาดยังมีชั้นถัดไปรับไว้
          </p>
          <DetailExplorer
            items={[
              { name: "Perimeter", summary: "ขอบนอกสุดที่ติดกับ internet", points: ["Firewall และ IPS กรอง traffic", "บน AWS เช่น AWS WAF, AWS Shield และ AWS Network Firewall"] },
              { name: "Network", summary: "ภายในเครือข่ายของเรา", points: ["แบ่ง subnet และกรองด้วย network ACL", "เครื่องที่ไม่จำเป็นต้องออก internet ให้อยู่ใน private subnet"] },
              { name: "Endpoint", summary: "ตัวเครื่องแต่ละเครื่อง", points: ["Antivirus, patch และปิดบริการที่ไม่ใช้", "บน EC2 มี security group กั้นหน้าเครื่องอีกชั้น"] },
              { name: "Application", summary: "โปรแกรมที่เราเขียนหรือติดตั้ง", points: ["Application firewall และเครื่องมือสแกน code", "ตรวจข้อมูลที่รับเข้ามาทุกครั้ง"] },
              { name: "Data", summary: "ของมีค่าที่อยู่ชั้นในสุด", points: ["เข้ารหัสและให้สิทธิ์เท่าที่จำเป็น", "ถึงชั้นนอกแตกหมด ข้อมูลที่เข้ารหัสไว้ก็ยังอ่านไม่ออกถ้าไม่ได้กุญแจ"] },
            ]}
          />
          <p>อีกวิธีมองคือไล่ตาม OSI model ชั้นล่างกันคนเข้าถึงอุปกรณ์ ชั้นกลางใช้ firewall และ ACL ชั้นบนใช้การเข้ารหัสและตรวจ application</p>
        </>
      ),
    },
    {
      id: "measures",
      title: "มาตรการสี่กลุ่ม",
      body: (
        <>
          <DataTable
            caption="มาตรการป้องกันที่จะเรียนในบทถัดไป"
            head={["กลุ่ม", "ตัวอย่าง"]}
            rows={[
              ["Network hardening", "ปิด port ที่ไม่ใช้ ใช้ firewall และแบ่งเครือข่าย"],
              ["Systems hardening", "ลง patch ลบโปรแกรมที่ไม่ใช้ และเฝ้าดูการแก้ค่า"],
              ["Data security", "เข้ารหัส ตรวจ integrity ด้วย hash และให้สิทธิ์ตาม role"],
              ["Identity management", "Least privilege, นโยบายรหัสผ่าน และ AAA"],
            ]}
          />
          <p>
            <strong>Least privilege</strong> คือให้สิทธิ์เท่าที่งานต้องใช้ ถ้าบัญชีหนึ่งถูกขโมย ความเสียหายจะจำกัดอยู่แค่นั้น
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "Prevention มีสามงาน คือทำรายการ asset ประเมินจุดอ่อน และใส่ control",
    "CVE คือทะเบียนช่องโหว่สาธารณะ ใช้เลขค้นหาวิธีแก้",
    "ป้องกันหลายชั้น เพราะไม่มีชั้นไหนกันได้ทั้งหมด",
    "มาตรการมีสี่กลุ่ม คือ network, systems, data และ identity",
  ],
  selfCheck: [
    { question: "ทำไมต้องทำรายการ asset ก่อนเลือกเครื่องมือป้องกัน", answer: "เพราะต้องรู้ก่อนว่ามีอะไรและสำคัญแค่ไหน จึงจะเลือกการป้องกันได้ตรง เครื่องที่ถูกลืมมักไม่ได้ลง patch" },
    { question: "Firewall ดีอยู่แล้ว ทำไมยังต้องเข้ารหัสข้อมูล", answer: "Firewall อาจตั้งผิดหรือคนร้ายเข้ามาด้วยบัญชีจริง การเข้ารหัสเป็นอีกชั้นที่ยังปกป้องข้อมูลได้" },
    { question: "รายงานสแกนขึ้นเลข CVE มา ควรทำอะไรต่อ", answer: "ค้นเลขนั้นเพื่อดูว่ากระทบรุ่นที่ใช้หรือไม่ รุนแรงแค่ไหน และมีรุ่นที่แก้แล้วหรือยัง จากนั้นวางแผนอัปเดต" },
    { question: "Security group อยู่ในการป้องกันชั้นไหน", answer: "หน้าเครื่อง เพราะผูกกับ network interface ของ instance ส่วน network ACL อยู่ระดับ subnet" },
  ],
};
