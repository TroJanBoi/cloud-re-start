import { FlowFigure } from "@/components/diagrams/flow-figure";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const bashShellScripting: Lesson = {
  slug: "bash-shell-scripting",
  title: "Bash Shell Scripting",
  summary: "เปลี่ยนคำสั่งที่พิมพ์ซ้ำทุกวันให้เป็นไฟล์เดียว พร้อมเงื่อนไข การวนซ้ำ และการรับค่า",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076574",
  sections: [
    {
      id: "why",
      title: "สคริปต์คืออะไร",
      body: (
        <>
          <p>
            สคริปต์คือไฟล์ข้อความที่รวมคำสั่งไว้ สั่งครั้งเดียวรันครบทุกบรรทัด
            ได้ผลเหมือนเดิมทุกครั้งและไม่ลืมขั้นตอน
          </p>
          <p>งานที่มักเขียนเป็นสคริปต์</p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>สำรองข้อมูลและเก็บ log เก่า</li>
            <li>ตั้งค่าเครื่องใหม่ให้เหมือนกันทุกเครื่อง</li>
            <li>งานซ้ำ ๆ ที่ตั้งเวลาให้ cron รันแทน</li>
          </ul>
        </>
      ),
    },
    {
      id: "first-script",
      title: "เขียนสคริปต์แรก",
      body: (
        <>
          <CodeBlock
            label="hello.sh"
            code={`#!/bin/bash
# ทักทายและบอกวันที่
echo "Hello $USER"
echo "วันนี้คือ $(date +%F)"`}
          />
          <StepList
            steps={[
              { title: "สร้างไฟล์", detail: "`nano hello.sh` แล้วใส่โค้ดด้านบน" },
              { title: "ให้สิทธิ์รัน", detail: "`chmod u+x hello.sh` หรือ `chmod 744 hello.sh`" },
              { title: "รัน", detail: "`./hello.sh`" },
            ]}
          />
          <DataTable
            caption="ส่วนต้นของสคริปต์"
            head={["ส่วน", "หน้าที่"]}
            rows={[
              ["`#!/bin/bash`", "เรียกว่า shebang ต้องอยู่บรรทัดแรก บอกว่าให้ใช้โปรแกรมไหนอ่านไฟล์นี้"],
              ["`# ข้อความ`", "Comment ให้คนอ่าน Bash ข้ามไป ควรบอกว่าสคริปต์ทำอะไรและใช้อย่างไร"],
            ]}
          />
          <Note title="ทำไมต้องมี ./">
            Bash หาคำสั่งเฉพาะใน <code>$PATH</code> ซึ่งไม่รวมโฟลเดอร์ปัจจุบัน{" "}
            <code>./</code> คือการบอกตรง ๆ ว่าไฟล์อยู่ที่นี่ ส่วนใน cron ให้ใช้ path เต็ม
          </Note>
        </>
      ),
    },
    {
      id: "input",
      title: "รับค่าเข้ามา",
      body: (
        <>
          <DataTable
            caption="ตัวแปรพิเศษในสคริปต์"
            head={["ตัวแปร", "คือ"]}
            rows={[
              ["`$1`, `$2`", "argument ตัวที่ 1 และ 2"],
              ["`$#`", "จำนวน argument"],
              ["`$@`", "argument ทั้งหมด"],
              ["`$0`", "ชื่อสคริปต์"],
              ["`$?`", "ผลของคำสั่งล่าสุด 0 คือสำเร็จ"],
            ]}
          />
          <CodeBlock
            label="sum.sh รับค่าจาก argument"
            code={`#!/bin/bash
sum=$(($1 + $2))
echo "$1 + $2 = $sum"

# ./sum.sh 3 8  ได้  3 + 8 = 11`}
          />
          <CodeBlock
            label="ask.sh ถามผู้ใช้"
            code={`#!/bin/bash
read -p "ชื่ออะไร: " name
echo "ยินดีที่ได้รู้จัก $name"`}
          />
          <p>
            การคำนวณต้องอยู่ใน <code>$(( ))</code> เพราะ Bash มองทุกอย่างเป็นข้อความ
            ถ้าเขียน <code>sum=$1+$2</code> จะได้คำว่า 3+8 และเป็นจำนวนเต็มเท่านั้น
          </p>
        </>
      ),
    },
    {
      id: "conditions",
      title: "เงื่อนไข if",
      body: (
        <>
          <CodeBlock
            label="compare.sh"
            code={`#!/bin/bash
if [ "$1" -gt "$2" ]; then
  echo "ตัวแรกมากกว่า"
elif [ "$1" -lt "$2" ]; then
  echo "ตัวที่สองมากกว่า"
else
  echo "เท่ากัน"
fi`}
          />
          <p>
            ต้องมีช่องว่างหลัง <code>[</code> และก่อน <code>]</code> เสมอ และจบด้วย{" "}
            <code>fi</code> ซึ่งก็คือ if กลับหลัง
          </p>
          <DataTable
            caption="ตัวเปรียบเทียบ"
            head={["เปรียบเทียบ", "ตัวเลข", "ข้อความ"]}
            rows={[
              ["เท่ากับ", "`-eq`", "`=`"],
              ["ไม่เท่ากับ", "`-ne`", "`!=`"],
              ["มากกว่า", "`-gt`", "`>` ใน `[[ ]]`"],
              ["มากกว่าหรือเท่ากับ", "`-ge`", "ไม่มี"],
              ["น้อยกว่า", "`-lt`", "`<` ใน `[[ ]]`"],
              ["น้อยกว่าหรือเท่ากับ", "`-le`", "ไม่มี"],
            ]}
          />
          <DataTable
            caption="การทดสอบอื่นที่ใช้บ่อย"
            head={["เงื่อนไข", "จริงเมื่อ"]}
            rows={[
              ["`[ -f a.txt ]`", "มีไฟล์นี้"],
              ["`[ -d docs ]`", "มีโฟลเดอร์นี้"],
              ["`[ -z \"$name\" ]`", "ข้อความว่างเปล่า"],
              ["`[ -n \"$name\" ]`", "ข้อความไม่ว่าง"],
            ]}
          />
          <Note title="อย่าใช้ > เทียบตัวเลข">
            ใน <code>[[ ]]</code> เครื่องหมาย &gt; เทียบตามลำดับตัวอักษร 10 จึงน้อยกว่า 9
            และใน <code>[ ]</code> จะกลายเป็นการเขียนลงไฟล์ ใช้ <code>-gt</code> หรือ{" "}
            <code>(( 10 &gt; 9 ))</code> แทน และครอบตัวแปรด้วยเครื่องหมายคำพูดไว้เสมอ
            สไลด์บอกว่าไม่จำเป็น แต่ถ้าตัวแปรว่างหรือมีช่องว่าง สคริปต์จะพัง
          </Note>
        </>
      ),
    },
    {
      id: "loops",
      title: "วนซ้ำ",
      body: (
        <>
          <DataTable
            caption="เลือก loop"
            head={["Loop", "วนจนกว่า", "เหมาะกับ"]}
            rows={[
              ["`for`", "หมดรายการ", "ไฟล์หลายไฟล์ รายชื่อ"],
              ["`while`", "เงื่อนไขเป็นเท็จ", "ทำต่อไปตราบใดที่ยังไม่ครบ"],
              ["`until`", "เงื่อนไขเป็นจริง", "รอให้บางอย่างพร้อม"],
            ]}
          />
          <CodeBlock
            label="ตัวอย่างการวนซ้ำ"
            code={`for file in *.log; do
  echo "กำลังบีบอัด $file"
  gzip "$file"
done

count=1
while [ $count -le 3 ]; do
  echo "รอบที่ $count"
  count=$((count + 1))
done

until curl -s http://localhost > /dev/null; do
  echo "เว็บยังไม่พร้อม รอ 5 วินาที"
  sleep 5
done`}
          />
          <p>
            <code>break</code> ออกจาก loop ทันที ส่วน <code>continue</code>{" "}
            ข้ามรอบนี้ไปเริ่มรอบถัดไป
          </p>
          <CodeBlock
            label="ตัวอย่าง break และ continue"
            code={`for n in 1 2 3 4 5; do
  if [ $n -eq 2 ]; then continue; fi   # ข้าม 2
  if [ $n -eq 4 ]; then break; fi      # หยุดที่ 4
  echo $n
done
# ได้ 1 และ 3`}
          />
        </>
      ),
    },
    {
      id: "exit-codes",
      title: "Exit code",
      body: (
        <>
          <p>
            ทุกคำสั่งจบด้วยตัวเลข <strong>0 คือสำเร็จ</strong> ตัวอื่นคือมีปัญหา
            และแต่ละโปรแกรมให้ความหมายเลขต่างกัน สคริปต์ของเราก็ควรส่งค่านี้ด้วย{" "}
            <code>exit</code> เพื่อให้ cron หรือโปรแกรมอื่นรู้ผล
          </p>
          <CodeBlock
            label="ลบต้นฉบับเมื่อคัดลอกสำเร็จเท่านั้น"
            code={`#!/bin/bash
if cp file1 /tmp; then
  rm file1
else
  echo "คัดลอกไม่สำเร็จ จึงไม่ลบ" >&2
  exit 1
fi`}
          />
          <p>
            บทเรียนเขียนแบบ <code>cp</code> แล้วตรวจ <code>[ $? -eq 0 ]</code>{" "}
            ในบรรทัดถัดไป ได้ผลเท่ากัน แต่ต้องระวังไม่ให้มีคำสั่งอื่นคั่น เพราะ{" "}
            <code>$?</code> เก็บผลของคำสั่งล่าสุดเท่านั้น
          </p>
        </>
      ),
    },
    {
      id: "full-example",
      title: "รวมทุกอย่าง: สคริปต์สำรองข้อมูล",
      body: (
        <>
          <CodeBlock
            label="backup.sh"
            code={`#!/bin/bash
# สำรองโฟลเดอร์เป็นไฟล์ .tar.gz
# วิธีใช้: ./backup.sh โฟลเดอร์

if [ $# -ne 1 ]; then
  echo "วิธีใช้: $0 โฟลเดอร์" >&2
  exit 1
fi

source_dir=$1
if [ ! -d "$source_dir" ]; then
  echo "ไม่พบโฟลเดอร์ $source_dir" >&2
  exit 1
fi

archive="backup-$(date +%F).tar.gz"
if tar -czf "$archive" "$source_dir"; then
  echo "สำรองเสร็จแล้ว: $archive"
else
  echo "สำรองไม่สำเร็จ" >&2
  exit 1
fi`}
          />
          <FlowFigure
            nodes={[
              { name: "ตรวจ argument", detail: "ใส่มาครบไหม" },
              { name: "ตรวจโฟลเดอร์", detail: "มีจริงไหม" },
              { name: "สร้างไฟล์สำรอง", detail: "ตั้งชื่อตามวันที่" },
              { name: "รายงานผล", detail: "พร้อม exit code" },
            ]}
            caption="ตรวจให้ครบก่อนลงมือ เป็นรูปแบบที่ใช้ได้กับสคริปต์ส่วนใหญ่"
          />
          <p>
            <code>&gt;&amp;2</code> ส่งข้อความไปที่ stderr
            เพื่อแยกข้อความผิดพลาดออกจากผลลัพธ์ปกติ
          </p>
        </>
      ),
    },
    {
      id: "user-data",
      title: "สคริปต์ตอนเปิด EC2",
      body: (
        <>
          <p>
            ใส่สคริปต์ในช่อง <strong>user data</strong> ตอนสร้าง EC2 ได้
            เครื่องจะติดตั้งทุกอย่างเองในการบูตครั้งแรก
          </p>
          <CodeBlock
            label="User data ที่เปิด web server"
            code={`#!/bin/bash
yum update -y
yum install -y httpd
systemctl enable --now httpd
echo "<h1>Hello from $(hostname)</h1>" > /var/www/html/index.html`}
          />
          <p>
            สคริปต์นี้รันด้วยสิทธิ์ root จึงไม่ต้องใส่ sudo และต้องมี <code>-y</code>{" "}
            เพราะไม่มีใครอยู่ตอบคำถาม ถ้าผลไม่เป็นอย่างที่คิด ดู log ที่{" "}
            <code>/var/log/cloud-init-output.log</code>
          </p>
          <Note title="ก่อนใช้สคริปต์จริง">
            อ่านให้ครบว่าทำอะไรบ้าง โดยเฉพาะที่ได้จากอินเทอร์เน็ต ทดลองกับข้อมูลที่ไม่สำคัญก่อน
            และอย่าเขียนรหัสผ่านหรือ access key ไว้ในไฟล์
          </Note>
        </>
      ),
    },
  ],
  takeaways: [
    "สคริปต์เริ่มด้วย `#!/bin/bash` ต้องมีสิทธิ์รัน และเรียกด้วย `./`",
    "รับค่าจาก `$1` หรือถามด้วย `read`",
    "เทียบตัวเลขใช้ `-eq` `-gt` `-lt` เทียบข้อความใช้ `=` และ `!=`",
    "`for` วนตามรายการ `while` วนขณะที่เป็นจริง `until` วนจนกว่าจะจริง",
    "Exit code 0 คือสำเร็จ ค่าอื่นคือมีปัญหา",
  ],
  selfCheck: [
    {
      question: "รัน `./backup.sh` แล้วขึ้น Permission denied ต้องทำอะไร",
      answer: "ให้สิทธิ์รันด้วย `chmod u+x backup.sh`",
    },
    {
      question: "`count=5` แล้ว `count=$count+1` ได้ค่าอะไร",
      answer: "ได้ข้อความ 5+1 ถ้าอยากได้ 6 ต้องเขียน `count=$((count + 1))`",
    },
    {
      question: "สคริปต์รันเองได้ปกติ แต่ใน cron ไม่ทำงาน น่าจะเพราะอะไร",
      answer: "cron มี `$PATH` สั้นกว่าและไม่ได้เริ่มในโฟลเดอร์ที่เราคิด ให้ใช้ path เต็มทั้งสคริปต์และไฟล์ข้างใน แล้วเก็บ error ลงไฟล์เพื่อดูสาเหตุ",
    },
  ],
};
