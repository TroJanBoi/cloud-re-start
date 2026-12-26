import { PipelineExplorer } from "@/components/diagrams/pipeline-explorer";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const workingWithLinuxCommands: Lesson = {
  slug: "working-with-linux-commands",
  title: "Working with Linux Commands",
  summary: "ต่อคำสั่งเล็ก ๆ เข้าด้วยกันด้วย wildcard, pipe และ redirect เพื่อดึงข้อมูลที่ต้องการ",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076562",
  sections: [
    {
      id: "quotes",
      title: "เครื่องหมายคำพูด",
      body: (
        <>
          <p>
            Bash ใช้ช่องว่างแยก argument ข้อความที่มีช่องว่างจึงต้องครอบด้วยเครื่องหมายคำพูด
            เพื่อบอกว่าเป็นก้อนเดียว
          </p>
          <CodeBlock
            label="ช่องว่างกับเครื่องหมายคำพูด"
            code={`usermod -c This is a dev user mali      # พัง ได้หลาย argument
usermod -c "This is a dev user" mali    # ถูก`}
          />
          <DataTable
            caption="เครื่องหมายคำพูดสองแบบ"
            head={["แบบ", "ตัวแปรข้างใน", "ตัวอย่าง", "ได้"]}
            rows={[
              ["คำพูดคู่", "แทนค่าให้", "`echo \"Hi $USER\"`", "Hi mali"],
              ["คำพูดเดี่ยว", "ปล่อยไว้ตามที่พิมพ์", "`echo 'Hi $USER'`", "Hi $USER"],
            ]}
          />
        </>
      ),
    },
    {
      id: "wildcards",
      title: "Wildcard",
      body: (
        <>
          <p>ใช้แทนชื่อไฟล์หลายไฟล์พร้อมกัน shell จะแปลงเป็นรายชื่อไฟล์ก่อนส่งให้คำสั่ง</p>
          <DataTable
            caption="Wildcard ของ Bash"
            head={["ตัว", "แทน", "ตัวอย่าง", "ตรงกับ"]}
            rows={[
              ["`*`", "กี่ตัวก็ได้ รวมถึงไม่มีเลย", "`*.txt`", "ทุกไฟล์ที่ลงท้ายด้วย .txt"],
              ["`?`", "หนึ่งตัวพอดี", "`sales_201?.txt`", "sales_2017.txt ถึง sales_2019.txt แต่ไม่ใช่ 2020"],
              ["`[abc]`", "ตัวใดตัวหนึ่งในวงเล็บ", "`log_[abc].txt`", "log_a.txt, log_b.txt, log_c.txt"],
              ["`[0-9]`", "ตัวใดตัวหนึ่งในช่วง", "`log_[0-9].txt`", "log_0.txt ถึง log_9.txt"],
            ]}
          />
          <p>
            ผสมกันได้ เช่น <code>log_[a-z][0-9]*</code> คือ log_ ตามด้วยตัวอักษรหนึ่งตัว
            ตัวเลขหนึ่งตัว แล้วอะไรก็ได้
          </p>
        </>
      ),
    },
    {
      id: "redirect",
      title: "Redirect ส่งผลลัพธ์ลงไฟล์",
      body: (
        <>
          <DataTable
            caption="เครื่องหมาย redirect"
            head={["เครื่องหมาย", "ผล"]}
            rows={[
              ["`>`", "เขียนลงไฟล์ ของเดิมหายหมด"],
              ["`>>`", "ต่อท้ายไฟล์"],
              ["`<`", "อ่านข้อมูลเข้าจากไฟล์"],
              ["`2>`", "เขียน error ลงไฟล์"],
              ["`2>>`", "ต่อท้าย error"],
              ["`2>&1`", "ส่ง error ไปที่เดียวกับผลลัพธ์ปกติ"],
            ]}
          />
          <CodeBlock
            label="เก็บข้อมูลเครื่องลงไฟล์"
            code={`uptime > info.txt          # สร้างไฟล์ใหม่
hostname >> info.txt       # ต่อท้าย
ip addr >> info.txt        # ต่อท้ายอีก`}
          />
          <Note title="กันเขียนทับด้วย noclobber">
            <code>&gt;</code> เขียนทับโดยไม่เตือน ถ้าเปิด <code>set -o noclobber</code>{" "}
            Bash จะ<strong>ปฏิเสธ</strong>และขึ้น error แทน ไฟล์เดิมจึงไม่เปลี่ยน
            สไลด์บอกว่าผลจะเหมือน <code>&gt;&gt;</code> ซึ่งไม่ตรงกับที่ Bash ทำจริง
            ถ้าตั้งใจเขียนทับให้ใช้ <code>&gt;|</code>
          </Note>
          <p>
            <code>tee</code> ใช้เมื่ออยากเห็นบนจอและเก็บลงไฟล์พร้อมกัน เช่น{" "}
            <code>hostname | tee host.txt</code>
          </p>
        </>
      ),
    },
    {
      id: "pipe",
      title: "Pipe ต่อคำสั่งเข้าด้วยกัน",
      body: (
        <>
          <p>
            เครื่องหมาย <code>|</code> ส่งผลของคำสั่งแรกเข้าเป็นข้อมูลของคำสั่งถัดไป
            แต่ละคำสั่งทำเรื่องเดียว แต่ต่อกันแล้วตอบคำถามยาก ๆ ได้
          </p>
          <p>ตัวอย่างนี้หาว่า IP ไหนเรียกเว็บบ่อยที่สุด กดดูทีละขั้น</p>
          <PipelineExplorer
            stages={[
              {
                command: "cat access.log",
                detail: "อ่าน log ทั้งไฟล์ออกมา",
                output: `203.0.113.5 GET /index.html 200
198.51.100.7 GET /login 401
203.0.113.5 GET /about.html 200
198.51.100.7 GET /login 401
198.51.100.7 GET /login 401
192.0.2.44 GET /index.html 200`,
              },
              {
                command: "cut -d ' ' -f 1",
                detail: "แยกด้วยช่องว่างแล้วเก็บเฉพาะช่องแรก คือ IP",
                output: `203.0.113.5
198.51.100.7
203.0.113.5
198.51.100.7
198.51.100.7
192.0.2.44`,
              },
              {
                command: "sort",
                detail: "เรียงให้ IP เดียวกันมาอยู่ติดกัน เพราะ uniq ดูแค่บรรทัดที่ติดกัน",
                output: `192.0.2.44
198.51.100.7
198.51.100.7
198.51.100.7
203.0.113.5
203.0.113.5`,
              },
              {
                command: "uniq -c",
                detail: "ยุบบรรทัดที่ซ้ำและนับจำนวน",
                output: `      1 192.0.2.44
      3 198.51.100.7
      2 203.0.113.5`,
              },
              {
                command: "sort -nr",
                detail: "เรียงตามตัวเลขจากมากไปน้อย ตัวบนสุดคือคำตอบ",
                output: `      3 198.51.100.7
      2 203.0.113.5
      1 192.0.2.44`,
              },
            ]}
          />
          <p>
            Log ในตัวอย่างแต่งขึ้นและย่อให้สั้น
            แต่วิธีคิดนี้ใช้กับ log ของ web server จริงได้เลย
          </p>
        </>
      ),
    },
    {
      id: "chaining",
      title: "ต่อหลายคำสั่งในบรรทัดเดียว",
      body: (
        <>
          <DataTable
            caption="ตัวเชื่อมคำสั่ง"
            head={["เครื่องหมาย", "คำสั่งถัดไปทำงานเมื่อ", "ตัวอย่าง"]}
            rows={[
              ["`;`", "เสมอ ไม่ว่าอันแรกจะสำเร็จหรือไม่", "`date; uptime`"],
              ["`&&`", "อันแรกสำเร็จ", "`mkdir app && cd app`"],
              ["`||`", "อันแรกล้มเหลว", "`ping -c 1 server01 || echo \"ติดต่อไม่ได้\"`"],
              ["`&` ท้ายคำสั่ง", "รันเบื้องหลัง พิมพ์ต่อได้ทันที", "`./backup.sh &`"],
            ]}
          />
          <p>
            บทเรียนเน้น <code>;</code> แต่ในงานจริง <code>&amp;&amp;</code>{" "}
            มักปลอดภัยกว่า เช่น <code>cd /tmp/old; rm -rf *</code> ถ้า cd
            ไม่สำเร็จ จะลบไฟล์ในโฟลเดอร์ที่อยู่ตอนนั้นแทน
          </p>
          <p>
            <strong>Command substitution</strong> เอาผลของคำสั่งหนึ่งไปใส่ในอีกคำสั่ง
            เขียนเป็น <code>$(คำสั่ง)</code> ส่วนแบบเก่าครอบด้วย backtick
          </p>
          <CodeBlock
            label="ตัวอย่าง command substitution"
            code={`echo "ตอนนี้อยู่ที่ $(pwd)"
tar -czf "backup-$(date +%F).tar.gz" docs/   # เช่น backup-2026-12-26.tar.gz`}
          />
        </>
      ),
    },
    {
      id: "text-tools",
      title: "เครื่องมือตัดแต่งข้อความ",
      body: (
        <>
          <DataTable
            caption="เลือกเครื่องมือให้ตรงงาน"
            head={["คำสั่ง", "ทำอะไร", "ตัวอย่าง"]}
            rows={[
              ["`grep`", "เลือกบรรทัดที่มีคำที่หา", "`ps -ef | grep sshd`"],
              ["`cut`", "ตัดเอาบางช่อง", "`cut -d ',' -f 1 names.csv`"],
              ["`sort`", "เรียงบรรทัด", "`sort -n numbers.txt`"],
              ["`uniq`", "ยุบบรรทัดซ้ำที่ติดกัน", "`sort a.txt | uniq -c`"],
              ["`sed`", "ค้นหาแล้วแทนที่", "`sed 's/page/website/g' a.txt`"],
              ["`awk`", "ประมวลผลทีละช่อง มีเงื่อนไขได้", "`awk -F ',' '$2 > 35 {print $1}' names.csv`"],
            ]}
          />
          <p>รายละเอียดที่มักพลาด</p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>
              <code>sed</code> แทนแค่ตัวแรกของแต่ละบรรทัด ใส่ <code>g</code> เพื่อแทนทั้งหมด
              และไม่แก้ไฟล์จริงถ้าไม่ใส่ <code>-i</code>
            </li>
            <li>
              <code>sort</code> เรียงแบบตัวอักษร 10 จึงมาก่อน 9 ถ้าเป็นตัวเลขให้ใส่{" "}
              <code>-n</code>
            </li>
            <li>
              <code>cut -c 1-3</code> นับเป็นตัวอักษร ส่วน <code>-f</code> นับเป็นช่องตามตัวคั่นที่ระบุด้วย{" "}
              <code>-d</code>
            </li>
            <li>
              <code>awk</code> ใช้ช่องว่างหรือ Tab เป็นตัวคั่น เปลี่ยนได้ด้วย <code>-F</code>{" "}
              และ <code>$1</code> คือช่องแรก
            </li>
          </ul>
        </>
      ),
    },
  ],
  takeaways: [
    "ครอบข้อความที่มีช่องว่างด้วยเครื่องหมายคำพูด",
    "`*` แทนกี่ตัวก็ได้ ส่วน `?` แทนหนึ่งตัวพอดี",
    "`>` เขียนทับ `>>` ต่อท้าย `2>` เก็บ error",
    "`|` ส่งผลของคำสั่งหนึ่งไปให้อีกคำสั่ง",
    "`&&` รันต่อเฉพาะเมื่อคำสั่งก่อนหน้าสำเร็จ",
  ],
  selfCheck: [
    {
      question: "มี log1.txt, log2.txt และ log10.txt คำสั่ง `ls log?.txt` ได้ไฟล์ไหนบ้าง",
      answer: "log1.txt กับ log2.txt เพราะ `?` แทนหนึ่งตัวพอดี ถ้าใช้ `log*.txt` จะได้ครบสามไฟล์",
    },
    {
      question: "ทำไมต้อง sort ก่อน uniq",
      answer: "`uniq` เทียบแค่บรรทัดที่ติดกัน ถ้าไม่เรียงก่อน บรรทัดซ้ำที่อยู่ห่างกันจะไม่ถูกยุบ",
    },
    {
      question: "อยากเก็บทั้งผลลัพธ์และ error ของ backup.sh ลงไฟล์เดียว เขียนอย่างไร",
      answer: "`./backup.sh > backup.log 2>&1`",
    },
  ],
};
