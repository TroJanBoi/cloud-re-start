import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const introductionToLinux: Lesson = {
  slug: "introduction-to-linux",
  title: "Introduction to Linux",
  summary: "Linux คืออะไร ข้างในมีอะไรบ้าง และเราเข้าไปใช้งานเครื่อง Linux ที่อยู่ไกลได้อย่างไร",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076541",
  sections: [
    {
      id: "what-is-linux",
      title: "Linux คืออะไร",
      body: (
        <>
          <p>
            <strong>ระบบปฏิบัติการ (OS)</strong> คือตัวกลางระหว่างเรากับฮาร์ดแวร์
            คอยแบ่ง CPU, RAM, ที่เก็บข้อมูล และเครือข่ายให้โปรแกรมต่าง ๆ ใช้ร่วมกัน
            Linux เป็นหนึ่งใน OS เหล่านั้น
          </p>
          <p>
            Linus Torvalds สร้าง Linux ในปี 1991 ขณะเรียนอยู่ที่มหาวิทยาลัยเฮลซิงกิ
            โดยมีหน้าตาและแนวคิดคล้าย Unix ซึ่งเกิดมาตั้งแต่ปลายยุค 1960
          </p>
          <DataTable
            caption="จุดเด่นของ Linux"
            head={["จุดเด่น", "แปลว่าอะไรในทางปฏิบัติ"]}
            rows={[
              ["Open source", "ใครก็ดูโค้ด แก้ และแจกต่อได้ตามสัญญา GPL"],
              ["หลายคนหลายงานพร้อมกัน", "คนหลายคนล็อกอินเครื่องเดียวกันและรันหลายโปรแกรมได้พร้อมกัน"],
              ["Modular", "เลือกติดตั้งเฉพาะส่วนที่ใช้ และเพิ่มความสามารถทีหลังได้"],
              ["เสถียร", "รันต่อเนื่องได้นานโดยไม่ค้าง จึงเหมาะกับ server"],
            ]}
          />
          <Note title="ทำไมคนทำ cloud ต้องรู้ Linux">
            Server บน cloud จำนวนมากเป็น Linux และมักไม่มีหน้าจอให้คลิก
            ทั้ง module นี้จึงฝึกสั่งงานด้วยการพิมพ์คำสั่ง
          </Note>
        </>
      ),
    },
    {
      id: "components",
      title: "ส่วนประกอบของ Linux",
      body: (
        <>
          <p>เลือกดูทีละส่วน</p>
          <DetailExplorer
            items={[
              {
                name: "Kernel",
                summary: "แกนกลางที่คุมทุกอย่างในระบบ",
                points: [
                  "แบ่งเวลา CPU ให้แต่ละโปรแกรม",
                  "จัดสรรหน่วยความจำ",
                  "คุยกับอุปกรณ์ เช่น ดิสก์และการ์ดเครือข่าย",
                  "ดูแลการเข้าถึงไฟล์และโฟลเดอร์",
                ],
              },
              {
                name: "Daemon",
                summary: "โปรแกรมที่ทำงานเบื้องหลังโดยไม่มีใครนั่งสั่ง",
                points: [
                  "ชื่อมักลงท้ายด้วย d",
                  { term: "`sshd`", description: "รอรับการเชื่อมต่อ SSH" },
                  { term: "`syslogd`", description: "เก็บข้อความจากระบบลงไฟล์ log" },
                ],
              },
              {
                name: "Application",
                summary: "โปรแกรมที่ช่วยให้คนทำงานอย่างหนึ่งได้",
                points: ["เช่น web browser, text editor และฐานข้อมูล"],
              },
              {
                name: "Data file",
                summary: "ข้อมูลที่ผู้ใช้สร้างหรือเก็บไว้",
                points: [
                  "เช่น เอกสาร รูป และเพลง",
                  "ชื่อเต็มประกอบด้วยโฟลเดอร์ ชื่อไฟล์ และนามสกุล เช่น `/pictures/dog.gif`",
                ],
              },
              {
                name: "Configuration file",
                summary: "ไฟล์ข้อความที่เก็บการตั้งค่าของระบบและโปรแกรม",
                points: [
                  "ส่วนใหญ่อยู่ใน `/etc` และเปิดอ่านได้เหมือนไฟล์ข้อความทั่วไป",
                  "นามสกุลที่พบบ่อยคือ `.conf` `.cnf` `.cfg` และ `.ini`",
                  "บางไฟล์เป็นชุดคำสั่งที่รันตอนเปิดเครื่องหรือตอนล็อกอิน",
                ],
              },
            ]}
          />
          <Note title="จุดที่สไลด์อาจทำให้สับสน">
            สไลด์ยกตัวอย่างว่า <code>/etc/group</code> เก็บรายชื่อผู้ใช้ของระบบ
            จริง ๆ ไฟล์นี้เก็บ<strong>กลุ่ม</strong>และสมาชิกในกลุ่ม ส่วนบัญชีผู้ใช้อยู่ใน{" "}
            <code>/etc/passwd</code> ซึ่งบท Users and Groups อธิบายไว้ตรงกันแบบนี้
          </Note>
        </>
      ),
    },
    {
      id: "interfaces",
      title: "GUI, CLI และ shell",
      body: (
        <>
          <DataTable
            caption="เทียบ GUI กับ CLI"
            head={["", "GUI", "CLI"]}
            rows={[
              ["สั่งงานด้วย", "เมาส์และหน้าต่าง", "การพิมพ์คำสั่ง"],
              ["ข้อดี", "เห็นภาพ เริ่มใช้ง่าย", "กินเครื่องน้อย ตัวเลือกเยอะ และทำเป็นสคริปต์ได้"],
              ["เจอที่ไหน", "คอมพิวเตอร์ส่วนตัว", "Linux server เกือบทั้งหมด"],
            ]}
          />
          <p>
            เวลาใช้ CLI เราไม่ได้คุยกับ kernel โดยตรง แต่คุยผ่าน <strong>shell</strong>{" "}
            ที่รับคำสั่งไปแปลให้
          </p>
          <FlowFigure
            nodes={[
              { name: "เรา", detail: "พิมพ์ `ls`" },
              { name: "Shell", detail: "ตีความและเรียกโปรแกรม" },
              { name: "Kernel", detail: "อ่านรายชื่อไฟล์จากดิสก์" },
              { name: "หน้าจอ", detail: "แสดงผลลัพธ์" },
            ]}
            caption="เส้นทางของคำสั่งหนึ่งคำสั่ง"
          />
          <p>
            Shell มีหลายแบบ เช่น <code>sh</code>, <code>ksh</code> และ <code>bash</code>{" "}
            ซึ่ง Bash เป็นค่าเริ่มต้นของ Linux ส่วนใหญ่ และเป็นตัวเดียวที่ใช้ในคอร์สนี้
          </p>
        </>
      ),
    },
    {
      id: "man-pages",
      title: "ติดตรงไหนให้เปิด man",
      body: (
        <>
          <p>
            Linux มีคู่มือติดมาในเครื่อง เปิดด้วย <code>man</code> ตามด้วยชื่อคำสั่ง
          </p>
          <CodeBlock
            label="ตัวอย่างการเปิดคู่มือ"
            code={`man ls        # คู่มือของ ls
man man       # คู่มือของ man เอง
ls --help     # สรุปสั้น ๆ คำสั่งส่วนใหญ่มีให้`}
          />
          <DataTable
            caption="หัวข้อในหน้า man"
            head={["หัวข้อ", "บอกอะไร"]}
            rows={[
              ["NAME", "ชื่อและหน้าที่แบบหนึ่งบรรทัด"],
              ["SYNOPSIS", "รูปแบบการพิมพ์ สิ่งที่อยู่ใน [ ] ไม่ใส่ก็ได้"],
              ["DESCRIPTION", "คำอธิบายละเอียด"],
              ["OPTIONS", "ตัวเลือกทั้งหมด"],
            ]}
          />
          <DataTable
            caption="ปุ่มที่ใช้ในหน้า man"
            head={["ปุ่ม", "ผล"]}
            rows={[
              ["ลูกศรขึ้นลง", "เลื่อนทีละบรรทัด"],
              ["Space", "เลื่อนลงหนึ่งหน้า"],
              ["`/คำค้น`", "ค้นหา แล้วกด `n` เพื่อไปคำถัดไป"],
              ["`q`", "ออก"],
            ]}
          />
        </>
      ),
    },
    {
      id: "distributions",
      title: "Distribution",
      body: (
        <>
          <p>
            Linux แท้ ๆ คือแค่ kernel ผู้พัฒนาแต่ละเจ้าจึงนำ kernel
            มารวมกับเครื่องมือและโปรแกรมให้พร้อมใช้ เรียกว่า <strong>distribution</strong> หรือ distro
          </p>
          <DataTable
            caption="สายหลักของ distribution"
            head={["ต้นสาย", "ผู้ดูแล", "ที่แตกออกมา"]}
            rows={[
              ["Fedora", "Red Hat สนับสนุน", "RHEL, CentOS และ Amazon Linux"],
              ["Debian", "ชุมชน เน้นซอฟต์แวร์เสรี", "Ubuntu ของ Canonical"],
              ["openSUSE", "SUSE สนับสนุน", "SUSE Linux Enterprise"],
            ]}
          />
          <p>
            คำสั่งพื้นฐานเหมือนกันแทบทุก distro ที่ต่างชัดคือวิธีติดตั้งโปรแกรม
            สาย Red Hat ใช้ <code>yum</code> หรือ <code>dnf</code> ส่วนสาย Debian ใช้{" "}
            <code>apt</code>
          </p>
          <Note title="สไลด์เก่ากว่าปัจจุบัน">
            บทเรียนใช้ Amazon Linux 2 ซึ่ง AWS หยุดสนับสนุนตั้งแต่ 30 มิถุนายน 2026
            เครื่องใหม่ควรใช้ Amazon Linux 2023 ส่วน CentOS Linux
            ก็หมดอายุครบทุกรุ่นแล้วตั้งแต่ 30 มิถุนายน 2024 คำสั่งใน module
            นี้ยังใช้ได้เกือบทั้งหมด จุดไหนต่างจะบอกไว้ในบทนั้น
          </Note>
        </>
      ),
    },
    {
      id: "connect",
      title: "เชื่อมต่อเครื่อง Linux บน EC2",
      body: (
        <>
          <p>
            เราเข้าเครื่องที่อยู่ไกลผ่าน <strong>SSH</strong> ซึ่งเข้ารหัสข้อมูลตลอดทาง
            ใช้ port 22 และยืนยันตัวด้วย private key แทนรหัสผ่าน
          </p>
          <FlowFigure
            nodes={[
              { name: "เครื่องเรา", detail: "SSH client และ private key" },
              { name: "Security group", detail: "ต้องเปิด port 22 ให้ IP ของเรา" },
              { name: "EC2 instance", detail: "ผู้ใช้เริ่มต้นคือ `ec2-user`" },
            ]}
            caption="สิ่งที่ต้องพร้อมก่อนเชื่อมต่อ"
          />
          <StepList
            steps={[
              { title: "ดาวน์โหลดกุญแจ", detail: "ไฟล์ .pem สำหรับ ssh หรือ .ppk สำหรับ PuTTY ถ้ามีแค่ .pem ใช้ PuTTYgen แปลงได้" },
              { title: "จำกัดสิทธิ์ของไฟล์กุญแจ", detail: "บน macOS และ Linux ใช้ `chmod 400 labsuser.pem` ไม่อย่างนั้น ssh จะไม่ยอมใช้กุญแจ" },
              { title: "เชื่อมต่อ", detail: "`ssh -i labsuser.pem ec2-user@IP-ของเครื่อง`" },
              { title: "ตอบ yes ในครั้งแรก", detail: "SSH ถามเพื่อให้ยืนยันว่ารู้จักเครื่องปลายทาง แล้วจะจำไว้" },
            ]}
          />
          <p>
            บทเรียนแนะนำ PuTTY สำหรับ Windows แต่ Windows 10 และ 11 ส่วนใหญ่มีคำสั่ง{" "}
            <code>ssh</code> มาให้แล้ว ลองพิมพ์ <code>ssh</code> ใน PowerShell ดูก่อนได้
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "Linux เป็น OS แบบ open source ที่คล้าย Unix",
    "Kernel คุมฮาร์ดแวร์ ส่วน shell รับคำสั่งจากเราไปส่งต่อ",
    "Distribution คือ kernel รวมกับเครื่องมือและโปรแกรมที่พร้อมใช้",
    "Bash เป็น shell เริ่มต้นของ Linux ส่วนใหญ่",
    "ลืมวิธีใช้คำสั่งไหน ให้เปิด `man` ตามด้วยชื่อคำสั่ง",
  ],
  selfCheck: [
    {
      question: "Ubuntu กับ Amazon Linux ใช้ kernel ตระกูลเดียวกัน แล้วต่างกันที่ไหน",
      answer: "ต่างที่เครื่องมือและโปรแกรมที่ผู้พัฒนารวมมาให้ เช่น ตัวติดตั้งโปรแกรม รอบการอัปเดต และค่าเริ่มต้นของระบบ",
    },
    {
      question: "ทำไม server ถึงมักไม่ติดตั้ง GUI",
      answer: "GUI กิน RAM และ CPU โดยที่ไม่มีใครนั่งดูหน้าจอ และงานที่ทำซ้ำเขียนเป็นสคริปต์ผ่าน CLI ได้สะดวกกว่า",
    },
    {
      question: "ssh แล้วหมุนนานจนหมดเวลา ควรดูอะไรก่อน",
      answer: "ดูว่า security group เปิด port 22 ให้ IP ปัจจุบันของเราหรือยัง และใช้ public IP ถูกเครื่องหรือไม่",
    },
  ],
};
