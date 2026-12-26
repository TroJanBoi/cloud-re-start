import { FlowFigure } from "@/components/diagrams/flow-figure";
import { LogLevelPicker } from "@/components/diagrams/log-level-picker";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const managingLinuxLogFiles: Lesson = {
  slug: "managing-linux-log-files",
  title: "Managing Linux Log Files",
  summary: "Log เก็บอะไร อยู่ที่ไหน อ่านและค้นอย่างไร และทำอย่างไรไม่ให้กินดิสก์จนเต็ม",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076580",
  sections: [
    {
      id: "why",
      title: "Log มีไว้ทำไม",
      body: (
        <>
          <p>
            Log คือบันทึกว่าเกิดอะไรขึ้นในเครื่องและเมื่อไร พอมีปัญหา
            นี่คือที่แรกที่ใช้ย้อนดูว่าใครทำอะไร และโปรแกรมไหนพัง
          </p>
          <DataTable
            caption="ชนิดของ log"
            head={["ชนิด", "บันทึกเรื่อง"]}
            rows={[
              ["System", "การเปิดและปิดเครื่อง"],
              ["Event", "การล็อกอินและออก"],
              ["Application", "การเริ่มทำงาน สิ่งที่ทำ และข้อผิดพลาดของโปรแกรม"],
              ["Service", "การทำงานของบริการเบื้องหลัง"],
            ]}
          />
          <p>ประโยชน์หลักมีสี่ข้อ</p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>หาสาเหตุของปัญหา หรือเห็นสัญญาณก่อนจะพัง</li>
            <li>ตรวจสอบความปลอดภัยว่ามีใครเข้าถึงโดยไม่ได้รับอนุญาต</li>
            <li>พิสูจน์ว่าให้บริการได้ตามข้อตกลง (SLA)</li>
            <li>ทำตามข้อกำหนดของอุตสาหกรรมที่บังคับให้เก็บ log</li>
          </ul>
        </>
      ),
    },
    {
      id: "levels",
      title: "ระดับความรุนแรง",
      body: (
        <>
          <p>
            ข้อความแต่ละบรรทัดมีระดับ 0 ถึง 7 เลขยิ่งน้อยยิ่งร้ายแรง เวลาตั้งระดับไว้ที่ค่าหนึ่ง
            ระบบจะเก็บระดับนั้นและที่<strong>ร้ายแรงกว่า</strong>
          </p>
          <LogLevelPicker />
          <Note title="จุดที่สไลด์พูดสลับ">
            คำอธิบายใต้สไลด์บอกว่าเลือก WARN แล้วจะเห็น NOTICE, INFO และ DEBUG ด้วย
            ซึ่งกลับด้านกับตารางในสไลด์เดียวกัน ที่ถูกคือ WARN เห็น 0 ถึง 4
            ส่วนสามระดับนั้นจะ<strong>ไม่</strong>ถูกเก็บ
          </Note>
          <p>
            ตั้ง DEBUG ไว้ตลอดจะได้ log มหาศาลและหาของสำคัญไม่เจอ
            เปิดเฉพาะช่วงที่กำลังหาปัญหา แล้วปรับกลับ
          </p>
        </>
      ),
    },
    {
      id: "locations",
      title: "Log อยู่ที่ไหน",
      body: (
        <>
          <p>
            ส่วนใหญ่อยู่ใน <code>/var/log</code> ชื่อไฟล์ต่างกันตามสาย distro
            และหลายไฟล์ต้องใช้ sudo เพื่ออ่าน
          </p>
          <DataTable
            caption="ไฟล์ log สำคัญ"
            head={["เรื่อง", "สาย Red Hat", "สาย Debian"]}
            rows={[
              ["ระบบทั่วไป", "`/var/log/messages`", "`/var/log/syslog`"],
              ["ล็อกอินและ sudo", "`/var/log/secure`", "`/var/log/auth.log`"],
              ["Apache", "`/var/log/httpd/`", "`/var/log/apache2/`"],
              ["งานตั้งเวลา", "`/var/log/cron`", "รวมอยู่ใน syslog"],
              ["ติดตั้งโปรแกรม", "`/var/log/yum.log` หรือ `dnf.log`", "`/var/log/apt/`"],
              ["เมล", "`/var/log/maillog`", "`/var/log/mail.log`"],
              ["ตอนบูต", "`/var/log/boot.log`", "`/var/log/boot.log`"],
            ]}
          />
          <p>
            <code>lastlog</code> แสดงการล็อกอินล่าสุดของแต่ละบัญชี ดูคนเดียวด้วย{" "}
            <code>lastlog -u ec2-user</code> หรือเฉพาะ 1 วันที่ผ่านมาด้วย{" "}
            <code>lastlog -t 1</code>
          </p>
        </>
      ),
    },
    {
      id: "read-logs",
      title: "อ่านและค้น log",
      body: (
        <>
          <DataTable
            caption="เลือกวิธีอ่าน"
            head={["สถานการณ์", "คำสั่ง"]}
            rows={[
              ["ดูว่าเพิ่งเกิดอะไร", "`sudo tail -n 50 /var/log/messages`"],
              ["เฝ้าดูขณะทดสอบ", "`sudo tail -f /var/log/httpd/error_log`"],
              ["ไล่อ่านไฟล์ยาว", "`sudo less /var/log/messages`"],
              ["หาคำ", "`sudo grep -i error /var/log/messages`"],
              ["หาพร้อมบรรทัดรอบ ๆ", "`grep -C 3 ERROR app.log`"],
              ["นับจำนวน", "`grep -c ERROR app.log`"],
            ]}
          />
          <FlowFigure
            nodes={[
              { name: "จดเวลา", detail: "ปัญหาเกิดกี่โมง" },
              { name: "เลือกไฟล์", detail: "ของโปรแกรมที่มีปัญหา" },
              { name: "ค้น", detail: "error หรือ fail ใกล้เวลานั้น" },
              { name: "อ่านย้อนขึ้น", detail: "หา error แรก ไม่ใช่ตัวสุดท้าย" },
            ]}
            caption="วิธีไล่หาสาเหตุจาก log error ตัวแรกมักเป็นต้นเหตุ ที่ตามมาเป็นผลพวง"
          />
          <p>
            <code>tail -f app.log | grep error</code> เฝ้าดูเฉพาะบรรทัดที่มีคำว่า error
            โดยจะรอบรรทัดใหม่ไปเรื่อย ๆ จนกว่าจะกด Ctrl+C
          </p>
        </>
      ),
    },
    {
      id: "journalctl",
      title: "journalctl บนระบบรุ่นใหม่",
      body: (
        <>
          <p>
            ส่วนนี้เพิ่มจากบทเรียน Amazon Linux 2023 ไม่ติดตั้ง rsyslog มาให้ จึงไม่มี{" "}
            <code>/var/log/messages</code> และ <code>/var/log/secure</code> แต่เก็บใน systemd
            journal ซึ่งอ่านด้วย <code>journalctl</code>
          </p>
          <DataTable
            caption="คำสั่ง journalctl"
            head={["คำสั่ง", "ดูอะไร"]}
            rows={[
              ["`sudo journalctl -u sshd`", "เฉพาะ service เดียว"],
              ["`sudo journalctl -f`", "เฝ้าดูแบบสด"],
              ["`sudo journalctl -p err`", "ระดับ error ขึ้นไป"],
              ["`sudo journalctl --since \"1 hour ago\"`", "หนึ่งชั่วโมงที่ผ่านมา"],
              ["`sudo journalctl -b`", "ตั้งแต่บูตครั้งนี้"],
            ]}
          />
          <p>
            ถ้าต้องการไฟล์แบบเดิม ติดตั้ง <code>rsyslog</code> เพิ่มได้ ส่วน log
            ของโปรแกรมอย่าง Apache ยังอยู่ใน <code>/var/log/httpd/</code> เหมือนเดิม
          </p>
        </>
      ),
    },
    {
      id: "rotation",
      title: "Log rotation",
      body: (
        <>
          <p>
            Server ที่มีคนใช้เยอะเขียน log ทุก request ปล่อยไว้ดิสก์จะเต็มและทั้งเครื่องหยุดทำงานได้{" "}
            <code>logrotate</code> จึงตัดไฟล์เป็นช่วง บีบอัดของเก่า และลบเมื่อเกินจำนวน
          </p>
          <FlowFigure
            nodes={[
              { name: "app.log", detail: "กำลังเขียนอยู่" },
              { name: "app.log-20261226", detail: "เปลี่ยนชื่อเมื่อครบกำหนด" },
              { name: "app.log-20261219.gz", detail: "รอบก่อน บีบอัดแล้ว" },
              { name: "ลบ", detail: "เก่าเกินจำนวนที่เก็บ" },
            ]}
            caption="ชีวิตของไฟล์ log เมื่อหมุนทุกสัปดาห์"
          />
          <CodeBlock
            label="/etc/logrotate.d/app"
            code={`/var/log/app/*.log {
    weekly          # หมุนทุกสัปดาห์
    rotate 4        # เก็บย้อนหลัง 4 ไฟล์
    compress        # บีบอัดไฟล์เก่า
    missingok       # ไม่มีไฟล์ก็ไม่ต้องฟ้อง
    notifempty      # ไฟล์ว่างไม่ต้องหมุน
}`}
          />
          <p>
            ตั้งตามขนาดแทนเวลาได้ด้วย <code>size 100M</code> และทดสอบโดยไม่ทำจริงด้วย{" "}
            <code>sudo logrotate -d /etc/logrotate.d/app</code>
          </p>
          <Note title="อย่าเก็บ log ไว้แค่ในเครื่อง">
            ถ้า EC2 ถูก terminate log ในเครื่องก็หายไปด้วย
            และคนที่เจาะเข้ามาได้อาจลบร่องรอย งานจริงจึงส่ง log ไปเก็บข้างนอก เช่น
            Amazon CloudWatch Logs
          </Note>
        </>
      ),
    },
  ],
  takeaways: [
    "Log บอกว่าเกิดอะไรขึ้นเมื่อไร ใช้หาสาเหตุและตรวจความปลอดภัย",
    "ส่วนใหญ่อยู่ใน `/var/log`",
    "ระดับ 0 ร้ายแรงสุด ตั้งไว้ที่ระดับไหนจะเก็บระดับนั้นและที่ร้ายแรงกว่า",
    "ค้นด้วย `grep` เฝ้าดูด้วย `tail -f`",
    "Log rotation ป้องกันไม่ให้ log กินดิสก์จนเต็ม",
  ],
  selfCheck: [
    {
      question: "สงสัยว่ามีคนเดารหัสผ่าน SSH ควรดูไฟล์ไหน",
      answer: "`/var/log/secure` บนสาย Red Hat หรือ `/var/log/auth.log` บนสาย Debian ส่วน Amazon Linux 2023 ใช้ `sudo journalctl -u sshd`",
    },
    {
      question: "ตั้งระดับไว้ที่ ERROR จะเห็นข้อความ WARN หรือไม่",
      answer: "ไม่เห็น เพราะ WARN คือ 4 ซึ่งร้ายแรงน้อยกว่า ERROR ที่เป็น 3",
    },
    {
      question: "ตั้ง `weekly` และ `rotate 4` จะย้อนดู log ได้นานแค่ไหน",
      answer: "ราวสี่สัปดาห์ บวกกับไฟล์ปัจจุบัน ถ้ากฎขององค์กรให้เก็บนานกว่านั้นต้องเพิ่มจำนวนหรือส่งไปเก็บที่อื่น",
    },
  ],
};
