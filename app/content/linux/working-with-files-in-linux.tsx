import { FlowFigure } from "@/components/diagrams/flow-figure";
import { LinkExplorer } from "@/components/diagrams/link-explorer";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const workingWithFilesInLinux: Lesson = {
  slug: "working-with-files-in-linux",
  title: "Working with Files in Linux",
  summary: "ค้นหาไฟล์และข้อความ ตรวจว่าไฟล์ไม่เสีย สร้างลิงก์ และรวมไฟล์เพื่อย้ายหรือสำรอง",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076556",
  sections: [
    {
      id: "find",
      title: "find หาไฟล์",
      body: (
        <>
          <p>
            <code>find</code> ไล่หาในโฟลเดอร์ที่บอกและโฟลเดอร์ย่อยทั้งหมด
            อ่านคำสั่งเป็นประโยคว่า หาที่ไหน เงื่อนไขอะไร แล้วทำอะไรต่อ
          </p>
          <DataTable
            caption="เงื่อนไขและการกระทำของ find"
            head={["Option", "ความหมาย"]}
            rows={[
              ["`-name \"*.jpg\"`", "ชื่อตรงกับรูปแบบ"],
              ["`-iname`", "เหมือน -name แต่ไม่สนตัวพิมพ์เล็กใหญ่"],
              ["`-user mali`", "เจ้าของคือ mali"],
              ["`-type f` หรือ `-type d`", "เฉพาะไฟล์ หรือเฉพาะโฟลเดอร์"],
              ["`-size +100M`", "ใหญ่กว่า 100 MB"],
              ["`-mtime -7`", "แก้ไขภายใน 7 วันที่ผ่านมา"],
              ["`-maxdepth 1`", "ไม่ลงไปลึกกว่าหนึ่งชั้น"],
              ["`-delete`", "ลบไฟล์ที่เจอ"],
              ["`-exec คำสั่ง {} \\;`", "รันคำสั่งกับแต่ละไฟล์ที่เจอ"],
            ]}
          />
          <CodeBlock
            label="ตัวอย่างการใช้ find"
            code={`find . -iname "filea.txt"
find /home/mali -name "*.jpg"
find /etc -name "*.conf" -mtime -7
find /var/log -type f -size +100M -exec ls -lh {} \\;`}
          />
          <Note title="ใส่เครื่องหมายคำพูดเสมอ">
            ถ้าเขียน <code>-name *.jpg</code> โดยไม่มีเครื่องหมายคำพูด shell
            จะแทน * ด้วยชื่อไฟล์ในโฟลเดอร์ปัจจุบันก่อนที่ find จะได้เห็น
            ผลจึงผิดหรือขึ้น error และก่อนใช้ <code>-delete</code>{" "}
            ให้รันแบบไม่มีมันดูผลก่อนทุกครั้ง
          </Note>
        </>
      ),
    },
    {
      id: "grep",
      title: "grep หาข้อความในไฟล์",
      body: (
        <>
          <DataTable
            caption="ตัวเลือกของ grep"
            head={["Option", "ผล"]}
            rows={[
              ["`-i`", "ไม่สนตัวพิมพ์เล็กใหญ่"],
              ["`-r`", "หาทุกไฟล์ในโฟลเดอร์"],
              ["`-n`", "แสดงเลขบรรทัด"],
              ["`-l`", "แสดงแค่ชื่อไฟล์"],
              ["`-c`", "นับจำนวนบรรทัดที่ตรง"],
              ["`-v`", "เอาบรรทัดที่ไม่ตรง"],
            ]}
          />
          <CodeBlock
            label="ตัวอย่างการใช้ grep"
            code={`sudo grep -i fail /var/log/secure
grep -rn "listen 80" /etc/nginx`}
          />
          <DataTable
            caption="เทียบ find กับ grep"
            head={["", "find", "grep"]}
            rows={[
              ["หาอะไร", "ตัวไฟล์", "ข้อความข้างในไฟล์"],
              ["เช่น", "ไฟล์ config.yml อยู่ไหน", "ไฟล์ไหนมีคำว่า password"],
              ["ได้ผลเป็น", "ชื่อไฟล์", "บรรทัดที่ตรง"],
            ]}
          />
        </>
      ),
    },
    {
      id: "compare",
      title: "เทียบไฟล์และตรวจว่าไฟล์ไม่เสีย",
      body: (
        <>
          <p>
            <code>diff</code> เทียบสองไฟล์ทีละบรรทัด เครื่องหมาย &lt;
            คือบรรทัดจากไฟล์แรก และ &gt; คือจากไฟล์ที่สอง ถ้าไม่มีอะไรขึ้นแปลว่าเหมือนกัน
          </p>
          <p>
            <code>cksum</code> คำนวณตัวเลขจากเนื้อหาไฟล์ เนื้อหาเปลี่ยนแม้นิดเดียวเลขก็เปลี่ยน
            ใช้ตรวจว่าส่งไฟล์ไปแล้วไม่เสียกลางทาง
          </p>
          <FlowFigure
            nodes={[
              { name: "ต้นทาง", detail: "`cksum data.zip` แล้วจดเลขไว้" },
              { name: "ส่งไฟล์", detail: "ผ่านเครือข่ายหรือ USB" },
              { name: "ปลายทาง", detail: "`cksum data.zip` แล้วเทียบเลข" },
            ]}
            caption="เลขตรงกันแปลว่าไฟล์ไม่เสียระหว่างทาง"
          />
          <Note title="ถ้ากลัวคนแอบแก้ ให้ใช้ sha256sum">
            cksum ออกแบบมาจับความเสียหายโดยบังเอิญ คนที่ตั้งใจแก้ไฟล์ทำให้เลขตรงกันได้
            งานด้านความปลอดภัยจึงใช้ <code>sha256sum</code> ที่ปลอมยากกว่ามาก
          </Note>
        </>
      ),
    },
    {
      id: "hash",
      title: "hash จำที่อยู่ของคำสั่ง",
      body: (
        <>
          <p>
            ครั้งแรกที่รันโปรแกรม Bash ต้องหาว่าไฟล์อยู่ไหน แล้วจำที่อยู่ไว้ใช้ครั้งต่อไป{" "}
            <code>hash</code> แสดงตารางนั้นพร้อมจำนวนครั้งที่ใช้
          </p>
          <p>
            ปกติแทบไม่ต้องยุ่ง ยกเว้นย้ายหรือติดตั้งโปรแกรมใหม่แล้ว Bash
            ยังเรียกที่เดิม ให้ล้างด้วย <code>hash -r</code> ส่วนถ้าอยากดูคำสั่งที่เคยพิมพ์ให้ใช้{" "}
            <code>history</code> ซึ่งเป็นคนละเรื่องกัน
          </p>
        </>
      ),
    },
    {
      id: "links",
      title: "Hard link กับ symbolic link",
      body: (
        <>
          <p>
            ชื่อไฟล์เป็นแค่ป้ายที่ชี้ไปหา <strong>inode</strong> ซึ่งเก็บคุณสมบัติและตำแหน่งข้อมูลจริง
            ไฟล์เดียวจึงมีหลายชื่อได้ ลองลบไฟล์ต้นฉบับแล้วดูความต่าง
          </p>
          <LinkExplorer />
          <DataTable
            caption="เทียบ hard link กับ symbolic link"
            head={["", "Hard link", "Symbolic link"]}
            rows={[
              ["ชี้ไปที่", "inode", "ชื่อไฟล์"],
              ["สร้างด้วย", "`ln file link`", "`ln -s file link`"],
              ["ลบไฟล์เดิมแล้ว", "ยังเปิดได้", "ลิงก์เสีย จนกว่าจะมีไฟล์ชื่อเดิมกลับมา"],
              ["ลิงก์ไปโฟลเดอร์", "ไม่ได้", "ได้"],
              ["ข้ามดิสก์หรือ partition", "ไม่ได้", "ได้"],
              ["เห็นใน `ls -l`", "เหมือนไฟล์ปกติ", "มีลูกศรชี้ไปที่ต้นทาง"],
            ]}
          />
          <p>
            งานทั่วไปใช้ symbolic link เป็นหลัก เช่น ให้ <code>current</code>{" "}
            ชี้ไปที่ <code>app-v2</code> พอออกรุ่นใหม่ก็แค่เปลี่ยนลิงก์
          </p>
        </>
      ),
    },
    {
      id: "archive",
      title: "รวมไฟล์และบีบอัด",
      body: (
        <>
          <p>
            <strong>รวม</strong>กับ<strong>บีบอัด</strong>เป็นคนละขั้นตอน <code>tar</code>{" "}
            มัดหลายไฟล์เป็นไฟล์เดียว ส่วน <code>gzip</code> ทำให้เล็กลง
          </p>
          <FlowFigure
            nodes={[
              { name: "หลายไฟล์", detail: "a.txt b.txt c.txt" },
              { name: "data.tar", detail: "`tar` รวมเป็นไฟล์เดียว ขนาดใกล้เดิม" },
              { name: "data.tar.gz", detail: "`gzip` บีบให้เล็กลง" },
            ]}
            caption="ใส่ -z ให้ tar จะทำทั้งสองขั้นในคำสั่งเดียว"
          />
          <DataTable
            caption="ตัวเลือกของ tar"
            head={["Option", "จำว่า"]}
            rows={[
              ["`-c`", "create สร้าง"],
              ["`-x`", "extract แตก"],
              ["`-t`", "ดูรายชื่อข้างในโดยไม่แตก"],
              ["`-z`", "ผ่าน gzip ด้วย"],
              ["`-v`", "verbose บอกชื่อไฟล์ที่กำลังทำ"],
              ["`-f`", "file ตามด้วยชื่อไฟล์ tar เสมอ"],
            ]}
          />
          <CodeBlock
            label="คำสั่งรวมและบีบอัด"
            code={`tar -czvf backup.tar.gz docs/     # รวมและบีบอัด
tar -tzf backup.tar.gz             # ดูข้างใน
tar -xzvf backup.tar.gz            # แตกไฟล์

gzip data.csv                      # ได้ data.csv.gz และไฟล์เดิมหายไป
gzip -d data.csv.gz                # แตกกลับ

zip -r docs.zip docs/              # เหมาะกับส่งให้คนใช้ Windows
unzip docs.zip`}
          />
          <Note title="tar -cvf ยังไม่ได้บีบอัด">
            สไลด์เขียนว่า <code>tar -cvf</code> รวมและบีบอัด แต่ถ้าไม่มี <code>-z</code>{" "}
            จะแค่รวมไฟล์ และ <code>zip -r</code> ต้องระบุชื่อไฟล์ zip ก่อนชื่อโฟลเดอร์
          </Note>
        </>
      ),
    },
  ],
  takeaways: [
    "`find` หาไฟล์ `grep` หาข้อความในไฟล์",
    "`diff` ดูว่าสองไฟล์ต่างกันตรงไหน `cksum` ตรวจว่าไฟล์เสียหรือไม่",
    "Hard link ชี้ที่ inode จึงรอดเมื่อลบชื่อเดิม ส่วน symbolic link ชี้ที่ชื่อ",
    "`tar` รวม `gzip` บีบอัด และ `tar -czf` ทำทั้งคู่",
  ],
  selfCheck: [
    {
      question: "ดิสก์ใกล้เต็ม อยากหาไฟล์ที่ใหญ่กว่า 500 MB ทั้งเครื่อง ใช้คำสั่งอะไร",
      answer: "`sudo find / -type f -size +500M 2> /dev/null` ส่วนท้ายใช้ทิ้งข้อความ error ที่ไม่สนใจ",
    },
    {
      question: "ลบไฟล์ใหญ่ไปแล้วแต่พื้นที่ดิสก์ไม่คืน เกี่ยวกับ hard link ได้อย่างไร",
      answer: "ข้อมูลจะถูกคืนเมื่อไม่มีชื่อไหนชี้ไปแล้ว ถ้ายังมี hard link หรือมีโปรแกรมเปิดไฟล์ค้างอยู่ พื้นที่ก็ยังถูกใช้",
    },
    {
      question: "ได้ไฟล์ site.tar.gz มา อยากรู้ว่าข้างในมีอะไรก่อนแตก ทำอย่างไร",
      answer: "`tar -tzf site.tar.gz`",
    },
  ],
};
