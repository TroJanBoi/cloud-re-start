import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { LineAnatomy } from "@/components/diagrams/line-anatomy";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const managingLinuxProcesses: Lesson = {
  slug: "managing-linux-processes",
  title: "Managing Linux Processes",
  summary: "ดูว่าโปรแกรมไหนกำลังรัน หยุดตัวที่ค้าง และตั้งเวลาให้งานรันเอง",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076565",
  sections: [
    {
      id: "process",
      title: "Program กับ process",
      body: (
        <>
          <p>
            <strong>Program</strong> คือไฟล์คำสั่งที่นอนอยู่ในดิสก์ พอรันขึ้นมาจะกลายเป็น{" "}
            <strong>process</strong> ที่มีหมายเลขประจำตัวเรียกว่า PID โปรแกรมเดียวรันพร้อมกันได้หลาย
            process
          </p>
          <FlowFigure
            nodes={[
              { name: "พิมพ์ชื่อคำสั่ง", detail: "เช่น `top`" },
              { name: "หาไฟล์", detail: "ไล่ดูตามโฟลเดอร์ใน `$PATH`" },
              { name: "โหลดเข้า RAM", detail: "เริ่มเป็น process" },
              { name: "ได้ PID", detail: "รอคิวใช้ CPU" },
            ]}
            caption="ตั้งแต่พิมพ์คำสั่งจนเป็น process"
          />
          <p>
            Process สร้าง process ลูกได้ด้วย <code>fork()</code>{" "}
            ลูกจะได้คุณสมบัติส่วนใหญ่ตามแม่ เช่น web server แยกลูกหลายตัวเพื่อรับผู้ใช้พร้อมกัน
          </p>
        </>
      ),
    },
    {
      id: "states",
      title: "สถานะของ process",
      body: (
        <>
          <FlowFigure
            nodes={[
              { name: "Start", detail: "ถูกสร้าง" },
              { name: "Ready", detail: "รอคิว CPU" },
              { name: "Running", detail: "กำลังทำงาน" },
              { name: "Waiting", detail: "รออะไรบางอย่าง เช่น ดิสก์" },
              { name: "Stopped", detail: "ทำเสร็จแล้ว" },
            ]}
            caption="ระหว่างทำงานจะวนไปมาระหว่าง Ready, Running และ Waiting หลายรอบก่อนจบ"
          />
          <DataTable
            caption="สถานะที่เห็นใน top"
            head={["สถานะ", "ความหมาย"]}
            rows={[
              ["running", "กำลังใช้หรือรอคิว CPU"],
              ["sleeping", "รอเหตุการณ์ เช่น รอข้อมูลเข้า process ส่วนใหญ่อยู่ในสถานะนี้"],
              ["stopped", "ถูกพักไว้ เช่น กด Ctrl+Z"],
              ["zombie", "จบแล้ว แต่ process แม่ยังไม่มารับผล"],
            ]}
          />
          <Note title="Zombie ในสไลด์สลับกัน">
            สไลด์บอกว่า zombie คือลูกที่<strong>แม่</strong>จบไปแล้ว จริง ๆ คือ
            <strong>ลูก</strong>จบแล้วแต่แม่ยังอยู่และไม่มาอ่านสถานะ ส่วนลูกที่แม่จบไปก่อนเรียกว่า
            orphan ซึ่ง systemd จะรับไปดูแลต่อ
          </Note>
        </>
      ),
    },
    {
      id: "view",
      title: "ดู process ที่กำลังรัน",
      body: (
        <>
          <DataTable
            caption="คำสั่งดู process"
            head={["คำสั่ง", "ใช้เมื่อ"]}
            rows={[
              ["`ps`", "ดูเฉพาะของเราใน terminal นี้"],
              ["`ps -ef`", "ดูทุก process ในเครื่องแบบละเอียด"],
              ["`ps -ef | grep sshd`", "หา process ที่สนใจ"],
              ["`ps -fp 1234`", "ดูเฉพาะ PID 1234"],
              ["`pidof sshd`", "อยากรู้แค่ PID"],
              ["`pstree -p`", "ดูว่าใครเป็นแม่ลูกกัน พร้อม PID"],
              ["`top`", "ดูแบบสด ออกด้วย `q`"],
            ]}
          />
          <p>
            <code>ps</code> เหมือนภาพถ่าย ส่วน <code>top</code> เหมือนวิดีโอที่อัปเดตทุกไม่กี่วินาที
          </p>
        </>
      ),
    },
    {
      id: "top",
      title: "อ่านหน้าจอ top",
      body: (
        <>
          <p>ตัวเลข CPU ด้านบนบอกได้ว่าเครื่องช้าเพราะอะไร</p>
          <DataTable
            caption="ค่า CPU ใน top"
            head={["ค่า", "เวลาที่ใช้ไปกับ", "ถ้าสูงแปลว่า"]}
            rows={[
              ["us", "โปรแกรมทั่วไป", "โปรแกรมคำนวณหนัก ดูว่าเป็นตัวไหน"],
              ["sy", "kernel", "มีการเรียกระบบถี่มาก"],
              ["id", "ว่าง", "เครื่องยังเหลือ"],
              ["wa", "รอดิสก์", "ดิสก์ช้าหรืออ่านเขียนหนัก"],
              ["hi, si", "จัดการสัญญาณจากฮาร์ดแวร์และซอฟต์แวร์", "มักเกี่ยวกับเครือข่ายที่หนักมาก"],
              ["st", "รอเพราะ hypervisor ให้ CPU กับเครื่องอื่น", "พบใน VM เช่น EC2"],
            ]}
          />
          <p>
            บรรทัด Mem คือ RAM ส่วน Swap คือพื้นที่บนดิสก์ที่ใช้แทน RAM เมื่อใกล้เต็ม
            ดิสก์ช้ากว่า RAM มาก ถ้า swap ถูกใช้เยอะเครื่องจะอืด
          </p>
          <p>
            ใน top กด <code>P</code> เรียงตาม CPU กด <code>M</code> เรียงตาม RAM และกด{" "}
            <code>k</code> เพื่อส่งสัญญาณหยุด process
          </p>
        </>
      ),
    },
    {
      id: "kill",
      title: "หยุด process",
      body: (
        <>
          <p>
            <code>kill</code> ส่งสัญญาณไปหา process ไม่ได้แปลว่าฆ่าเสมอไป
          </p>
          <DetailExplorer
            items={[
              {
                name: "15 SIGTERM",
                summary: "ขอให้จบดี ๆ เป็นค่าเริ่มต้น",
                points: [
                  "ใช้ `kill 1234`",
                  "โปรแกรมมีโอกาสบันทึกงานและปิดไฟล์ก่อน",
                  "ลองตัวนี้ก่อนเสมอ",
                ],
              },
              {
                name: "9 SIGKILL",
                summary: "บังคับจบทันที",
                points: [
                  "ใช้ `kill -9 1234`",
                  "โปรแกรมไม่มีโอกาสเก็บงาน ข้อมูลที่เขียนค้างอาจเสีย",
                  "ใช้เมื่อ SIGTERM ไม่ได้ผล",
                ],
              },
              {
                name: "19 SIGSTOP",
                summary: "พักไว้ก่อน",
                points: ["ใช้ `kill -19 1234`", "ให้ทำงานต่อด้วย `kill -CONT 1234`"],
              },
            ]}
          />
          <p>
            หยุดได้เฉพาะ process ของตัวเอง ของคนอื่นต้องใช้ <code>sudo</code>{" "}
            ก่อนกดให้ตรวจ PID อีกครั้งด้วย <code>ps -fp</code>
          </p>
        </>
      ),
    },
    {
      id: "priority-jobs",
      title: "ลำดับความสำคัญและงานเบื้องหลัง",
      body: (
        <>
          <p>
            ค่า <strong>nice</strong> บอกว่า process ยอมคนอื่นแค่ไหน -20
            คือไม่ยอมใครเลยจึงได้คิวก่อน 19 คือยอมทุกคน ปกติเริ่มที่ 0
            และผู้ใช้ทั่วไปลดค่าให้ติดลบไม่ได้
          </p>
          <CodeBlock
            label="nice และ renice"
            code={`nice -n 10 ./report.sh        # เริ่มงานแบบยอมให้งานอื่นก่อน
sudo renice -n -5 -p 1234     # เร่ง process ที่รันอยู่แล้ว`}
          />
          <DataTable
            caption="จัดการงานใน shell"
            head={["คำสั่ง", "ผล"]}
            rows={[
              ["`./backup.sh &`", "เริ่มแบบเบื้องหลังเลย"],
              ["Ctrl+Z", "พักงานที่อยู่ข้างหน้า"],
              ["`jobs`", "ดูงานทั้งหมดของ shell นี้"],
              ["`bg %1`", "ให้งานที่ 1 ทำต่อเบื้องหลัง"],
              ["`fg %1`", "ดึงงานที่ 1 กลับมาข้างหน้า"],
            ]}
          />
          <p>
            Job number ใช้ได้เฉพาะใน shell ที่สั่ง ส่วน PID ใช้ได้ทั้งเครื่อง
          </p>
        </>
      ),
    },
    {
      id: "schedule",
      title: "ตั้งเวลาด้วย at และ cron",
      body: (
        <>
          <DataTable
            caption="เทียบ at กับ cron"
            head={["", "at", "cron"]}
            rows={[
              ["รันกี่ครั้ง", "ครั้งเดียว", "ซ้ำตามรอบ"],
              ["ตัวอย่าง", "สำรองข้อมูลวันนี้ 16:00", "สำรองทุกวันอาทิตย์ 02:30"],
              ["ดูรายการ", "`at -l`", "`crontab -l`"],
              ["แก้หรือลบ", "`atrm หมายเลข`", "`crontab -e`"],
            ]}
          />
          <p>หนึ่งบรรทัดใน crontab คือหนึ่งงาน ห้าช่องแรกเป็นเวลา ช่องสุดท้ายเป็นคำสั่ง</p>
          <LineAnatomy
            parts={[
              { text: "30", label: "นาที", detail: "0 ถึง 59" },
              { text: " " },
              { text: "2", label: "ชั่วโมง", detail: "0 ถึง 23" },
              { text: " " },
              { text: "*", label: "วันที่", detail: "1 ถึง 31" },
              { text: " " },
              { text: "*", label: "เดือน", detail: "1 ถึง 12" },
              { text: " " },
              { text: "0", label: "วันในสัปดาห์", detail: "0 ถึง 6 โดย 0 คืออาทิตย์" },
              { text: " " },
              { text: "/home/mali/backup.sh", label: "คำสั่ง", detail: "ใช้ path เต็ม" },
            ]}
            caption="รันทุกวันอาทิตย์ เวลา 02:30 เครื่องหมาย * แปลว่าทุกค่า"
          />
          <DataTable
            caption="ตัวอย่างเวลาใน cron"
            head={["เวลา", "รันเมื่อ"]}
            rows={[
              ["`0 16 * * 5`", "ทุกวันศุกร์ 16:00"],
              ["`*/15 * * * *`", "ทุก 15 นาที"],
              ["`0 9 1 * *`", "วันที่ 1 ของทุกเดือน 9:00"],
              ["`0 8 * * 1-5`", "จันทร์ถึงศุกร์ 8:00"],
            ]}
          />
          <p>
            ถ้าไม่ต้องกำหนดเวลาเป๊ะ วางสคริปต์ใน <code>/etc/cron.daily</code>,{" "}
            <code>cron.hourly</code>, <code>cron.weekly</code> หรือ <code>cron.monthly</code> ได้เลย
          </p>
          <Note title="ข้อควรรู้เมื่อใช้จริง">
            <code>crontab -e</code> แก้ตารางของผู้ใช้ปัจจุบัน ไม่ต้องเป็น root
            ก่อนแก้ให้สำรองด้วย <code>crontab -l &gt; cron.bak</code> เวลาอิง timezone
            ของเครื่อง ซึ่งบน EC2 มักเป็น UTC และ Amazon Linux 2023 ไม่มี cron
            มาให้ ต้องติดตั้ง <code>cronie</code> หรือใช้ systemd timer แทน
          </Note>
        </>
      ),
    },
  ],
  takeaways: [
    "Process คือโปรแกรมที่กำลังรัน มี PID ประจำตัว",
    "`ps -ef` ดูทั้งหมด ณ ตอนนั้น `top` ดูแบบสด",
    "ลอง `kill` ธรรมดาก่อน แล้วค่อย `kill -9`",
    "nice ยิ่งน้อยยิ่งได้คิวก่อน ช่วงคือ -20 ถึง 19",
    "`at` รันครั้งเดียว `cron` รันซ้ำ",
  ],
  selfCheck: [
    {
      question: "Server ช้า top แสดง us 5, wa 80 ควรสงสัยอะไร",
      answer: "ดิสก์ เพราะ CPU ส่วนใหญ่นั่งรอการอ่านเขียน ไม่ได้คำนวณหนัก",
    },
    {
      question: "`0 0 * * 0` รันเมื่อไร",
      answer: "เที่ยงคืนของทุกวันอาทิตย์ ตาม timezone ของเครื่อง",
    },
    {
      question: "ทำไมไม่ใช้ kill -9 ตั้งแต่แรก",
      answer: "โปรแกรมจะไม่ได้บันทึกงานหรือปิดไฟล์ให้เรียบร้อย ข้อมูลอาจเสียหรือมีไฟล์ชั่วคราวค้าง",
    },
  ],
};
