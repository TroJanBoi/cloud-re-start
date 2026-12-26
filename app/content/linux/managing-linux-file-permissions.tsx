import { LineAnatomy } from "@/components/diagrams/line-anatomy";
import { PermissionCalculator } from "@/components/diagrams/permission-calculator";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const managingLinuxFilePermissions: Lesson = {
  slug: "managing-linux-file-permissions",
  title: "Managing Linux File Permissions",
  summary: "อ่านสิทธิ์ของไฟล์ให้ออก แล้วเปลี่ยนด้วย chmod และ chown ให้คนที่ควรเข้าเท่านั้นเข้าได้",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076559",
  sections: [
    {
      id: "read-permissions",
      title: "อ่านผลของ ls -l",
      body: (
        <>
          <LineAnatomy
            parts={[
              { text: "-", label: "ชนิด", detail: "`-` ไฟล์ `d` โฟลเดอร์ `l` ลิงก์" },
              { text: "rwx", label: "User", detail: "เจ้าของอ่าน แก้ และรันได้" },
              { text: "r-x", label: "Group", detail: "คนในกลุ่มอ่านและรันได้" },
              { text: "r--", label: "Other", detail: "คนอื่นอ่านได้อย่างเดียว" },
              { text: " 1 " },
              { text: "mali", label: "เจ้าของ" },
              { text: " " },
              { text: "devs", label: "กลุ่มเจ้าของ" },
              { text: " " },
              { text: "111", label: "ขนาดเป็น byte" },
              { text: " " },
              { text: "Jul 12 02:51", label: "เวลาแก้ไขล่าสุด" },
              { text: " " },
              { text: "deploy.sh", label: "ชื่อไฟล์" },
            ]}
            caption="หนึ่งบรรทัดจาก ls -l เครื่องหมาย - ในช่องสิทธิ์แปลว่าไม่มีสิทธิ์นั้น"
          />
          <p>
            Linux เลือกใช้สิทธิ์แค่ช่องเดียว โดยดูตามลำดับ ถ้าเราเป็นเจ้าของใช้ช่อง user
            ถ้าไม่ใช่แต่อยู่ในกลุ่มใช้ช่อง group นอกนั้นใช้ช่อง other
          </p>
        </>
      ),
    },
    {
      id: "rwx",
      title: "r, w, x กับไฟล์และโฟลเดอร์",
      body: (
        <>
          <DataTable
            caption="ความหมายของสิทธิ์"
            head={["สิทธิ์", "กับไฟล์", "กับโฟลเดอร์"]}
            rows={[
              ["Read (r)", "เปิดอ่าน", "ดูรายชื่อไฟล์ข้างใน"],
              ["Write (w)", "แก้เนื้อหา", "เพิ่ม ลบ และเปลี่ยนชื่อไฟล์ข้างใน"],
              ["Execute (x)", "รันเป็นโปรแกรม", "เข้าไปในโฟลเดอร์ด้วย `cd`"],
            ]}
          />
          <Note title="ลบไฟล์ได้หรือไม่ ดูที่โฟลเดอร์">
            การลบคือการแก้รายชื่อในโฟลเดอร์ จึงใช้สิทธิ์ write ของโฟลเดอร์
            ไม่ใช่ของไฟล์ มีสิทธิ์แก้ไฟล์แต่ลบไม่ได้จึงเป็นเรื่องปกติ
          </Note>
        </>
      ),
    },
    {
      id: "absolute-mode",
      title: "chmod แบบตัวเลข",
      body: (
        <>
          <p>
            แบบตัวเลขเรียกว่า absolute mode ให้ Read เป็น 4, Write เป็น 2, Execute เป็น 1
            แล้วบวกกันทีละช่อง ลองกดดู
          </p>
          <PermissionCalculator />
          <p>
            ตัวเลขสามหลักเรียงเป็น user, group, other เสมอ และกำหนดใหม่ทั้งหมด
            ไม่สนใจว่าเดิมเป็นอะไร
          </p>
        </>
      ),
    },
    {
      id: "symbolic-mode",
      title: "chmod แบบตัวอักษร",
      body: (
        <>
          <p>
            แบบตัวอักษรเรียกว่า symbolic mode เหมาะกับการแก้แค่บางส่วน อ่านว่า ใคร ทำอะไร
            สิทธิ์ไหน
          </p>
          <DefinitionGrid
            items={[
              { term: "ใคร", description: "`u` เจ้าของ `g` กลุ่ม `o` คนอื่น `a` ทุกคน" },
              { term: "ทำอะไร", description: "`+` เพิ่ม `-` เอาออก `=` ตั้งให้มีเท่านี้พอดี" },
              { term: "สิทธิ์ไหน", description: "`r` `w` `x`" },
            ]}
          />
          <DataTable
            caption="ตัวอย่าง symbolic mode"
            head={["คำสั่ง", "ผล"]}
            rows={[
              ["`chmod u+x run.sh`", "ให้เจ้าของรันได้"],
              ["`chmod g-w notes.txt`", "กลุ่มแก้ไม่ได้อีก"],
              ["`chmod g=x tool`", "กลุ่มเหลือแค่ execute อย่างอื่นถูกเอาออก"],
              ["`chmod o= secret.txt`", "คนอื่นไม่มีสิทธิ์เลย"],
            ]}
          />
        </>
      ),
    },
    {
      id: "chown",
      title: "chown เปลี่ยนเจ้าของ",
      body: (
        <>
          <CodeBlock
            label="ตัวอย่าง chown"
            code={`sudo chown mali report.txt          # เปลี่ยนเจ้าของ
sudo chown :devs report.txt         # เปลี่ยนกลุ่ม
sudo chown mali:devs report.txt     # เปลี่ยนทั้งคู่
sudo chown -R mali:devs /srv/app    # ทั้งโฟลเดอร์`}
          />
          <DataTable
            caption="ใครเปลี่ยนอะไรได้"
            head={["คำสั่ง", "เจ้าของไฟล์", "root"]}
            rows={[
              ["`chmod`", "ได้", "ได้"],
              ["`chown` เปลี่ยนเจ้าของ", "ไม่ได้", "ได้"],
              ["`chown` เปลี่ยนกลุ่ม", "ได้ ถ้าตัวเองอยู่ในกลุ่มใหม่", "ได้"],
            ]}
          />
          <p>
            สไลด์หน้าหนึ่งเขียนว่ามีแค่ root ที่ใช้ chmod ได้ แต่อีกหน้าบอกว่าเจ้าของก็ใช้ได้
            ซึ่งอันหลังถูกต้อง
          </p>
        </>
      ),
    },
    {
      id: "defaults",
      title: "สิทธิ์ตอนสร้างไฟล์ใหม่",
      body: (
        <>
          <p>
            ไฟล์ใหม่เริ่มจาก 666 และโฟลเดอร์เริ่มจาก 777 แล้วหักสิทธิ์ตามค่า{" "}
            <code>umask</code> ของผู้ใช้
          </p>
          <DataTable
            caption="ผลของ umask"
            head={["umask", "ไฟล์ใหม่", "โฟลเดอร์ใหม่"]}
            rows={[
              ["022", "644", "755"],
              ["002", "664", "775"],
              ["077", "600", "700"],
            ]}
          />
          <p>
            ค่าเริ่มต้นต่างกันตาม distro และผู้ใช้ พิมพ์ <code>umask</code> เพื่อดูของเครื่องเรา
            สังเกตว่าไฟล์ใหม่ไม่มี execute เสมอ สคริปต์ที่เพิ่งเขียนจึงต้อง{" "}
            <code>chmod u+x</code> ก่อนรัน
          </p>
        </>
      ),
    },
    {
      id: "best-practices",
      title: "ให้สิทธิ์อย่างไรให้ปลอดภัย",
      body: (
        <>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>ให้เท่าที่จำเป็นก่อน แล้วค่อยเพิ่มเมื่อมีเหตุผล (least privilege)</li>
            <li>อย่าใช้ <code>chmod 777</code> เพราะใครก็แก้หรือฝังโค้ดในไฟล์นั้นได้</li>
            <li>ตั้งชื่อไฟล์ด้วยตัวอักษร ตัวเลข จุด และขีด เพื่อไม่ชนกับอักขระพิเศษของ shell</li>
          </ul>
          <Note title="เจอ Permission denied ให้ไล่ดูก่อน">
            ใช้ <code>whoami</code> ดูว่าเป็นใคร <code>ls -l</code> ดูสิทธิ์ของไฟล์ และ{" "}
            <code>ls -ld โฟลเดอร์</code> ดูโฟลเดอร์ที่ครอบอยู่
            ส่วนใหญ่แก้ได้ด้วยการเปลี่ยนเจ้าของหรือเพิ่มเข้ากลุ่ม โดยไม่ต้องเปิดเป็น 777
          </Note>
        </>
      ),
    },
  ],
  takeaways: [
    "สิทธิ์มีสามชุด คือ user, group และ other ชุดละ r, w, x",
    "แบบตัวเลข r เป็น 4, w เป็น 2, x เป็น 1 แล้วบวกกัน",
    "แบบตัวอักษรใช้แก้บางส่วน เช่น `chmod u+x`",
    "`ls -l` ดูสิทธิ์ `chmod` เปลี่ยนสิทธิ์ `chown` เปลี่ยนเจ้าของ",
    "เลี่ยง 777 และให้สิทธิ์น้อยที่สุดที่ทำงานได้",
  ],
  selfCheck: [
    {
      question: "`chmod 640 report.txt` ใครทำอะไรได้บ้าง",
      answer: "เจ้าของอ่านและแก้ได้ กลุ่มอ่านได้ คนอื่นไม่มีสิทธิ์เลย",
    },
    {
      question: "มีสิทธิ์ r กับโฟลเดอร์แต่ไม่มี x จะเกิดอะไรขึ้น",
      answer: "เห็นรายชื่อไฟล์ได้ แต่เข้าไปในโฟลเดอร์หรือเปิดไฟล์ข้างในไม่ได้",
    },
    {
      question: "ssh ขึ้นเตือนว่าไฟล์กุญแจ unprotected ต้องทำอย่างไร",
      answer: "คนอื่นอ่านไฟล์กุญแจได้ ให้ใช้ `chmod 400 key.pem` เพื่อให้เหลือแค่เราที่อ่านได้",
    },
  ],
};
