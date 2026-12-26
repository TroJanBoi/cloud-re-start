import { FlowFigure } from "@/components/diagrams/flow-figure";
import { LineAnatomy } from "@/components/diagrams/line-anatomy";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const linuxCommandLine: Lesson = {
  slug: "linux-command-line",
  title: "Linux Command Line",
  summary: "ตั้งแต่ล็อกอิน อ่าน prompt ให้เป็น เขียนคำสั่งถูกรูปแบบ ไปจนถึงข้อมูลที่ไหลเข้าออกคำสั่ง",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076544",
  sections: [
    {
      id: "login",
      title: "เกิดอะไรขึ้นตอนล็อกอิน",
      body: (
        <>
          <FlowFigure
            nodes={[
              { name: "ใส่ชื่อผู้ใช้", detail: "เทียบกับ `/etc/passwd`" },
              { name: "ใส่รหัสผ่าน", detail: "เทียบกับ `/etc/shadow`" },
              { name: "โหลดการตั้งค่า", detail: "จากไฟล์ใน home ของผู้ใช้" },
              { name: "ได้ prompt", detail: "เริ่มที่ home directory" },
            ]}
            caption="ขั้นตอนตั้งแต่ใส่ชื่อจนพร้อมพิมพ์คำสั่ง"
          />
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>ตอนพิมพ์รหัสผ่านจะไม่มีอะไรขึ้นบนจอเลย ไม่ได้แปลว่าคีย์บอร์ดเสีย</li>
            <li>ชื่อผู้ใช้แยกตัวพิมพ์เล็กใหญ่ salazar กับ Salazar เป็นคนละบัญชี</li>
            <li>ชื่อผู้ใช้ยาวได้ไม่เกิน 32 ตัว</li>
          </ul>
          <Note title="ทำไมต้องแยกสองไฟล์">
            ทุกคนต้องอ่าน <code>/etc/passwd</code> ได้เพื่อแปลงรหัสผู้ใช้เป็นชื่อ
            จึงย้ายรหัสผ่านที่เข้ารหัสแล้วไปไว้ใน <code>/etc/shadow</code> ซึ่งผู้ใช้ทั่วไปอ่านไม่ได้
          </Note>
        </>
      ),
    },
    {
      id: "prompt",
      title: "อ่าน prompt ให้เป็น",
      body: (
        <>
          <LineAnatomy
            parts={[
              { text: "[" },
              { text: "mali", label: "ผู้ใช้", detail: "เราล็อกอินเป็นใคร" },
              { text: "@" },
              { text: "server01", label: "ชื่อเครื่อง", detail: "กำลังสั่งเครื่องไหน" },
              { text: " " },
              { text: "~", label: "โฟลเดอร์ปัจจุบัน", detail: "`~` คือ home ของเรา" },
              { text: "]" },
              { text: "$", label: "ชนิดผู้ใช้", detail: "`$` คือผู้ใช้ทั่วไป `#` คือ root" },
            ]}
            caption="หน้าตาของ prompt ต่างกันได้ตาม distro และการตั้งค่า"
          />
          <p>
            ดู prompt ก่อนกด Enter ทุกครั้ง ช่วยกันพลาดได้มาก
            โดยเฉพาะตอนเปิดหลายหน้าต่างและต่ออยู่หลายเครื่อง
          </p>
        </>
      ),
    },
    {
      id: "syntax",
      title: "รูปแบบของคำสั่ง",
      body: (
        <>
          <LineAnatomy
            parts={[
              { text: "ls", label: "Command", detail: "อยากให้ทำอะไร" },
              { text: " " },
              { text: "-l", label: "Option", detail: "ปรับวิธีทำงาน" },
              { text: " " },
              { text: "/etc", label: "Argument", detail: "ทำกับอะไร" },
            ]}
            caption="แสดงรายการไฟล์ใน /etc แบบละเอียด"
          />
          <p>
            บทเรียนเทียบกับการขับรถ คำสั่งคือขับ option คือเปิดไฟหน้า และ argument
            คือรถคันที่จะขับ แต่ละส่วนคั่นด้วยช่องว่าง และตัวพิมพ์เล็กใหญ่มีผลเสมอ
          </p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>
              Option ตัวเดียวใช้ขีดเดียวและรวมกันได้ <code>ls -l -a</code> เท่ากับ{" "}
              <code>ls -la</code>
            </li>
            <li>
              Option แบบคำเต็มใช้สองขีด เช่น <code>ls --all</code>
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "useful-commands",
      title: "คำสั่งแรก ๆ ที่ควรรู้",
      body: (
        <>
          <DataTable
            caption="คำสั่งพื้นฐาน"
            head={["คำสั่ง", "ใช้ทำอะไร"]}
            rows={[
              ["`whoami`", "ตอนนี้เป็นผู้ใช้คนไหน มีประโยชน์หลังสลับผู้ใช้"],
              ["`id`", "เลขประจำตัวผู้ใช้และกลุ่มทั้งหมดที่อยู่"],
              ["`hostname`", "ชื่อเครื่อง"],
              ["`pwd`", "ตอนนี้อยู่โฟลเดอร์ไหน"],
              ["`uptime`", "เครื่องเปิดมานานเท่าไร"],
              ["`date`", "วันและเวลา"],
              ["`cal`", "ปฏิทิน ไม่ระบุอะไรจะแสดงเดือนนี้"],
              ["`echo 'Hi!'`", "พิมพ์ข้อความออกจอ ใช้บ่อยในสคริปต์"],
              ["`touch a.txt b.txt`", "สร้างไฟล์ว่าง ถ้ามีไฟล์อยู่แล้วจะแค่อัปเดตเวลา"],
              ["`cat a.txt`", "แสดงเนื้อหาไฟล์"],
              ["`clear`", "ล้างหน้าจอ"],
            ]}
          />
        </>
      ),
    },
    {
      id: "work-faster",
      title: "พิมพ์น้อยลงด้วย Tab และ history",
      body: (
        <>
          <p>
            <strong>Tab completion</strong> พิมพ์แค่บางส่วนแล้วกด Tab
            ให้ Bash เติมชื่อคำสั่งหรือไฟล์ให้ ถ้ายังมีหลายตัวที่ตรงกัน กด Tab
            สองครั้งจะแสดงตัวเลือกทั้งหมด นอกจากเร็วแล้วยังลดการพิมพ์ผิด
          </p>
          <p>
            <strong>History</strong> Bash จำคำสั่งที่เคยใช้ไว้ใน{" "}
            <code>~/.bash_history</code>
          </p>
          <DataTable
            caption="วิธีเรียกคำสั่งเก่า"
            head={["พิมพ์หรือกด", "ผล"]}
            rows={[
              ["ลูกศรขึ้น", "ย้อนดูคำสั่งก่อนหน้า แก้แล้วรันใหม่ได้"],
              ["`history`", "แสดงรายการพร้อมหมายเลข"],
              ["`!143`", "รันคำสั่งหมายเลข 143 ทันที"],
              ["`!!`", "รันคำสั่งล่าสุดอีกครั้ง ที่ใช้บ่อยคือ `sudo !!`"],
              ["Ctrl+R", "ค้นหาคำสั่งเก่าจากบางคำ"],
            ]}
          />
          <Note title="ระวังรหัสผ่านค้างใน history">
            อย่าพิมพ์รหัสผ่านเป็นส่วนหนึ่งของคำสั่ง เพราะจะถูกจดลงไฟล์ ถ้าพลาดไปแล้วให้ลบด้วย{" "}
            <code>history -d หมายเลข</code> แล้วเปลี่ยนรหัสผ่านนั้น
          </Note>
        </>
      ),
    },
    {
      id: "streams",
      title: "stdin, stdout และ stderr",
      body: (
        <>
          <p>
            ทุกคำสั่งมีท่อข้อมูลสามท่อ ปกติขาเข้ามาจากคีย์บอร์ด
            และขาออกทั้งสองท่อไปที่หน้าจอเหมือนกัน แต่เราเปลี่ยนปลายทางแยกกันได้
          </p>
          <DataTable
            caption="ท่อข้อมูลมาตรฐาน"
            head={["ท่อ", "หมายเลข", "ใช้กับ", "ตัวอย่าง"]}
            rows={[
              ["stdin", "0", "ข้อมูลเข้า", "`cat 0< notes.txt`"],
              ["stdout", "1", "ผลลัพธ์ปกติ", "`ls -l 1> list.txt`"],
              ["stderr", "2", "ข้อความผิดพลาด", "`find / -name a.txt 2> /dev/null`"],
            ]}
          />
          <p>
            เลข 0 และ 1 ไม่ต้องเขียนก็ได้ <code>ls -l &gt; list.txt</code>{" "}
            จึงให้ผลเหมือนกัน แต่เลข 2 ต้องเขียนเสมอ
          </p>
          <CodeBlock
            label="ตัวอย่างการแยกผลลัพธ์กับ error"
            code={`# ผลลัพธ์ไปไฟล์หนึ่ง error ไปอีกไฟล์
find /etc -name "*.conf" > found.txt 2> errors.txt

# ทิ้ง error ไปเลย
find /etc -name "*.conf" 2> /dev/null`}
          />
          <p>
            <code>/dev/null</code> เป็นไฟล์พิเศษที่ทิ้งทุกอย่างที่เขียนลงไป
            ใช้ตอนที่รู้อยู่แล้วว่า error นั้นไม่สำคัญ
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "ล็อกอินแล้วระบบตรวจชื่อและรหัสผ่าน โหลดการตั้งค่า แล้วพาไปที่ home directory",
    "คำสั่งประกอบด้วย command, option และ argument",
    "Prompt ที่ลงท้ายด้วย `#` แปลว่าเป็น root ให้ระวังเป็นพิเศษ",
    "ใช้ Tab และ `history` ให้ติดมือ จะเร็วขึ้นและพิมพ์ผิดน้อยลง",
    "stdin คือ 0, stdout คือ 1, stderr คือ 2",
  ],
  selfCheck: [
    {
      question: "ใน `grep -i error app.log` อะไรคือ command, option และ argument",
      answer: "`grep` เป็น command, `-i` เป็น option ให้ไม่สนตัวพิมพ์เล็กใหญ่ ส่วน `error` กับ `app.log` เป็น argument",
    },
    {
      question: "กด Tab แล้วไม่มีอะไรเกิดขึ้น เป็นเพราะอะไรได้บ้าง",
      answer: "อาจมีหลายชื่อที่ขึ้นต้นเหมือนกัน ให้กด Tab อีกครั้งเพื่อดูทั้งหมด หรือไม่มีชื่อไหนตรงเลย",
    },
    {
      question: "รัน `ls /nofile > out.txt` แล้วทำไม error ยังขึ้นจอ",
      answer: "เพราะ `>` ย้ายแค่ stdout ส่วน error ออกทาง stderr ต้องเพิ่ม `2> err.txt`",
    },
  ],
};
