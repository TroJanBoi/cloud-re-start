import { RequestFlow } from "@/components/diagrams/request-flow";
import { SdlcExplorer } from "@/components/diagrams/sdlc-explorer";
import { VmStack } from "@/components/diagrams/vm-stack";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const basicComputingConcepts: Lesson = {
  slug: "basic-computing-concepts",
  title: "Basic Computing Concepts",
  summary:
    "เซิร์ฟเวอร์และ data center ทำงานอย่างไร virtual machine ทำให้เกิด cloud ได้อย่างไร และซอฟต์แวร์ถูกสร้างขึ้นด้วยขั้นตอนใด",
  sourceUrl:
    "https://awsrestart.instructure.com/courses/4839/modules/items/3076516",
  sections: [
    {
      id: "servers",
      title: "Server คืออะไร",
      body: (
        <>
          <p>
            Server คือคอมพิวเตอร์ที่ให้ข้อมูลหรือบริการแก่เครื่องอื่นผ่านเครือข่าย
            เครื่องที่ส่งคำขอเรียกว่า <strong>client</strong> แล้ว server
            จะส่งคำตอบกลับไป
          </p>
          <DefinitionGrid
            items={[
              { term: "Web server", description: "ส่งหน้าเว็บ (HTML) ให้ client" },
              {
                term: "Database server",
                description: "รันซอฟต์แวร์ฐานข้อมูลที่ application ใช้เก็บและดึงข้อมูล",
              },
              { term: "Mail server", description: "รับและส่งอีเมล" },
            ]}
          />
          <p>
            Hardware ของ server มักต่างจากเครื่องตั้งโต๊ะ คือมี memory มากกว่า
            มีหลาย CPU มีแหล่งจ่ายไฟและ network สำรอง และตัวเครื่องกินพื้นที่น้อยกว่า
          </p>
        </>
      ),
    },
    {
      id: "request-flow",
      title: "เปิดเว็บหนึ่งหน้า เกิดอะไรขึ้นบ้าง",
      body: (
        <>
          <p>
            Web application มักวางอยู่บน web server และเก็บข้อมูลไว้ที่ database
            server กดไล่ดูทีละขั้นว่าคำขอเดินทางอย่างไร
          </p>
          <RequestFlow
            steps={[
              {
                title: "ผู้ใช้พิมพ์ URL",
                detail: "เบราว์เซอร์ (client) ส่งคำขอผ่านอินเทอร์เน็ตไปยัง web server",
                active: ["browser", "web"],
              },
              {
                title: "Web server ส่งต่อ",
                detail: "Web server รับคำขอแล้วส่งให้ web application ที่ตรงกัน",
                active: ["web", "app"],
              },
              {
                title: "ขอข้อมูล",
                detail: "Web application ขอข้อมูลที่ต้องใช้จาก database server",
                active: ["app", "db"],
              },
              {
                title: "ได้ข้อมูลกลับ",
                detail: "Database server ส่งข้อมูลกลับมาให้ web application",
                active: ["db", "app"],
              },
              {
                title: "ส่งหน้าเว็บกลับ",
                detail:
                  "Web application ประกอบหน้าเว็บแล้วให้ web server ส่งกลับไปแสดงที่เบราว์เซอร์",
                active: ["app", "web", "browser"],
              },
            ]}
          />
          <Note title="DBMS">
            ซอฟต์แวร์บน database server เรียกว่า database management system
            ดูแลการจัดเก็บ ความปลอดภัย และการเข้าถึงข้อมูล ตัวอย่างเช่น MySQL และ
            Oracle
          </Note>
        </>
      ),
    },
    {
      id: "data-centers",
      title: "Data center และใครเป็นเจ้าของ",
      body: (
        <>
          <p>
            Data center คือสถานที่ตั้งของ server, storage, อุปกรณ์เครือข่าย,
            ระบบทำความเย็น และเครื่องสำรองไฟ (UPS)
            ออกแบบมาให้ปลอดภัยและป้องกันเหตุอย่างไฟดับหรือไฟไหม้
          </p>
          <DataTable
            caption="เปรียบเทียบ on-premises กับ cloud"
            head={["", "On-premises", "Cloud"]}
            rows={[
              ["เจ้าของ data center", "องค์กรของเรา", "ผู้ให้บริการ cloud"],
              ["ซื้อและติดตั้งอุปกรณ์", "เราทำเองทั้งหมด", "ผู้ให้บริการทำ"],
              ["คนดูแลสถานที่และเครื่อง", "เราจ้างเอง", "ผู้ให้บริการจ้าง"],
              ["ค่าใช้จ่าย", "ลงทุนซื้อและบำรุงรักษาเอง", "จ่ายค่าบริการที่ใช้"],
            ]}
          />
        </>
      ),
    },
    {
      id: "virtual-machines",
      title: "Virtual machine (VM)",
      body: (
        <>
          <p>
            VM คือคอมพิวเตอร์ที่จำลองขึ้นด้วยซอฟต์แวร์ รันอยู่บนเครื่องจริงที่เรียกว่า{" "}
            <strong>host</strong> โดยมี <strong>hypervisor</strong>{" "}
            เป็นชั้นกลางคอยแบ่ง CPU, memory, disk และ network ของ host ให้แต่ละ VM
          </p>
          <VmStack />
          <p>
            แต่ละ VM มี OS ของตัวเอง เครื่องจริงเครื่องเดียวจึงรันทั้ง Linux และ
            Windows พร้อมกันได้
          </p>
          <DefinitionGrid
            items={[
              {
                term: "ประหยัด",
                description: "ต้องการ OS อื่นก็สร้าง VM เพิ่ม ไม่ต้องซื้อเครื่องใหม่",
              },
              {
                term: "ใช้เครื่องคุ้มขึ้น",
                description: "รันหลายงานบนเครื่องเดียว ลดทรัพยากรที่ถูกทิ้งว่าง",
              },
              {
                term: "ทำซ้ำและย้ายได้",
                description:
                  "คัดลอก VM image ไปสร้างเครื่องแบบเดิมที่ host อื่น ใช้รองรับโหลดหรือสำรองไว้ก็ได้",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "vms-in-the-cloud",
      title: "VM บน AWS",
      body: (
        <>
          <p>
            VM เป็นหน่วยประมวลผลพื้นฐานของ cloud บน AWS บริการหลักคือ{" "}
            <strong>Amazon EC2</strong> ซึ่งให้เราเปิด server เสมือนได้เองภายในไม่กี่นาที
          </p>
          <DataTable
            caption="เทียบคำศัพท์ VM ทั่วไปกับ AWS"
            head={["คำทั่วไป", "บน AWS"]}
            rows={[
              ["VM image (แม่แบบ)", "Amazon Machine Image (AMI)"],
              ["VM (เครื่องที่รันอยู่)", "EC2 instance"],
            ]}
          />
          <p>
            จุดเด่นคือเปิดใช้เองได้ จ่ายเท่าที่ใช้ และเพิ่มหรือลดขนาดตามความต้องการ
          </p>
        </>
      ),
    },
    {
      id: "sdlc",
      title: "Software development life cycle (SDLC)",
      body: (
        <>
          <p>
            SDLC คือกระบวนการสร้างซอฟต์แวร์อย่างเป็นระบบ มี 7
            ขั้นและวนซ้ำตลอดอายุของ application เลือกแต่ละขั้นเพื่อดูรายละเอียด
          </p>
          <SdlcExplorer
            phases={[
              {
                name: "Plan",
                question: "ปัญหาคืออะไร และต้องใช้ทรัพยากรอะไรบ้าง",
                detail:
                  "กำหนดเป้าหมาย งบ คน และเครื่องมือ รวมถึงวางแผนการประกันคุณภาพ",
                output: "Project plan",
              },
              {
                name: "Analyze",
                question: "ต้องการอะไรจากระบบนี้",
                detail:
                  "เก็บความต้องการจากผู้ใช้แล้วให้ลูกค้าอนุมัติ เอกสารนี้ใช้อ้างอิงในทุกขั้นถัดไป",
                output: "Software requirement specification (SRS)",
              },
              {
                name: "Design",
                question: "จะสร้างมันอย่างไร",
                detail:
                  "แปลงความต้องการเป็นแบบทางเทคนิค เสนอหลายแนวทาง แล้วเลือกโดยดูความเสี่ยง งบ และเวลา",
                output: "Design specification",
              },
              {
                name: "Develop",
                question: "ลงมือสร้างตามแบบ",
                detail:
                  "เลือกภาษาโปรแกรมที่เหมาะกับงาน และเขียนโค้ดตามมาตรฐานขององค์กร",
                output: "ตัวซอฟต์แวร์",
              },
              {
                name: "Test",
                question: "ได้ตามที่ต้องการหรือไม่",
                detail:
                  "หาและแก้ bug ก่อนถึงมือผู้ใช้ เพราะยิ่งเจอช้ายิ่งแก้แพง เขียนโค้ดมาทดสอบโค้ดได้ เรียกว่า automated testing",
                output: "ซอฟต์แวร์ที่ผ่านการทดสอบ",
              },
              {
                name: "Implement",
                question: "เริ่มใช้งานจริง",
                detail:
                  "หรือที่เรียกว่า deployment ลูกค้าเซ็นรับงาน แล้วนำขึ้น production ให้ผู้ใช้เริ่มใช้",
                output: "ระบบบน production",
              },
              {
                name: "Maintain",
                question: "ปรับปรุงให้ดีขึ้น",
                detail: "เฝ้าดูระบบตลอดเวลา แก้ปัญหา และปรับตามความต้องการใหม่",
                output: "ระบบที่ได้รับการดูแลต่อเนื่อง",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "testing-and-maintenance",
      title: "ประเภทของการทดสอบและการดูแลระบบ",
      body: (
        <>
          <DataTable
            caption="ประเภทของการทดสอบ"
            head={["การทดสอบ", "ตรวจอะไร"]}
            rows={[
              ["Unit", "ส่วนย่อยทีละชิ้น ส่วนใหญ่โปรแกรมเมอร์ทดสอบเอง"],
              ["Integration", "หลายส่วนทำงานร่วมกันได้ถูกต้อง"],
              ["Security", "ช่องโหว่จากภัยทั้งภายในและภายนอก"],
              ["Performance", "ประสิทธิภาพได้ตามที่กำหนด"],
            ]}
          />
          <DataTable
            caption="ประเภทของการดูแลระบบ"
            head={["การดูแล", "ทำเมื่อ", "ตัวอย่าง"]}
            rows={[
              ["Corrective", "พบข้อผิดพลาด", "แก้ bug ที่ผู้ใช้แจ้ง"],
              ["Adaptive", "สภาพแวดล้อมเปลี่ยน", "ฐานข้อมูลจะอัปเกรดเวอร์ชัน"],
              ["Perfective", "ความต้องการเปลี่ยน", "ผู้ใช้ขอปรับหน้าจอ"],
              ["Preventive", "อยากกันปัญหาในอนาคต", "จัดโครงสร้างโค้ดใหม่ให้ดูแลง่าย"],
            ]}
          />
        </>
      ),
    },
  ],
  takeaways: [
    "Server คือคอมพิวเตอร์ที่ให้ข้อมูลหรือบริการแก่เครื่องอื่น",
    "Data center คือสถานที่เก็บและเดินเครื่องคอมพิวเตอร์กับอุปกรณ์เครือข่ายขององค์กร",
    "Virtualization ทำให้สร้างหลาย VM บนเครื่องจริงเครื่องเดียวได้ และเป็นรากฐานของ cloud",
    "SDLC มี 7 ขั้น: Plan, Analyze, Design, Develop, Test, Implement, Maintain",
  ],
  selfCheck: [
    {
      question: "Hypervisor ทำหน้าที่อะไร",
      answer:
        "เป็นชั้นซอฟต์แวร์ระหว่าง host กับ VM คอยแบ่ง CPU, memory, disk และ network ของเครื่องจริงให้แต่ละ VM",
    },
    {
      question: "AMI กับ EC2 instance ต่างกันอย่างไร",
      answer:
        "AMI คือแม่แบบ (image) ส่วน EC2 instance คือเครื่องเสมือนที่เปิดขึ้นมาจากแม่แบบนั้นและกำลังใช้งานอยู่",
    },
    {
      question: "เอกสาร SRS เกิดขึ้นในขั้นใดของ SDLC และใช้ทำอะไร",
      answer:
        "ขั้น Analyze ใช้บันทึกความต้องการของระบบ และเป็นเอกสารอ้างอิงของทุกขั้นที่ตามมา",
    },
    {
      question: "ต้องแก้โค้ดเพราะฐานข้อมูลจะอัปเกรด จัดเป็นการดูแลระบบแบบใด",
      answer: "Adaptive maintenance เพราะสภาพแวดล้อมที่ระบบทำงานอยู่กำลังจะเปลี่ยน",
    },
  ],
};
