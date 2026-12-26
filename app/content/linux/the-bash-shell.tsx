import { FlowFigure } from "@/components/diagrams/flow-figure";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const theBashShell: Lesson = {
  slug: "the-bash-shell",
  title: "The Bash Shell",
  summary: "ตัวแปร, environment variable, alias และไฟล์ที่ Bash อ่านตอนเริ่มทำงาน",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076571",
  sections: [
    {
      id: "bash",
      title: "Bash ทำสองหน้าที่",
      body: (
        <>
          <p>
            Bash ย่อมาจาก Bourne Again Shell เป็นทั้ง<strong>ตัวรับคำสั่ง</strong>ที่เราพิมพ์ทีละบรรทัด
            และเป็น<strong>ภาษาเขียนโปรแกรม</strong>ที่รันคำสั่งเป็นชุดจากไฟล์ได้
            บทนี้พูดถึงสิ่งที่ใช้ร่วมกันทั้งสองแบบ
          </p>
        </>
      ),
    },
    {
      id: "variables",
      title: "ตัวแปร",
      body: (
        <>
          <p>ตัวแปรคือชื่อที่ใช้แทนค่า ตั้งครั้งเดียวแล้วเรียกใช้ซ้ำได้</p>
          <CodeBlock
            label="ตั้งค่าและเรียกใช้ตัวแปร"
            code={`restart_student="Li Juan"
echo $restart_student            # Li Juan
echo "\${restart_student}_2026"   # Li Juan_2026`}
          />
          <DataTable
            caption="กติกาของตัวแปร"
            head={["กติกา", "ถูก", "ผิด"]}
            rows={[
              ["ห้ามมีช่องว่างรอบ `=`", "`name=Mali`", "`name = Mali`"],
              ["ค่าที่มีช่องว่างต้องมีเครื่องหมายคำพูด", "`name=\"Li Juan\"`", "`name=Li Juan`"],
              ["ชื่อใช้ได้แค่ตัวอักษร ตัวเลข และ _", "`spring_2026`", "`spring!`"],
              ["ห้ามขึ้นต้นด้วยตัวเลข", "`cohort_1`", "`1_cohort`"],
              ["ใส่ `$` ตอนอ่านค่าเท่านั้น", "`echo $name`", "`$name=Mali`"],
            ]}
          />
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>ตั้งชื่อให้รู้ว่าเก็บอะไร <code>restart_student</code> ดีกว่า <code>student</code></li>
            <li>ตัวแปรที่เราตั้งใช้ตัวพิมพ์เล็ก ส่วนของระบบใช้ตัวพิมพ์ใหญ่ จะได้ไม่ทับกัน</li>
            <li>Bash เก็บทุกค่าเป็นข้อความ แม้จะเป็นตัวเลข</li>
          </ul>
          <Note title="ตัวอย่างในสไลด์ที่รันไม่ผ่าน">
            สไลด์มี <code>restart_student=Li Juan</code> แบบไม่มีเครื่องหมายคำพูด
            ถ้าพิมพ์ตามนั้น Bash จะพยายามรันคำสั่งชื่อ Juan และขึ้น command not found
            อีกจุดคือ <code>echo $(NAME)</code> ซึ่งแปลว่ารันคำสั่งชื่อ NAME ที่ถูกคือ{" "}
            <code>{"${NAME}"}</code>
          </Note>
        </>
      ),
    },
    {
      id: "environment",
      title: "Environment variable",
      body: (
        <>
          <p>
            หน้าตาเหมือนตัวแปรทั่วไป ต่างกันที่<strong>โปรแกรมที่เรารันจะมองเห็นด้วย</strong>{" "}
            ทำให้ตัวแปรธรรมดาเป็น environment variable ได้ด้วย <code>export</code>
          </p>
          <CodeBlock
            label="ผลของ export"
            code={`city=Bangkok
bash -c 'echo $city'     # ว่างเปล่า โปรแกรมลูกไม่เห็น

export city
bash -c 'echo $city'     # Bangkok`}
          />
          <DataTable
            caption="Environment variable ที่พบบ่อย"
            head={["ตัวแปร", "เก็บอะไร"]}
            rows={[
              ["`$HOME`", "home ของผู้ใช้"],
              ["`$USER`", "ชื่อผู้ใช้"],
              ["`$SHELL`", "login shell ของผู้ใช้"],
              ["`$HOSTNAME`", "ชื่อเครื่อง"],
              ["`$PATH`", "รายชื่อโฟลเดอร์ที่ใช้หาคำสั่ง"],
            ]}
          />
          <p>
            ดูทั้งหมดด้วย <code>env</code> หรือดูทีละตัวด้วย <code>echo $HOME</code>
          </p>
        </>
      ),
    },
    {
      id: "path",
      title: "$PATH ทำให้พิมพ์แค่ชื่อคำสั่งได้",
      body: (
        <>
          <p>
            พอพิมพ์ <code>ls</code> Bash จะไล่หาไฟล์ชื่อนี้ในแต่ละโฟลเดอร์ของ{" "}
            <code>$PATH</code> จากซ้ายไปขวา เจอที่ไหนก่อนใช้ที่นั่น
          </p>
          <FlowFigure
            nodes={[
              { name: "/usr/local/bin", detail: "ไม่มี ls" },
              { name: "/usr/bin", detail: "เจอ ls แล้วหยุดหา" },
              { name: "/usr/sbin", detail: "ไม่ได้ดู" },
            ]}
            caption="ตัวอย่างเมื่อ $PATH คือ /usr/local/bin:/usr/bin:/usr/sbin"
          />
          <CodeBlock
            label="ดูและเพิ่ม PATH"
            code={`echo $PATH
type ls                          # ls คืออะไรและอยู่ที่ไหน
export PATH="$PATH:$HOME/bin"    # เพิ่มโฟลเดอร์ต่อท้าย`}
          />
          <Note title="command not found">
            แปลว่าไม่เจอชื่อนี้ใน <code>$PATH</code> อาจพิมพ์ผิด ยังไม่ได้ติดตั้ง
            หรือไฟล์อยู่นอกโฟลเดอร์ที่กำหนด เวลาเพิ่มโฟลเดอร์ต้องมี{" "}
            <code>$PATH</code> เดิมอยู่ด้วย ไม่อย่างนั้นคำสั่งพื้นฐานจะหายหมด
          </Note>
        </>
      ),
    },
    {
      id: "startup-files",
      title: "ไฟล์ที่ Bash อ่านตอนเริ่ม",
      body: (
        <>
          <p>
            ตัวแปรและ alias ที่ตั้งใน terminal หายไปเมื่อปิดหน้าต่าง ถ้าอยากให้อยู่ถาวร
            ต้องเขียนลงไฟล์ที่ Bash อ่านทุกครั้ง
          </p>
          <FlowFigure
            nodes={[
              { name: "ล็อกอิน", detail: "เช่น เข้าผ่าน SSH" },
              { name: "/etc/profile", detail: "ใช้กับทุกคนในเครื่อง" },
              { name: "~/.bash_profile", detail: "ของเราเอง ตอนล็อกอิน" },
              { name: "~/.bashrc", detail: "alias และตัวเลือกของเรา" },
            ]}
            caption="ลำดับบนสาย Red Hat เมื่อเปิด shell ใหม่ซ้อนโดยไม่ล็อกอิน จะอ่านแค่ ~/.bashrc"
          />
          <DataTable
            caption="เลือกไฟล์ให้ตรงงาน"
            head={["ไฟล์", "มีผลกับ", "เหมาะกับ"]}
            rows={[
              ["`/etc/profile`", "ทุกคน ตอนล็อกอิน", "ตัวแปรกลางของเครื่อง"],
              ["`/etc/bashrc`", "ทุกคน ทุก shell", "alias และฟังก์ชันกลาง"],
              ["`~/.bash_profile`", "เราเอง ตอนล็อกอิน", "ตัวแปรอย่าง PATH"],
              ["`~/.bashrc`", "เราเอง ทุก shell", "alias ส่วนตัว"],
            ]}
          />
          <p>
            แก้ไฟล์แล้วยังไม่มีผลกับหน้าต่างที่เปิดอยู่ ให้สั่ง <code>source ~/.bashrc</code>{" "}
            หรือเปิดใหม่ ชื่อไฟล์ขึ้นต้นด้วยจุดจึงต้องใช้ <code>ls -a</code> ถึงจะเห็น
          </p>
        </>
      ),
    },
    {
      id: "alias",
      title: "Alias ย่อคำสั่งยาว",
      body: (
        <>
          <CodeBlock
            label="ตัวอย่าง alias"
            code={`alias ll='ls -la'
alias rm='rm -i'       # ถามก่อนลบ
ll                     # เท่ากับ ls -la
unalias ll             # ยกเลิก
alias                  # ดูทั้งหมดที่มี`}
          />
          <p>
            พิมพ์ใน terminal มีผลแค่ครั้งนั้น ใส่ใน <code>~/.bashrc</code> จึงจะอยู่ถาวร{" "}
            <code>unalias</code> ก็ยกเลิกแค่ shell นี้ ถ้ายังมีบรรทัดอยู่ใน{" "}
            <code>~/.bashrc</code> ครั้งหน้าจะกลับมา
          </p>
          <Note title="อย่าพึ่ง alias ในสคริปต์">
            โดยปกติ Bash ไม่ใช้ alias ในสคริปต์ และเครื่องอื่นก็ไม่มี alias ของเรา
            ในสคริปต์ให้เขียนคำสั่งเต็ม
          </Note>
        </>
      ),
    },
  ],
  takeaways: [
    "ตั้งตัวแปรด้วย `name=value` ไม่มีช่องว่างรอบ `=` และอ่านด้วย `$name`",
    "`export` ทำให้โปรแกรมที่เรารันเห็นตัวแปรด้วย",
    "`$PATH` คือรายชื่อโฟลเดอร์ที่ Bash ใช้หาคำสั่ง",
    "ใส่ alias ใน `~/.bashrc` เพื่อให้อยู่ถาวร แล้ว `source` เพื่อให้มีผลทันที",
  ],
  selfCheck: [
    {
      question: "`greeting = hello` แล้วขึ้น command not found เพราะอะไร",
      answer: "มีช่องว่างรอบ `=` Bash จึงคิดว่า greeting เป็นคำสั่ง ต้องเขียน `greeting=hello`",
    },
    {
      question: "ตั้ง alias ไว้เมื่อวาน วันนี้ล็อกอินใหม่แล้วหายไป แก้อย่างไร",
      answer: "เพิ่มบรรทัด alias ใน `~/.bashrc` แล้วสั่ง `source ~/.bashrc`",
    },
    {
      question: "ติดตั้งโปรแกรมไว้ที่ /opt/tool/bin แต่พิมพ์ชื่อแล้วไม่เจอ ทำอย่างไร",
      answer: "เรียกด้วย path เต็ม หรือเพิ่มโฟลเดอร์ด้วย `export PATH=\"$PATH:/opt/tool/bin\"` ใน `~/.bash_profile`",
    },
  ],
};
