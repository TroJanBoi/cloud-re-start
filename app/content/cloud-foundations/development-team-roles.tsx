import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const developmentTeamRoles: Lesson = {
  slug: "development-team-roles",
  title: "Development Team Roles",
  summary: "ทีมพัฒนาซอฟต์แวร์มีใครบ้าง แต่ละคนรับผิดชอบอะไร และทำงานร่วมกันอย่างไรให้สำเร็จ",
  sourceUrl:
    "https://awsrestart.instructure.com/courses/4839/modules/items/3076518",
  sections: [
    {
      id: "why-teams",
      title: "ทำไมต้องทำงานเป็นทีม",
      body: (
        <p>
          ซอฟต์แวร์ทุกวันนี้ซับซ้อนเกินกว่าที่คนเดียวจะทำทุกขั้นของ SDLC
          ได้ทันเวลา จึงแบ่งงานตามความเชี่ยวชาญ
          หลายทีมมีคนครบทุกทักษะที่ต้องใช้จนทำงานจบได้เองโดยไม่ต้องพึ่งคนนอก
          ทีมแบบนี้เรียกว่า <strong>self-contained</strong>
        </p>
      ),
    },
    {
      id: "roles",
      title: "5 บทบาทในทีม",
      body: (
        <>
          <p>เลือกแต่ละบทบาทเพื่อดูหน้าที่</p>
          <DetailExplorer
            items={[
              {
                name: "Project manager",
                summary: "วางแผนและพาทีมไปให้ถึงเป้าหมาย",
                points: [
                  "จัดทำแผนโครงการและกำหนดเวลา",
                  "หาคนมาเติมบทบาทต่าง ๆ แล้วแจกจ่ายงาน",
                  "นำทีมและรายงานความคืบหน้าให้ผู้บริหาร",
                ],
              },
              {
                name: "Analyst",
                summary: "หาว่าต้องสร้างอะไร และสร้างไปเพื่ออะไร",
                points: [
                  "กำหนดจุดประสงค์ของโครงการ",
                  "เก็บความต้องการจากผู้บริหาร ลูกค้า และผู้ใช้",
                  "แตกความต้องการเป็นงานให้ developer และ QA",
                  "บางที่เรียกว่า business analyst หรือ requirements analyst",
                ],
              },
              {
                name: "Quality assurance",
                summary: "ตรวจว่าซอฟต์แวร์ทำงานถูกต้องและได้คุณภาพ",
                points: [
                  "ออกแบบการทดสอบสำหรับความต้องการใหม่ และดูแลชุดทดสอบของฟีเจอร์เดิม",
                  "รันการทดสอบทั้งหมดและหาสาเหตุเมื่อไม่ผ่าน",
                  "จดขั้นตอนที่ทำให้เกิด bug เพื่อให้ developer ทำซ้ำได้",
                  "ช่วยกำหนดเกณฑ์รับงาน (acceptance criteria)",
                ],
              },
              {
                name: "Software developer",
                summary: "เขียนและแก้โค้ดของ application",
                points: [
                  "เขียนโค้ดตามข้อกำหนดที่ได้จาก analyst",
                  "ทดสอบเบื้องต้นว่าใช้งานได้",
                  "แก้ bug ที่ได้รับแจ้ง",
                  "ดูแลเวอร์ชันเก่าที่ยังให้บริการอยู่",
                ],
              },
              {
                name: "Database administrator",
                summary: "ดูแลข้อมูลให้ปลอดภัย พร้อมใช้ และเร็ว",
                points: [
                  "วางแผน ดูแล และตั้งค่าสิทธิ์เข้าถึงข้อมูล",
                  "รักษาความปลอดภัยของข้อมูลในฐานข้อมูล",
                  "สำรองข้อมูล และกู้คืนเมื่อจำเป็น",
                  "ปรับประสิทธิภาพ และเตรียมทรัพยากรให้เพียงพอ",
                ],
              },
            ]}
          />
          <Note title="ชื่อย่อที่เจอบ่อย">
            PM = project manager, QA = quality assurance, DBA = database
            administrator
          </Note>
        </>
      ),
    },
    {
      id: "who-tests",
      title: "Developer กับ QA ทดสอบต่างกันอย่างไร",
      body: (
        <>
          <p>ทั้งสองคนทดสอบเหมือนกัน แต่คนละช่วงและคนละขอบเขต</p>
          <DataTable
            caption="เปรียบเทียบการทดสอบของ developer กับ QA"
            head={["", "Developer", "QA"]}
            rows={[
              ["ทดสอบแค่ไหน", "เบื้องต้น ให้รู้ว่าใช้งานได้", "ทั้งหมด รวมฟีเจอร์ที่ปล่อยไปแล้ว"],
              ["เมื่อเจอ bug", "แก้โค้ด", "หาสาเหตุ แล้วจดวิธีทำซ้ำส่งให้ developer"],
            ]}
          />
        </>
      ),
    },
    {
      id: "teamwork",
      title: "ทำงานเป็นทีมให้ได้ผล",
      body: (
        <DefinitionGrid
          items={[
            {
              term: "งานต้องชัด",
              description: "แปลงเป้าหมายเป็นงานที่ระบุได้ว่าต้องทำอะไร",
            },
            {
              term: "ลองแล้วปรับ",
              description: "ทำต้นแบบและปรับแบบซ้ำหลายรอบ",
            },
            {
              term: "ใช้ version control",
              description: "ติดตามได้ว่าโค้ดเปลี่ยนอะไรไปบ้าง",
            },
            {
              term: "จดไว้",
              description: "บันทึกการตัดสินใจสำคัญและความรู้ของโครงการ",
            },
            {
              term: "คุยกันสองทาง",
              description: "เปิดให้ทุกฝ่ายให้และรับ feedback",
            },
            {
              term: "ใช้เวลาให้คุ้ม",
              description: "ให้เวลากับสิ่งที่สำคัญต่องาน",
            },
          ]}
        />
      ),
    },
  ],
  takeaways: [
    "ทีมพัฒนามี 5 บทบาทหลัก: project manager, analyst, QA, software developer และ database administrator",
    "Analyst บอกว่าต้องสร้างอะไร developer ลงมือสร้าง และ QA ตรวจว่าถูกต้อง",
    "ทีมที่ดีสื่อสารความต้องการให้ชัด จดบันทึกการออกแบบ และใช้ version control",
  ],
  selfCheck: [
    {
      question: "ลูกค้าอยากได้ฟีเจอร์ใหม่ ใครเก็บรายละเอียดแล้วแตกเป็นงานให้ทีม",
      answer:
        "Analyst เป็นคนเก็บความต้องการ แล้วจัดเป็นงานให้ developer สร้างและ QA ทดสอบ",
    },
    {
      question: "ข้อมูลในระบบถูกลบโดยไม่ตั้งใจ ใครเป็นคนกู้คืน",
      answer:
        "Database administrator เพราะรับผิดชอบการสำรองและกู้คืนข้อมูล",
    },
    {
      question: "ทำไม QA ต้องจดขั้นตอนที่ทำให้เกิด bug",
      answer:
        "เพื่อให้ developer ทำให้ bug เกิดซ้ำได้ จะได้หาสาเหตุและแก้ได้ตรงจุด",
    },
    {
      question: "ผู้บริหารอยากรู้ว่างานจะเสร็จทันกำหนดหรือไม่ ควรถามใคร",
      answer:
        "Project manager เพราะเป็นคนกำหนดเวลาและรายงานความคืบหน้าให้ผู้บริหาร",
    },
  ],
};
