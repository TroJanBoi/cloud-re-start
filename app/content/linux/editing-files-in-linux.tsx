import { VimModes } from "@/components/diagrams/vim-modes";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const editingFilesInLinux: Lesson = {
  slug: "editing-files-in-linux",
  title: "Editing Files in Linux",
  summary: "แก้ไฟล์ข้อความบน server ด้วย Vim และ nano พร้อมคำสั่งขั้นต่ำที่ต้องจำให้ได้",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076550",
  sections: [
    {
      id: "why",
      title: "ทำไมต้องแก้ไฟล์ใน terminal",
      body: (
        <>
          <p>
            การตั้งค่าของ Linux แทบทั้งหมดอยู่ในไฟล์ข้อความ และ server ส่วนใหญ่ไม่มี GUI
            จะปรับอะไรจึงต้องแก้ไฟล์ใน terminal ให้เป็น
          </p>
          <DataTable
            caption="เทียบ text editor สามตัว"
            head={["", "Vim", "nano", "gedit"]}
            rows={[
              ["ใช้ผ่าน", "CLI", "CLI", "GUI"],
              ["เริ่มใช้", "ต้องจำคำสั่งก่อน", "พิมพ์ได้เลย", "เหมือน Notepad"],
              ["มีในเครื่อง", "Vi หรือ Vim มีแทบทุก distro", "บาง distro ต้องติดตั้งเอง", "ต้องมี GUI ก่อน"],
              ["เหมาะกับ", "คนที่แก้ไฟล์บ่อย", "แก้เร็ว ๆ ไม่กี่บรรทัด", "Linux แบบ desktop"],
            ]}
          />
          <p>
            ต่อให้ชอบ nano มากกว่า ก็ควรใช้ Vim ขั้นพื้นฐานได้
            เพราะบางเครื่องมีแค่ตัวนี้ตัวเดียว
          </p>
        </>
      ),
    },
    {
      id: "vim-modes",
      title: "Vim มีหลายโหมด",
      body: (
        <>
          <p>
            จุดที่คนเริ่มใช้งงที่สุดคือ เปิดมาแล้วพิมพ์ไม่ได้ เพราะ Vim เริ่มที่ command mode
            ลองกดปุ่มด้านล่างแล้วดูว่าย้ายไปโหมดไหน
          </p>
          <VimModes />
          <Note title="หลงโหมดเมื่อไร กด ESC">
            ESC พากลับมา command mode เสมอ กดซ้ำกี่ครั้งก็ไม่เสียหาย
          </Note>
        </>
      ),
    },
    {
      id: "vim-minimum",
      title: "ขั้นต่ำที่ต้องจำ",
      body: (
        <StepList
          steps={[
            { title: "เปิดไฟล์", detail: "`vim notes.txt` ถ้ายังไม่มีไฟล์ จะสร้างให้ตอนบันทึก" },
            { title: "กด i แล้วพิมพ์", detail: "เข้า insert mode" },
            { title: "กด ESC", detail: "กลับ command mode" },
            { title: "พิมพ์ :wq แล้ว Enter", detail: "บันทึกและออก" },
            { title: "ถ้าแก้พลาด พิมพ์ :q! แล้ว Enter", detail: "ออกโดยทิ้งสิ่งที่แก้ทั้งหมด" },
          ]}
        />
      ),
    },
    {
      id: "vim-commands",
      title: "คำสั่ง Vim ที่ช่วยให้เร็วขึ้น",
      body: (
        <>
          <p>ทั้งหมดนี้ใช้ใน command mode และแยกตัวพิมพ์เล็กใหญ่</p>
          <DataTable
            caption="คำสั่ง Vim ใน command mode"
            head={["กด", "ผล"]}
            rows={[
              ["`h` `j` `k` `l`", "ไปซ้าย ลง ขึ้น ขวา ใช้ปุ่มลูกศรแทนได้"],
              ["`gg` และ `G`", "ไปบรรทัดแรกและบรรทัดสุดท้าย"],
              ["`42G`", "ไปบรรทัดที่ 42"],
              ["`/คำค้น`", "ค้นหา กด `n` ไปคำถัดไป"],
              ["`x`", "ลบตัวอักษรตรงเคอร์เซอร์"],
              ["`dd`", "ลบหรือตัดทั้งบรรทัด"],
              ["`yy`", "คัดลอกทั้งบรรทัด"],
              ["`p`", "วาง"],
              ["`u`", "ย้อนกลับ และ Ctrl+R ทำซ้ำ"],
              ["`o`", "เปิดบรรทัดใหม่ด้านล่างแล้วเริ่มพิมพ์"],
              ["`a`", "เริ่มพิมพ์ต่อจากเคอร์เซอร์"],
              ["`:%s/old/new/g`", "แทนคำทั้งไฟล์"],
            ]}
          />
          <Note title="ต่างจากในสไลด์">
            สไลด์แปล y ว่าตัด แต่ y คือ<strong>คัดลอก</strong> ตัวที่ตัดคือ d
            คำสั่งลบบรรทัดเป็นตัวพิมพ์เล็ก <code>dd</code> และ <code>:s/old/new/g</code>{" "}
            แทนเฉพาะบรรทัดที่เคอร์เซอร์อยู่ ถ้าจะแทนทั้งไฟล์ต้องมี <code>%</code>
          </Note>
          <p>
            อยากฝึกจริง พิมพ์ <code>vimtutor</code> ใน shell
            เป็นแบบฝึกหัดที่ทำตามได้ทีละขั้น ส่วนใน Vim พิมพ์ <code>:help</code>{" "}
            เพื่อเปิดคู่มือ
          </p>
        </>
      ),
    },
    {
      id: "nano",
      title: "nano",
      body: (
        <>
          <p>
            เปิดแล้วพิมพ์ได้ทันที คำสั่งหลักแสดงอยู่ล่างจอ โดย <code>^</code> หมายถึง Ctrl
            และ <code>M</code> หมายถึง Alt
          </p>
          <DataTable
            caption="ปุ่มของ nano"
            head={["กด", "ผล"]}
            rows={[
              ["Ctrl+O", "บันทึก แล้วกด Enter ยืนยันชื่อไฟล์"],
              ["Ctrl+X", "ออก ถ้ายังไม่บันทึกจะถามก่อน"],
              ["Ctrl+K", "ตัดทั้งบรรทัด"],
              ["Ctrl+U", "วาง"],
              ["Ctrl+W", "ค้นหา"],
              ["Ctrl+\\", "ค้นหาแล้วแทนที่"],
              ["Ctrl+G", "ดูความช่วยเหลือ"],
            ]}
          />
          <p>
            ถ้ายังไม่มี ติดตั้งด้วย <code>sudo apt install nano</code> บน Ubuntu หรือ{" "}
            <code>sudo dnf install nano</code> บน Amazon Linux 2023
          </p>
        </>
      ),
    },
    {
      id: "safe-editing",
      title: "แก้ไฟล์ระบบให้ปลอดภัย",
      body: (
        <>
          <p>ส่วนนี้เพิ่มจากบทเรียน เป็นนิสัยที่ช่วยให้ย้อนกลับได้เมื่อแก้พลาด</p>
          <StepList
            steps={[
              { title: "สำรองก่อน", detail: "`sudo cp /etc/hosts /etc/hosts.bak`" },
              { title: "เปิดด้วย sudo", detail: "ไฟล์ใน /etc เป็นของ root ถ้าลืม sudo จะแก้ได้แต่บันทึกไม่ได้" },
              { title: "เทียบก่อนใช้จริง", detail: "`diff /etc/hosts.bak /etc/hosts` ดูว่าเปลี่ยนเฉพาะที่ตั้งใจ" },
              { title: "เริ่ม service ใหม่ถ้าจำเป็น", detail: "โปรแกรมส่วนใหญ่อ่านไฟล์ตั้งค่าแค่ตอนเริ่มทำงาน" },
            ]}
          />
        </>
      ),
    },
  ],
  takeaways: [
    "Vim มีแทบทุกเครื่อง จึงควรใช้เป็นอย่างน้อยขั้นพื้นฐาน",
    "กด `i` เพื่อพิมพ์ กด ESC เพื่อเลิกพิมพ์ แล้ว `:wq` เพื่อบันทึกและออก",
    "`:q!` ออกโดยไม่บันทึก",
    "nano พิมพ์ได้ทันที บันทึกด้วย Ctrl+O และออกด้วย Ctrl+X",
    "สำรองไฟล์ตั้งค่าก่อนแก้ทุกครั้ง",
  ],
  selfCheck: [
    {
      question: "เปิด Vim แล้วพิมพ์คำว่า hello แต่ข้อความหายหรือเพี้ยน เกิดจากอะไร",
      answer: "ยังอยู่ใน command mode ตัวอักษรจึงถูกตีความเป็นคำสั่ง ให้กด `u` เพื่อย้อน แล้วกด `i` ก่อนพิมพ์",
    },
    {
      question: "แก้ไฟล์ใน /etc เสร็จแล้วแต่บันทึกไม่ได้ เพราะอะไร",
      answer: "ไฟล์เป็นของ root และเราเปิดโดยไม่ใช้ sudo ให้ออกด้วย `:q!` แล้วเปิดใหม่ด้วย `sudo vim`",
    },
    {
      question: "อยากคัดลอกหนึ่งบรรทัดไปไว้ท้ายไฟล์ใน Vim ต้องกดอะไร",
      answer: "กด `yy` ที่บรรทัดนั้น กด `G` ไปท้ายไฟล์ แล้วกด `p`",
    },
  ],
};
