import { PathExplorer } from "@/components/diagrams/path-explorer";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const workingWithTheLinuxFileSystem: Lesson = {
  slug: "working-with-the-linux-file-system",
  title: "Working with the Linux File System",
  summary: "โฟลเดอร์สำคัญของ Linux การเดินทางระหว่างโฟลเดอร์ และคำสั่งจัดการไฟล์ที่ใช้ทุกวัน",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076553",
  sections: [
    {
      id: "everything-is-a-file",
      title: "ทุกอย่างคือไฟล์",
      body: (
        <>
          <p>
            Linux แสดงแทบทุกอย่างเป็นไฟล์ ทั้งเอกสาร โฟลเดอร์ คำสั่ง ดิสก์
            และข้อมูลของโปรแกรมที่กำลังรัน ข้อดีคือใช้เครื่องมือชุดเดียวกันได้กับทุกอย่าง
            เช่น <code>ls /proc</code> ดูข้อมูลของ process ได้เหมือนดูโฟลเดอร์
          </p>
          <p>กติกาการตั้งชื่อไฟล์</p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>ตัวพิมพ์เล็กใหญ่ถือว่าต่างกัน Report.txt กับ report.txt อยู่ด้วยกันได้</li>
            <li>ห้ามซ้ำกันในโฟลเดอร์เดียวกัน และห้ามมีเครื่องหมาย /</li>
            <li>เว้นวรรคได้แต่ควรเลี่ยง เพราะต้องใส่เครื่องหมายคำพูดทุกครั้งที่เรียก</li>
            <li>นามสกุลไม่บังคับ แต่ควรใส่ให้ตรงเพื่อให้คนอ่านรู้ว่าเป็นไฟล์อะไร</li>
            <li>ชื่อที่ขึ้นต้นด้วยจุดเป็นไฟล์ซ่อน เช่น <code>.bashrc</code></li>
          </ul>
        </>
      ),
    },
    {
      id: "directories",
      title: "โฟลเดอร์สำคัญ",
      body: (
        <>
          <p>
            Linux ไม่มีไดรฟ์ C: หรือ D: ทุกอย่างแตกแขนงมาจาก <code>/</code> ที่เดียว
            และ distro ส่วนใหญ่จัดตามมาตรฐาน Filesystem Hierarchy Standard (FHS)
            รู้เครื่องเดียวจึงเดาเครื่องอื่นได้
          </p>
          <DataTable
            caption="โฟลเดอร์มาตรฐาน"
            head={["โฟลเดอร์", "เก็บอะไร"]}
            rows={[
              ["`/`", "จุดเริ่มต้นของทุกอย่าง เรียกว่า root ของ file system"],
              ["`/boot`", "ไฟล์สำหรับบูตและ kernel"],
              ["`/dev`", "อุปกรณ์ เช่น ดิสก์"],
              ["`/etc`", "ไฟล์ตั้งค่า"],
              ["`/home`", "โฟลเดอร์ส่วนตัวของผู้ใช้ทั่วไป"],
              ["`/root`", "โฟลเดอร์ส่วนตัวของผู้ใช้ root ไม่ใช่ที่เดียวกับ `/`"],
              ["`/var`", "ข้อมูลที่โตขึ้นเรื่อย ๆ โดยเฉพาะ `/var/log`"],
              ["`/media`", "สื่อที่ถอดได้ เช่น USB"],
              ["`/mnt`", "ไดรฟ์ที่ต่อเพิ่มชั่วคราว รวมถึงไดรฟ์ในเครือข่าย"],
            ]}
          />
        </>
      ),
    },
    {
      id: "paths",
      title: "Absolute กับ relative path",
      body: (
        <>
          <DefinitionGrid
            items={[
              { term: "Absolute path", description: "เริ่มจาก `/` เสมอ บอกที่อยู่เต็ม ใช้จากที่ไหนก็ได้" },
              { term: "Relative path", description: "เริ่มจากโฟลเดอร์ที่อยู่ตอนนี้ สั้นกว่า แต่ขึ้นกับว่าเราอยู่ไหน" },
            ]}
          />
          <PathExplorer />
          <DataTable
            caption="ทางลัดของ cd"
            head={["คำสั่ง", "ไปที่"]}
            rows={[
              ["`cd ..`", "ขึ้นไปหนึ่งชั้น"],
              ["`cd ~` หรือ `cd`", "home ของเรา"],
              ["`cd -`", "โฟลเดอร์ก่อนหน้านี้"],
              ["`pwd`", "ไม่ได้ย้าย แต่บอกว่าตอนนี้อยู่ไหน"],
            ]}
          />
          <Note title="เห็น / นำหน้าเมื่อไร คือ absolute">
            <code>cd /docs</code> หาโฟลเดอร์ docs ที่ชั้นบนสุดของเครื่อง ส่วน{" "}
            <code>cd docs</code> หาในโฟลเดอร์ปัจจุบัน เฉลยท้ายสไลด์มีตัวอย่าง relative path
            ที่ขึ้นต้นด้วย / ซึ่งน่าจะพิมพ์เกินมา
          </Note>
        </>
      ),
    },
    {
      id: "ls",
      title: "ls ดูว่ามีอะไรบ้าง",
      body: (
        <>
          <DataTable
            caption="ตัวเลือกของ ls"
            head={["Option", "ผล"]}
            rows={[
              ["`-l`", "แสดงละเอียด ทั้งสิทธิ์ เจ้าของ ขนาด และเวลา"],
              ["`-a`", "รวมไฟล์ซ่อน"],
              ["`-h`", "แสดงขนาดเป็น K, M, G ใช้คู่กับ `-l`"],
              ["`-R`", "แสดงข้างในโฟลเดอร์ย่อยด้วย"],
              ["`-t`", "เรียงตามเวลา ใหม่สุดก่อน"],
              ["`-S`", "เรียงตามขนาด ใหญ่สุดก่อน"],
              ["`-r`", "กลับลำดับ"],
            ]}
          />
          <p>
            รวมกันได้ เช่น <code>ls -lhtr /var/log</code> จะเห็นไฟล์ที่เพิ่งเปลี่ยนอยู่ล่างสุดติดกับ
            prompt พอดี สีของชื่อไฟล์ช่วยแยกชนิด แต่ไม่มีมาตรฐานตายตัว ขึ้นกับการตั้งค่า
          </p>
        </>
      ),
    },
    {
      id: "view-files",
      title: "เปิดอ่านไฟล์",
      body: (
        <>
          <DataTable
            caption="เลือกคำสั่งอ่านไฟล์"
            head={["คำสั่ง", "เหมาะกับ", "ควรรู้"]}
            rows={[
              ["`cat`", "ไฟล์สั้น", "พิมพ์ออกมาทั้งหมดทีเดียว"],
              ["`less`", "ไฟล์ยาว", "เลื่อนขึ้นลงได้ ค้นหาด้วย `/` และออกด้วย `q`"],
              ["`more`", "ไฟล์ยาวแบบอ่านไล่ลง", "เก่ากว่า less และความสามารถน้อยกว่า"],
              ["`head -n 5`", "ดูต้นไฟล์", "ไม่ระบุจะได้ 10 บรรทัด"],
              ["`tail -n 5`", "ดูท้ายไฟล์", "ไม่ระบุจะได้ 10 บรรทัด"],
              ["`tail -f`", "เฝ้าดู log", "แสดงบรรทัดใหม่ทันทีที่เพิ่มเข้ามา หยุดด้วย Ctrl+C"],
            ]}
          />
          <p>
            <code>less</code> เปิดไฟล์ใหญ่ได้เร็ว เพราะไม่ต้องอ่านทั้งไฟล์ก่อนแสดงผล
          </p>
        </>
      ),
    },
    {
      id: "manage",
      title: "สร้าง คัดลอก ย้าย ลบ",
      body: (
        <>
          <DataTable
            caption="คำสั่งจัดการไฟล์และโฟลเดอร์"
            head={["คำสั่ง", "ผล"]}
            rows={[
              ["`mkdir logs`", "สร้างโฟลเดอร์"],
              ["`mkdir -p a/b/c`", "สร้างทุกชั้นที่ยังไม่มี"],
              ["`cp a.txt b.txt`", "คัดลอกไฟล์"],
              ["`cp -r docs backup`", "คัดลอกทั้งโฟลเดอร์"],
              ["`mv a.txt docs/`", "ย้ายไฟล์"],
              ["`mv a.txt b.txt`", "เปลี่ยนชื่อ"],
              ["`rm a.txt`", "ลบไฟล์"],
              ["`rm -r docs`", "ลบโฟลเดอร์และทุกอย่างข้างใน"],
              ["`rmdir empty`", "ลบได้เฉพาะโฟลเดอร์ว่าง"],
            ]}
          />
          <DataTable
            caption="ตัวเลือกที่ใช้ได้กับ cp, mv และ rm"
            head={["Option", "ผล"]}
            rows={[
              ["`-i`", "ถามก่อนเขียนทับหรือลบ"],
              ["`-v`", "บอกว่าทำอะไรไปบ้าง"],
              ["`-f`", "ไม่ถามเลย"],
            ]}
          />
          <Note title="ไม่มีถังขยะ">
            <code>rm</code> ลบแล้วกู้คืนแบบปกติไม่ได้ ส่วน <code>cp</code> กับ{" "}
            <code>mv</code> เขียนทับไฟล์ชื่อเดียวกันโดยไม่เตือน ก่อนลบหลายไฟล์ด้วย{" "}
            <code>rm *.log</code> ลอง <code>ls *.log</code> ดูก่อนว่าโดนไฟล์ไหนบ้าง
          </Note>
          <CodeBlock
            label="ลองทำตาม"
            code={`mkdir -p practice/old
cd practice
touch a.txt b.txt
cp a.txt a-copy.txt
mv b.txt old/
ls -lR
cd ..
rm -ri practice      # ถามทีละไฟล์ก่อนลบ`}
          />
          <p>
            <code>cp</code> และ <code>mv</code> มีปลายทางได้ที่เดียว คือตัวสุดท้ายในคำสั่ง
            ที่อยู่ก่อนหน้านั้นเป็นต้นทางทั้งหมด สไลด์มีตัวอย่าง <code>cp</code>{" "}
            ที่ใส่สองปลายทาง ซึ่งใช้จริงไม่ได้ ถ้าอยากได้สองที่ต้องสั่งสองครั้ง
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "Linux แสดงแทบทุกอย่างเป็นไฟล์ และทั้งหมดเริ่มจาก `/`",
    "ไฟล์ตั้งค่าอยู่ใน `/etc` ส่วน log อยู่ใน `/var/log`",
    "Absolute path ขึ้นต้นด้วย `/` ส่วน relative path นับจากที่ที่เราอยู่",
    "อ่านไฟล์ยาวใช้ `less` เฝ้า log ใช้ `tail -f`",
    "`rm` ไม่มีถังขยะ ใช้ `-i` ถ้าไม่แน่ใจ",
  ],
  selfCheck: [
    {
      question: "อยู่ที่ /home/mali/docs อยากไป /home/mali/music แบบ relative ต้องพิมพ์อะไร",
      answer: "`cd ../music` คือขึ้นไปหนึ่งชั้นที่ /home/mali แล้วเข้า music",
    },
    {
      question: "เขียนสคริปต์ให้ระบบรันเองตอนกลางคืน ควรใช้ path แบบไหน",
      answer: "Absolute path เพราะไม่รู้แน่ว่าตอนรันจะอยู่ในโฟลเดอร์ไหน",
    },
    {
      question: "`mkdir /srv/app/logs` แล้วขึ้นว่าไม่มีโฟลเดอร์ เพราะอะไร",
      answer: "/srv/app ยังไม่มี ให้เพิ่ม `-p` เพื่อสร้างทุกชั้นที่ขาด",
    },
  ],
};
