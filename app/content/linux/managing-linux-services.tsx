import { FlowFigure } from "@/components/diagrams/flow-figure";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const managingLinuxServices: Lesson = {
  slug: "managing-linux-services",
  title: "Managing Linux Services",
  summary: "เปิดปิดบริการด้วย systemctl และตรวจว่าเครื่องยังมี CPU, RAM และดิสก์พอหรือไม่",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076568",
  sections: [
    {
      id: "service",
      title: "Service คืออะไร",
      body: (
        <>
          <p>
            <strong>Service</strong> คือโปรแกรมที่รันเบื้องหลังเพื่อให้บริการบางอย่าง เช่น{" "}
            <code>httpd</code> ส่งหน้าเว็บ และ <code>sshd</code> รับการเชื่อมต่อ SSH
            ตัวโปรแกรมก็คือ daemon ที่เจอในบทแรก
          </p>
          <p>
            <code>systemctl</code> เป็นคำสั่งหลักในการสั่ง service ส่วนคำสั่ง{" "}
            <code>service</code> แบบเก่ายังใช้ได้แต่ทำได้น้อยกว่า
          </p>
        </>
      ),
    },
    {
      id: "systemctl",
      title: "คำสั่ง systemctl",
      body: (
        <>
          <DataTable
            caption="คำสั่งย่อยของ systemctl"
            head={["คำสั่ง", "ผล"]}
            rows={[
              ["`systemctl status httpd`", "ดูว่ารันอยู่หรือไม่ พร้อม log ล่าสุด"],
              ["`sudo systemctl start httpd`", "เปิดตอนนี้"],
              ["`sudo systemctl stop httpd`", "ปิดตอนนี้"],
              ["`sudo systemctl restart httpd`", "ปิดแล้วเปิดใหม่"],
              ["`sudo systemctl reload httpd`", "อ่านการตั้งค่าใหม่โดยไม่ปิด ถ้า service รองรับ"],
              ["`sudo systemctl enable httpd`", "ให้เปิดเองทุกครั้งที่บูต"],
              ["`sudo systemctl disable httpd`", "ไม่ต้องเปิดเองตอนบูต"],
              ["`systemctl list-units --type=service`", "แสดง service ทั้งหมดที่โหลดอยู่"],
            ]}
          />
          <DataTable
            caption="start กับ enable ต่างกัน"
            head={["สั่งแค่", "ตอนนี้", "หลังรีบูต"]}
            rows={[
              ["`start`", "รัน", "ไม่รัน"],
              ["`enable`", "ไม่รัน", "รัน"],
              ["`enable --now`", "รัน", "รัน"],
            ]}
          />
          <Note title="เว็บหายหลังรีบูต">
            อาการคลาสสิกของการสั่ง <code>start</code> แต่ลืม <code>enable</code>{" "}
            ทุกอย่างดูปกติจนกว่าเครื่องจะรีบูตครั้งแรก
          </Note>
        </>
      ),
    },
    {
      id: "web-server",
      title: "ตัวอย่าง: เปิด web server",
      body: (
        <>
          <FlowFigure
            nodes={[
              { name: "ติดตั้ง", detail: "ได้โปรแกรมมา แต่ยังไม่รัน" },
              { name: "start", detail: "เริ่มรัน" },
              { name: "enable", detail: "รันเองหลังบูต" },
              { name: "ตรวจ", detail: "ดู status และลองเรียก" },
            ]}
            caption="ลำดับที่ใช้ได้กับ service เกือบทุกตัว"
          />
          <CodeBlock
            label="เปิด Apache บน Amazon Linux"
            code={`sudo yum install -y httpd
sudo systemctl enable --now httpd
systemctl status httpd
curl http://localhost`}
          />
          <p>
            ถ้า <code>curl</code> ในเครื่องได้ผล แต่เปิดจากข้างนอกไม่ได้ แปลว่า service ปกติดี
            ให้ไปดู security group ว่าเปิด port 80 หรือยัง
          </p>
        </>
      ),
    },
    {
      id: "troubleshoot",
      title: "เมื่อ service ไม่ทำงาน",
      body: (
        <>
          <StepList
            steps={[
              { title: "ดูสถานะ", detail: "`systemctl status httpd` บอกได้ว่า active, inactive หรือ failed" },
              { title: "อ่าน log", detail: "`sudo journalctl -u httpd -n 50` ดู 50 บรรทัดล่าสุดของ service นี้" },
              { title: "ตรวจไฟล์ตั้งค่า", detail: "หลาย service มีคำสั่งตรวจให้ เช่น `apachectl configtest`" },
              { title: "restart แล้วดูอีกครั้ง", detail: "จำเป็นทุกครั้งที่แก้การตั้งค่า" },
            ]}
          />
          <p>
            Restart เฉพาะ service ที่มีปัญหา ดีกว่ารีบูตทั้งเครื่อง
            เพราะ service อื่นที่ยังปกติจะได้ไม่หยุดไปด้วย
          </p>
        </>
      ),
    },
    {
      id: "monitoring",
      title: "ตรวจสุขภาพเครื่อง",
      body: (
        <>
          <DataTable
            caption="คำสั่งดูทรัพยากรของเครื่อง"
            head={["อยากรู้", "คำสั่ง"]}
            rows={[
              ["CPU มีกี่ตัว รุ่นอะไร", "`lscpu`"],
              ["ฮาร์ดแวร์ทั้งหมด", "`sudo lshw`"],
              ["RAM เหลือเท่าไร", "`free -h`"],
              ["หน่วยความจำและ CPU ตามเวลา", "`vmstat 5`"],
              ["ดิสก์แต่ละลูกเหลือเท่าไร", "`df -h`"],
              ["โฟลเดอร์ไหนกินที่", "`du -sh /var/*`"],
              ["การแบ่ง partition", "`sudo fdisk -l`"],
              ["โปรแกรมไหนใช้ CPU มาก", "`top`"],
              ["เครื่องเปิดมานานแค่ไหน งานแน่นหรือไม่", "`uptime`"],
            ]}
          />
          <p>
            <code>df</code> กับ <code>du</code> มักใช้คู่กัน <code>df</code>{" "}
            บอกว่าดิสก์เต็ม แล้ว <code>du</code> บอกว่าเต็มเพราะใคร
          </p>
          <Note title="อ่าน load average ให้เป็น">
            <code>uptime</code> แสดงตัวเลขสามตัว คือจำนวนงานเฉลี่ยที่ใช้หรือรอ CPU และดิสก์ในช่วง 1, 5
            และ 15 นาที เทียบกับจำนวน CPU เครื่อง 2 CPU ที่ load 2 คือเต็มพอดี
            ถ้าขึ้นไป 6 แปลว่ามีงานรอคิว
          </Note>
        </>
      ),
    },
    {
      id: "cloudwatch",
      title: "ดูจากภายนอกด้วย CloudWatch",
      body: (
        <>
          <p>
            คำสั่งข้างบนต้องล็อกอินเข้าไปดูทีละเครื่อง <strong>Amazon CloudWatch</strong>{" "}
            เก็บตัวเลขจาก EC2 และบริการอื่นไว้ที่เดียว ดูย้อนหลังได้ และตั้งเตือนได้
          </p>
          <FlowFigure
            nodes={[
              { name: "EC2", detail: "ส่งค่า CPU" },
              { name: "CloudWatch", detail: "เก็บและเทียบกับเกณฑ์" },
              { name: "Alarm", detail: "เช่น CPU เกิน 80%" },
              { name: "Amazon SNS", detail: "ส่งอีเมลหรือ SMS" },
            ]}
            caption="ตัวอย่างการแจ้งเตือนเมื่อเครื่องทำงานหนัก"
          />
          <p>
            ค่าที่ EC2 ส่งให้เองไม่มี RAM และพื้นที่ดิสก์ที่ใช้ไป
            เพราะ AWS มองจากนอกเครื่อง ถ้าอยากได้ต้องติดตั้ง CloudWatch agent ในเครื่อง
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "`systemctl` ใช้สั่ง service ทั้งหมด",
    "`start` มีผลตอนนี้ `enable` มีผลหลังบูต ใช้ทั้งคู่ด้วย `enable --now`",
    "แก้ไฟล์ตั้งค่าแล้วต้อง restart หรือ reload",
    "`df` ดูว่าดิสก์เหลือเท่าไร `du` ดูว่าใครใช้",
    "CloudWatch เฝ้าดูและแจ้งเตือนแทนเราได้",
  ],
  selfCheck: [
    {
      question: "เว็บใช้ได้มาหลายเดือน พอรีบูตเครื่องแล้วเปิดไม่ได้ ควรตรวจอะไร",
      answer: "`systemctl is-enabled httpd` ถ้าได้ disabled แปลว่าลืม enable ให้สั่ง `sudo systemctl enable --now httpd`",
    },
    {
      question: "ได้รับแจ้งว่าดิสก์เต็ม จะเริ่มหาอย่างไร",
      answer: "`df -h` หาว่าลูกไหนเต็ม แล้ว `sudo du -sh /var/*` ไล่ลงไปทีละชั้น ที่พบบ่อยคือ `/var/log`",
    },
    {
      question: "ทำไมไม่เห็นกราฟ RAM ของ EC2 ใน CloudWatch",
      answer: "RAM ไม่อยู่ในค่ามาตรฐานที่ EC2 ส่งให้ ต้องติดตั้ง CloudWatch agent",
    },
  ],
};
