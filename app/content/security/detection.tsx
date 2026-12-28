import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const detection: Lesson = {
  slug: "detection",
  title: "Detection",
  summary: "เมื่อการป้องกันพลาด จะรู้ตัวได้อย่างไร ด้วย antivirus, IDS และ Amazon GuardDuty",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076627",
  sections: [
    {
      id: "why",
      title: "ป้องกันดีแค่ไหนก็ต้องเฝ้าดู",
      body: (
        <>
          <p>
            Detection คือขั้นที่สองของวงจร มีไว้สำหรับวันที่ prevention พลาด เหมือนบ้านที่ล็อกประตูแล้วยังติดสัญญาณกันขโมย
            ยิ่งรู้เร็ว ความเสียหายยิ่งน้อย
          </p>
        </>
      ),
    },
    {
      id: "malware",
      title: "ชนิดของ malware",
      body: (
        <>
          <DataTable
            caption="Malware ที่ควรรู้จัก"
            head={["ชนิด", "ทำอะไร", "ตัวอย่าง"]}
            rows={[
              ["Virus", "เกาะไปกับไฟล์ ทำงานเมื่อมีคนเปิด แล้วแพร่ต่อ", "CIH"],
              ["Worm", "แพร่เองผ่านเครือข่ายโดยไม่ต้องมีคนเปิด", "Stuxnet, MyDoom"],
              ["Bot", "รอรับคำสั่ง มักใช้เป็นกองทัพยิง DDoS", "Mirai"],
              ["Backdoor และ Trojan", "ปลอมเป็นโปรแกรมดี แล้วเปิดประตูหลังไว้", "Zeus, Sub7"],
              ["Rootkit", "ซ่อนตัวลึกในระบบ มักต้องลงเครื่องใหม่", "Hacker Defender"],
              ["Spyware", "แอบเก็บข้อมูลการใช้งาน", "Keylogger"],
              ["Adware", "ยัดโฆษณาและตามดูว่ากดอะไร", "Fireball"],
              ["Ransomware", "ล็อกข้อมูลเรียกค่าไถ่", "WannaCry"],
            ]}
          />
          <p>ทางเข้าหลักมีสามทาง คือเว็บที่ไม่น่าไว้ใจ ไฟล์แนบในอีเมล และอุปกรณ์ที่เสียบเข้าเครื่อง เช่น USB ที่มีคนส่งมาให้</p>
        </>
      ),
    },
    {
      id: "antivirus",
      title: "Antivirus ทำงานอย่างไร",
      body: (
        <>
          <FlowFigure
            nodes={[
              { name: "Signature", detail: "รายการลักษณะของ malware ที่รู้จัก" },
              { name: "สแกน", detail: "เทียบกับ memory และไฟล์" },
              { name: "รายงาน", detail: "เจออะไร ที่ไฟล์ไหน" },
              { name: "จัดการ", detail: "กักหรือลบ" },
            ]}
            caption="Antivirus ทำได้สามอย่าง คือป้องกัน ตรวจจับ และลบ"
          />
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>อัปเดต signature ให้ใหม่เสมอ รายการเก่าไม่รู้จักของใหม่</li>
            <li>สแกนตามรอบ และสแกนของที่เข้ามา เช่น ไฟล์แนบ</li>
            <li>โหลดจากแหล่งที่เชื่อถือได้ เพราะมี antivirus ปลอมที่เป็น malware เอง</li>
          </ul>
          <Note title="อยากลองว่าใช้งานได้จริงไหม">
            ใช้ไฟล์ทดสอบ EICAR ซึ่งไม่มีอันตราย แต่ antivirus ทุกยี่ห้อตกลงกันว่าจะแจ้งเตือนเมื่อเจอ ในสไลด์ก็ใช้ไฟล์นี้
          </Note>
        </>
      ),
    },
    {
      id: "ids",
      title: "Intrusion detection system",
      body: (
        <>
          <p>
            <strong>IDS</strong> เฝ้าดูแล้วแจ้งเตือน ใช้วิธีจับเหมือน IPS คือ signature และ anomaly แบ่งตามที่ติดตั้ง
          </p>
          <DetailExplorer
            items={[
              {
                name: "NIDS",
                summary: "Network-based ติดบนเครือข่าย ดู traffic",
                points: [
                  "เห็นภาพรวมของหลายเครื่องพร้อมกัน",
                  "เช่น เตือนว่ามี packet เข้า Server 1 มากกว่าปกติ",
                  "อ่านเนื้อหาที่เข้ารหัสไว้ไม่ได้",
                ],
              },
              {
                name: "HIDS",
                summary: "Host-based ติดบนเครื่อง ดู log และไฟล์สำคัญ",
                points: [
                  "เห็นสิ่งที่เกิดในเครื่อง เช่น CPU สูงผิดปกติ หรือไฟล์ระบบถูกแก้",
                  "ต้องติดตั้งและดูแลทุกเครื่อง",
                ],
              },
            ]}
          />
          <p>ใช้คู่กันแล้วยืนยันกันเองได้ ถ้าทั้งสองตัวเตือนเรื่องเดียวกัน โอกาสเป็นเรื่องจริงก็สูงขึ้น</p>
          <DataTable
            caption="IDS กับ IPS"
            head={["", "IDS", "IPS"]}
            rows={[
              ["เจอแล้วทำอะไร", "แจ้งเตือน", "บล็อกทันที"],
              ["ตำแหน่ง", "ดูสำเนา traffic อยู่ข้าง ๆ", "คั่นกลางทาง"],
              ["ถ้าตัดสินผิด", "เสียเวลาคนไปดู", "คนใช้จริงเข้าไม่ได้"],
            ]}
          />
        </>
      ),
    },
    {
      id: "guardduty",
      title: "Amazon GuardDuty",
      body: (
        <>
          <p>
            GuardDuty เฝ้าดูภัยใน AWS account ตลอดเวลา ใช้ machine learning, anomaly detection และรายชื่อ IP กับ domain อันตราย
            เปิดแล้วทำงานได้เลย ไม่ต้องติดตั้งอะไรในเครื่องและไม่ต้องเปิด log เอง
          </p>
          <DataTable
            caption="แหล่งข้อมูลพื้นฐานของ GuardDuty"
            head={["แหล่ง", "ช่วยให้เห็น"]}
            rows={[
              ["CloudTrail management events", "ใครเรียก API อะไร จากที่ไหน"],
              ["VPC Flow Logs", "เครื่องไหนคุยกับใคร"],
              ["DNS query logs", "เครื่องถามหา domain อันตรายไหม"],
            ]}
          />
          <p>ผลที่ได้เรียกว่า <strong>finding</strong> แต่ละรายการบอกสิ่งเหล่านี้</p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>ชนิดของเหตุ และระดับความรุนแรง</li>
            <li>ทรัพยากรที่เกี่ยวข้อง เช่น instance ID</li>
            <li>เจอล่าสุดเมื่อไร และเกิดซ้ำกี่ครั้ง</li>
          </ul>
          <Note title="รู้แล้วต้องมีคนทำต่อ">
            GuardDuty แจ้งเตือนอย่างเดียว ไม่ได้บล็อกให้ ต่อกับ Amazon EventBridge เพื่อส่งแจ้งเตือนหรือสั่ง Lambda ได้
            สไลด์เรียก EventBridge ด้วยชื่อเดิมว่า CloudWatch Events และต้องเปิด GuardDuty ในทุก Region ที่อยากเฝ้า
          </Note>
        </>
      ),
    },
  ],
  takeaways: [
    "Detection ลดเวลาที่คนร้ายอยู่ในระบบโดยไม่มีใครรู้",
    "Antivirus ป้องกัน ตรวจจับ และลบ malware จาก signature",
    "NIDS ดูเครือข่าย, HIDS ดูในเครื่อง, IDS เตือน ส่วน IPS บล็อก",
    "GuardDuty หาภัยใน AWS account จาก log โดยไม่ต้องติดตั้ง agent",
  ],
  selfCheck: [
    { question: "ไฟล์ระบบบน server ถูกแก้โดยไม่มี traffic ผิดปกติ IDS แบบไหนจะเจอ", answer: "HIDS เพราะดู log และไฟล์สำคัญในเครื่อง" },
    { question: "Worm ต่างจาก virus อย่างไร", answer: "Worm แพร่เองผ่านเครือข่าย ส่วน virus เกาะไปกับไฟล์และต้องมีคนเปิด" },
    { question: "Malware ที่เพิ่งเขียนเมื่อวาน antivirus แบบ signature จับได้ไหม", answer: "มักจับไม่ได้จนกว่าจะมี signature ใหม่ จึงควรมีการตรวจแบบดูพฤติกรรมร่วมด้วย" },
    { question: "เปิด GuardDuty แล้วระบบปลอดภัยเลยไหม", answer: "ยัง GuardDuty แค่บอกว่ามีเหตุ ต้องมีคนหรือระบบอัตโนมัติรับเรื่องไปจัดการต่อ" },
  ],
};
