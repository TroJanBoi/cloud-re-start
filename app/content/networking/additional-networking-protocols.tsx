import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { SequenceExplorer } from "@/components/diagrams/sequence-explorer";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const additionalNetworkingProtocols: Lesson = {
  slug: "additional-networking-protocols",
  title: "Additional Networking Protocols",
  summary: "Protocol ที่ใช้ทุกวัน เช่น HTTPS, DNS และ DHCP พร้อมเครื่องมือหาว่าเครือข่ายเสียตรงไหน",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076600",
  sections: [
    {
      id: "groups",
      title: "Protocol แบ่งเป็นกลุ่ม",
      body: (
        <>
          <DataTable
            caption="กลุ่มของ protocol"
            head={["กลุ่ม", "หน้าที่", "ตัวอย่าง"]}
            rows={[
              ["Transport", "พาข้อมูลไปถึงโปรแกรม", "TCP, UDP"],
              ["Application", "กติกาของงานแต่ละอย่าง", "HTTP, TLS, SMTP, IMAP, SSH, RDP"],
              ["Management และ support", "ตั้งค่าและช่วยให้เครือข่ายทำงาน", "DNS, DHCP, ICMP, FTP"],
            ]}
          />
          <p>
            Application protocol ทำงานบน TCP หรือ UDP อีกที ปัญหาชั้น 4 ส่วนใหญ่คือ port ถูกปิดหรือถูก
            firewall กั้น จึงควรเช็กสองอย่างนี้ก่อน
          </p>
        </>
      ),
    },
    {
      id: "ports",
      title: "Port ของแต่ละ protocol",
      body: (
        <>
          <DataTable
            caption="Port มาตรฐาน"
            head={["Protocol", "Port", "ขนส่งด้วย"]}
            rows={[
              ["FTP", "21 สำหรับสั่งงาน และอีก port สำหรับข้อมูล", "TCP"],
              ["SSH และ SFTP", "22", "TCP"],
              ["SMTP", "25 ระหว่าง server, 587 จาก client", "TCP"],
              ["DNS", "53", "UDP เป็นหลัก และ TCP"],
              ["DHCP", "67 และ 68", "UDP"],
              ["HTTP", "80", "TCP"],
              ["POP3", "110 หรือ 995 แบบเข้ารหัส", "TCP"],
              ["IMAP", "143 หรือ 993 แบบเข้ารหัส", "TCP"],
              ["HTTPS", "443", "TCP และ UDP ใน HTTP/3"],
              ["RDP", "3389", "TCP และ UDP"],
            ]}
          />
          <p>Port ที่ไม่ใช้ควรปิด เพราะทุก port ที่เปิดคือทางเข้าหนึ่งทาง ICMP ไม่มี port เพราะอยู่ชั้น 3</p>
        </>
      ),
    },
    {
      id: "https",
      title: "HTTP, HTTPS และ TLS",
      body: (
        <>
          <p>
            HTTP ใช้เรียกหน้าเว็บ แต่ส่งเป็นข้อความธรรมดา HTTPS คือ HTTP ที่ห่อด้วย TLS ซึ่งให้สามอย่าง
          </p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>
              <strong>Encryption</strong> คนกลางทางอ่านไม่ออก
            </li>
            <li>
              <strong>Authentication</strong> ยืนยันว่าคุยกับเจ้าของ domain จริง ผ่าน certificate
            </li>
            <li>
              <strong>Integrity</strong> รู้ทันทีถ้าข้อมูลถูกแก้ระหว่างทาง
            </li>
          </ul>
          <SequenceExplorer
            left="Browser"
            right="Web server"
            scenarios={[
              {
                name: "TLS handshake แบบย่อ",
                messages: [
                  { from: "left", label: "รองรับอะไรบ้าง", detail: "เกิดหลัง TCP handshake เสร็จ browser บอกรุ่น TLS และวิธีเข้ารหัสที่ใช้ได้" },
                  { from: "right", label: "เลือก + certificate", detail: "Server เลือกวิธี และส่ง certificate มายืนยันตัว" },
                  { from: "left", label: "ตกลงกุญแจ", detail: "Browser ตรวจ certificate ผ่าน แล้วทั้งสองฝั่งได้ session key ชุดเดียวกันไว้ใช้เฉพาะรอบนี้" },
                  { from: "right", label: "HTTP ที่เข้ารหัสแล้ว", detail: "จากนี้ข้อมูลทุกชิ้นเข้ารหัสด้วย session key" },
                ],
              },
            ]}
          />
          <p>
            บน AWS ใช้ <strong>AWS Certificate Manager (ACM)</strong> ออกและดูแล certificate
          </p>
          <Note title="SSL กับ TLS">
            SSL เป็นรุ่นเก่าที่เลิกใช้แล้วเพราะไม่ปลอดภัย คนยังเรียกติดปากว่า SSL certificate
            แต่ของจริงคือ TLS ควรใช้รุ่น 1.2 ขึ้นไป
          </Note>
        </>
      ),
    },
    {
      id: "applications",
      title: "อีเมล การเข้าเครื่อง และการโอนไฟล์",
      body: (
        <DetailExplorer
          items={[
            {
              name: "อีเมล",
              summary: "SMTP ใช้ส่ง POP กับ IMAP ใช้รับ",
              points: [
                { term: "SMTP", description: "ส่งจากโปรแกรมเมลไป server และส่งต่อระหว่าง server" },
                { term: "POP", description: "โหลดลงเครื่อง โดยทั่วไปลบจาก server เหมาะกับใช้เครื่องเดียว" },
                { term: "IMAP", description: "เก็บไว้ที่ server ทุกเครื่องเห็นเหมือนกัน" },
              ],
            },
            {
              name: "เข้าเครื่องระยะไกล",
              summary: "SSH สำหรับ command line, RDP สำหรับหน้าจอ Windows",
              points: [
                { term: "SSH", description: "port 22 ใช้กับ Linux เป็นหลัก แต่ Windows ก็ใช้ได้" },
                { term: "RDP", description: "port 3389 เห็นเป็น desktop เต็มจอ" },
                "ทั้งสอง port เป็นเป้าโจมตีประจำ ให้เปิดเฉพาะ IP ของเรา ไม่ใช่ `0.0.0.0/0`",
              ],
            },
            {
              name: "โอนไฟล์",
              summary: "FTP มีคำสั่งหลักคือ PUT ส่งขึ้น และ GET โหลดลง",
              points: [
                "FTP ส่งทั้งรหัสผ่านและไฟล์แบบไม่เข้ารหัส",
                { term: "SFTP", description: "ทำงานบน SSH ใช้แทน FTP ได้และปลอดภัยกว่า" },
                "ทุกวันนี้การโหลดไฟล์จากเว็บส่วนใหญ่ใช้ HTTPS ไม่ใช่ FTP",
              ],
            },
          ]}
        />
      ),
    },
    {
      id: "support",
      title: "DNS, DHCP และ ICMP",
      body: (
        <>
          <p>
            <strong>DNS</strong> เหมือนรายชื่อในโทรศัพท์ จำชื่อ แล้วให้ DNS หาเลขให้
          </p>
          <FlowFigure
            nodes={[
              { name: "พิมพ์ชื่อ", detail: "www.example.com" },
              { name: "ถาม DNS", detail: "ชื่อนี้ IP อะไร" },
              { name: "ได้ IP", detail: "เช่น 192.0.2.44" },
              { name: "เชื่อมต่อ", detail: "คุยกับ IP นั้น" },
            ]}
            caption="เกิดทุกครั้งที่เรียกชื่อใหม่ คำตอบถูกจำไว้ช่วงหนึ่งเพื่อไม่ต้องถามซ้ำ"
          />
          <p>
            <strong>DHCP</strong> แจกค่าเครือข่ายให้เครื่องที่เพิ่งต่อเข้ามา ทั้ง IP, subnet mask, gateway และ
            DNS server
          </p>
          <SequenceExplorer
            left="เครื่องใหม่"
            right="DHCP server"
            scenarios={[
              {
                name: "ขอ IP จาก DHCP",
                messages: [
                  { from: "left", label: "Discover", detail: "ตะโกนถามทั้งวงว่ามี DHCP server ไหม เพราะยังไม่รู้ว่าอยู่ที่ไหน" },
                  { from: "right", label: "Offer", detail: "เสนอ IP ที่ว่างให้" },
                  { from: "left", label: "Request", detail: "ขอใช้ IP ที่เสนอมา" },
                  { from: "right", label: "Acknowledge", detail: "ยืนยัน พร้อมบอกว่ายืมได้นานเท่าไร ครบกำหนดต้องต่ออายุ" },
                ],
              },
            ]}
          />
          <p>
            <strong>ICMP</strong> ใช้แจ้งปัญหาและตรวจเครือข่าย เช่น บอกว่าไปไม่ถึงปลายทาง คำสั่ง{" "}
            <code>ping</code> ทำงานด้วย ICMP
          </p>
        </>
      ),
    },
    {
      id: "tools",
      title: "เครื่องมือตรวจเครือข่าย",
      body: (
        <>
          <DataTable
            caption="เครื่องมือและคำถามที่ตอบได้"
            head={["คำสั่ง", "ตอบคำถามว่า"]}
            rows={[
              ["`ping amazon.com`", "ไปถึงไหม ใช้เวลาเท่าไร"],
              ["`nslookup amazon.com`", "ชื่อนี้แปลงเป็น IP อะไร"],
              ["`traceroute amazon.com`", "ผ่าน router ตัวไหนบ้าง (Windows ใช้ `tracert`)"],
              ["`mtr amazon.com`", "เหมือน traceroute แต่อัปเดตตลอด เห็นว่า packet หายตรงไหน"],
              ["`telnet example.com 80`", "Port นั้นเปิดไหม"],
              ["`nc -zv example.com 443`", "Port เปิดไหม แบบไม่ต้องลง telnet (เพิ่มจากบทเรียน)"],
              ["`hping3 -S -p 80 -c 5 example.com`", "Packet หายและช้าแค่ไหนเมื่อใช้ TCP"],
            ]}
          />
          <p>ผลของ traceroute อ่านทีละบรรทัด หนึ่งบรรทัดคือ router หนึ่งตัว (hop)</p>
          <CodeBlock
            label="ตัวอย่างผล traceroute"
            code={`traceroute to example.com (192.0.2.44), 30 hops max, 60 byte packets
 1  192.168.1.1     1.2 ms    1.1 ms    1.3 ms
 2  198.51.100.1    8.4 ms    8.9 ms    8.2 ms
 3  * * *
 4  192.0.2.44     24.7 ms   24.1 ms   24.9 ms`}
          />
          <p>
            ตัวเลขคือเวลาไปกลับสามครั้ง เครื่องหมาย * คือไม่ได้คำตอบในเวลาที่กำหนด
            ในตัวอย่างไม่ใช่ปัญหา เพราะบรรทัดต่อมายังไปถึงได้ router หลายตัวตั้งใจไม่ตอบ ผลข้างบนแต่งขึ้น
          </p>
          <Note title="สองเรื่องที่เข้าใจผิดบ่อย">
            Ping ไม่ตอบไม่ได้แปลว่าเครื่องล่ม อาจแค่ปิด ICMP ไว้ ซึ่ง security group ก็ปิดเป็นค่าเริ่มต้น
            และ nslookup บอก IP ไม่ได้บอกเส้นทางอย่างที่สไลด์กิจกรรมเขียน คำสั่งที่บอกเส้นทางคือ traceroute
          </Note>
        </>
      ),
    },
    {
      id: "method",
      title: "เว็บเข้าไม่ได้ ไล่อย่างไร",
      body: (
        <StepList
          steps={[
            { title: "ชื่อแปลงได้ไหม", detail: "`nslookup` ถ้าไม่ได้ IP หรือได้ผิดตัว ปัญหาอยู่ที่ DNS" },
            { title: "ไปถึงเครื่องไหม", detail: "`ping` ถ้าไม่ตอบอย่าเพิ่งสรุป ให้ทำข้อต่อไปด้วย" },
            { title: "Port เปิดไหม", detail: "`telnet` หรือ `nc -zv` ถ้า timeout ให้ดู security group, network ACL และ route ถ้า refused แปลว่าถึงเครื่องแล้วแต่ไม่มีโปรแกรมรอ" },
            { title: "ติดที่ช่วงไหน", detail: "`traceroute` หรือ `mtr` ทำจากทั้งสองฝั่ง เพราะขาไปกับขากลับอาจคนละทาง" },
            { title: "โปรแกรมตอบอะไร", detail: "`curl -v` ดูรหัสตอบกลับ แล้วไปอ่าน log ของโปรแกรม" },
          ]}
        />
      ),
    },
  ],
  takeaways: [
    "HTTPS คือ HTTP บน TLS ได้ทั้งการเข้ารหัส ยืนยันตัว และกันการแก้ไข",
    "SMTP ส่งอีเมล POP และ IMAP รับอีเมล",
    "DNS แปลงชื่อเป็น IP ส่วน DHCP แจก IP ให้เครื่อง",
    "Ping ใช้ ICMP ดูว่าไปถึงไหม telnet ใช้ดูว่า port เปิดไหม",
    "Timeout มักเป็น firewall หรือเส้นทาง refused คือถึงเครื่องแล้วแต่ไม่มีโปรแกรมรอ",
  ],
  selfCheck: [
    {
      question: "เข้าเว็บด้วย IP ได้ แต่ใช้ชื่อไม่ได้ ปัญหาอยู่ที่ไหน",
      answer: "DNS ลองใช้ `nslookup` ดูว่าชื่อนั้นแปลงเป็น IP ที่ถูกไหม",
    },
    {
      question: "Ping EC2 ไม่ตอบ แต่เปิดเว็บบนเครื่องนั้นได้ เป็นไปได้ไหม",
      answer: "ได้ security group เปิด 443 แต่ไม่ได้เปิด ICMP การ ping จึงไม่ตอบทั้งที่เครื่องปกติดี",
    },
    {
      question: "อ่านเมลในมือถือแล้ว อยากให้ในคอมพิวเตอร์ขึ้นว่าอ่านแล้วด้วย ใช้ POP หรือ IMAP",
      answer: "IMAP เพราะสถานะเก็บไว้ที่ server ทุกเครื่องจึงเห็นตรงกัน",
    },
    {
      question: "ต่อ port 22 แล้วขึ้น connection timed out ควรดูอะไรก่อน",
      answer: "ดูว่า security group อนุญาต port 22 จาก IP ปัจจุบันของเราไหม IP ที่บ้านอาจเปลี่ยนไปแล้ว จากนั้นดู network ACL และ route table",
    },
  ],
};
