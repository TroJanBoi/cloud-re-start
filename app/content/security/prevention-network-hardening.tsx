import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const preventionNetworkHardening: Lesson = {
  slug: "prevention-network-hardening",
  title: "Prevention: Network Hardening",
  summary: "ทำให้เครือข่ายสำรวจยากและบุกยาก ด้วยการปิดช่องที่ไม่ใช้ firewall, IPS และการแบ่ง subnet",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076610",
  sections: [
    {
      id: "discovery",
      title: "คนร้ายเริ่มจากการสำรวจ",
      body: (
        <>
          <p>
            ก่อนบุก คนร้ายจะเดินดูรอบบ้านก่อน network hardening จึงมีสองส่วน คือทำให้สำรวจได้ยาก
            และออกแบบเครือข่ายให้บุกได้ยาก
          </p>
          <DetailExplorer
            items={[
              {
                name: "Network mapping",
                summary: "วาดแผนที่ว่ามีเครื่องอะไรและไปถึงได้ทางไหน",
                points: [
                  { term: "`ping`", description: "เครื่องนี้ตอบไหม IP อะไร" },
                  { term: "`traceroute`", description: "ผ่านอุปกรณ์อะไรบ้างกว่าจะถึง บรรทัดที่เป็น `*` คือจุดที่ไม่ตอบ" },
                  { term: "Nmap", description: "กวาดหาว่ามีเครื่องไหนเปิดอยู่" },
                ],
              },
              {
                name: "Port scanning",
                summary: "ไล่เคาะทีละ port ว่าอันไหนเปิด และมีบริการอะไรรออยู่",
                points: [
                  "Port ที่เปิดบอกได้ว่าควรลองโจมตีบริการอะไร",
                  "Nmap เดาระบบปฏิบัติการและรุ่นได้ด้วย",
                ],
              },
              {
                name: "Traffic sniffing",
                summary: "ดักอ่าน packet ที่วิ่งผ่าน",
                points: [
                  "Wireshark เป็นเครื่องมือที่ใช้กันมาก ทั้งแก้ปัญหาเครือข่ายและดักข้อมูล",
                  "รหัสผ่านที่ส่งโดยไม่เข้ารหัสจะเห็นเป็นข้อความตรง ๆ",
                ],
              },
            ]}
          />
          <CodeBlock
            label="ตัวอย่างผล Nmap"
            code={`$ nmap -p 22,80,443 192.168.1.50

PORT    STATE    SERVICE
22/tcp  filtered ssh
80/tcp  open     http
443/tcp open     https`}
          />
          <p>
            <code>open</code> คือมีโปรแกรมรอรับ ส่วน <code>filtered</code> มักแปลว่า firewall กั้นไว้จนบอกไม่ได้
          </p>
          <Note title="ตัวเลือกของ Nmap ในสไลด์">
            สไลด์เรียก <code>-O</code> ว่า protocol scan แต่ตามคู่มือ <code>-O</code> คือเดาระบบปฏิบัติการ ส่วน protocol scan คือ{" "}
            <code>-sO</code>
          </Note>
        </>
      ),
    },
    {
      id: "hide",
      title: "ทำให้สำรวจได้ยาก",
      body: (
        <>
          <DataTable
            caption="วิธีลดข้อมูลที่คนร้ายเห็น"
            head={["ภัย", "วิธีลด"]}
            rows={[
              ["Mapping และ scanning", "จำกัด ICMP และ SNMP ปิด port ที่ไม่ใช้"],
              ["Sniffing", "เข้ารหัสข้อมูลที่ส่ง ใช้ switch แทน hub และปิด promiscuous mode"],
              ["การเข้าดูแลจากไกล ๆ", "จำกัด protocol ที่ใช้ ที่มา และคนที่เข้าได้ พร้อมบันทึกทุกครั้ง"],
              ["การเชื่อมต่อแปลกปลอม", "เฝ้าดู IP ที่ไม่รู้จัก และการไล่เคาะ port ตามลำดับ"],
            ]}
          />
          <p>
            Hub ส่งทุก packet ให้ทุกเครื่อง ส่วน switch ส่งให้เฉพาะปลายทาง แต่คนร้ายยังมีวิธีหลอก switch ได้
            การเข้ารหัสจึงเป็นทางที่ไว้ใจได้ที่สุด
          </p>
          <Note title="ปิด ICMP ทั้งหมดไม่ใช่คำตอบเสมอไป">
            Port scan แบบ TCP ยังทำได้แม้ ping ไม่ตอบ และ ICMP บางชนิดจำเป็นต่อการหาขนาด packet ที่ส่งผ่านได้
            จึงควรจำกัดเท่าที่เหมาะ แล้วพึ่ง firewall เป็นหลัก
          </Note>
          <p>
            บน AWS ใช้ <strong>Amazon Inspector</strong> หา port ที่เข้าถึงได้จากภายนอก
            พร้อมระดับความรุนแรงและคำแนะนำ เช่น port 23 ของ Telnet ที่เปิดสู่ internet จะถูกเตือนให้ปิด
          </p>
        </>
      ),
    },
    {
      id: "firewall",
      title: "Firewall",
      body: (
        <>
          <p>
            Firewall คือยามหน้าประตูที่ถือรายชื่อ ตรวจ IP ต้นทางและปลายทาง port และ protocol แล้วตัดสินว่าให้ผ่านหรือไม่
          </p>
          <FlowFigure
            nodes={[
              { name: "Internet zone", detail: "คุมไม่ได้ ถือว่าไม่ปลอดภัย" },
              { name: "Firewall", detail: "ด่านแรก" },
              { name: "Perimeter zone", detail: "คุมได้บางส่วน วาง web server" },
              { name: "Firewall", detail: "ด่านที่สอง" },
              { name: "Internal zone", detail: "คุมเต็มที่ วาง database" },
            ]}
            caption="แบ่ง zone ตามความไว้ใจ แล้ววางของแต่ละอย่างให้ตรง zone"
          />
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>เริ่มจากปิดทั้งหมด แล้วเปิดเฉพาะที่จำเป็น</li>
            <li>วางให้ใกล้ต้นทางของ traffic เพื่อหยุดของเสียก่อนเข้าลึก</li>
            <li>บันทึกสิ่งที่ถูกปฏิเสธไว้ด้วย ใช้หารูปแบบการโจมตีภายหลัง</li>
            <li>ใช้คู่กับ application firewall ที่อ่านเนื้อหาของคำขอได้</li>
          </ul>
        </>
      ),
    },
    {
      id: "security-groups",
      title: "Security group แบบสามชั้น",
      body: (
        <>
          <p>
            Security group เป็น firewall ของ instance เขียนได้เฉพาะกฎ allow และเป็น stateful คือถ้าขาเข้าผ่าน คำตอบขาออกก็ผ่านเอง
            เว็บที่แบ่งเป็นสามชั้นควรเปิดรับจากชั้นก่อนหน้าเท่านั้น
          </p>
          <DataTable
            caption="กฎขาเข้าของแต่ละชั้น"
            head={["ชั้น", "รับจาก", "Port"]}
            rows={[
              ["Web", "ทุกที่ `0.0.0.0/0`", "80 และ 443"],
              ["Application", "Security group ของ web", "443"],
              ["Database", "Security group ของ application", "Port ของ database เช่น 3306 ของ MySQL"],
            ]}
          />
          <p>
            ตั้งต้นทางเป็นชื่อ security group ได้ จึงไม่ต้องไล่แก้ IP เมื่อเพิ่มเครื่อง ส่วน SSH และ RDP เปิดเฉพาะ IP ของบริษัท
            หรือใช้ Session Manager ของ AWS Systems Manager ซึ่งไม่ต้องเปิด port ขาเข้าเลย
          </p>
        </>
      ),
    },
    {
      id: "ips",
      title: "IPS หยุดการโจมตีให้เอง",
      body: (
        <>
          <p>
            <strong>Intrusion prevention system (IPS)</strong> มักอยู่หลัง firewall ดูลึกถึงพฤติกรรมและเนื้อหา
            แล้วบล็อกทันทีเมื่อเจอการโจมตี ใช้วิธีจับสองแบบ
          </p>
          <DataTable
            caption="วิธีตรวจจับ"
            head={["แบบ", "ดูจาก", "ข้อจำกัด"]}
            rows={[
              ["Signature-based", "รูปแบบของการโจมตีที่รู้จักแล้ว", "ไม่เจอของใหม่ที่ยังไม่มีในรายการ"],
              ["Anomaly-based", "ความต่างจากค่าปกติ", "อาจเตือนผิดเมื่อมีคนใช้เยอะขึ้นตามปกติ"],
            ]}
          />
          <p>
            บน AWS ใช้ <strong>AWS Network Firewall</strong> ปกป้อง VPC ได้ มีกฎแบบ signature และสั่งทิ้งหรือปล่อย packet ตามเงื่อนไข
          </p>
        </>
      ),
    },
    {
      id: "segment",
      title: "แบ่งเครือข่ายเป็นส่วน",
      body: (
        <>
          <p>
            ตัวอย่างบริษัทที่มีเครือข่าย <code>192.168.0.0/16</code> แยกเป็นส่วนของ HR และส่วนของเว็บไซต์
            ถ้าเว็บถูกเจาะ คนร้ายยังเข้าไปหาข้อมูลพนักงานไม่ได้ทันที
          </p>
          <DataTable
            caption="ตัวอย่างการแบ่ง subnet"
            head={["Subnet", "CIDR", "Network ACL ให้ใครเข้า"]}
            rows={[
              ["HR", "`192.168.10.0/24`", "เฉพาะเครื่องของ HR"],
              ["Website", "`192.168.20.0/24`", "Internet และ subnet ของ HR"],
            ]}
          />
          <p>
            <strong>Network ACL</strong> กั้นที่ขอบ subnet เขียนได้ทั้ง allow และ deny แต่เป็น stateless ต้องเปิดทั้งขาเข้าและขาออกเอง
            traffic ที่คุยกันภายใน subnet เดียวกันไม่ผ่าน ACL ต้องใช้ security group คุม
          </p>
          <FlowFigure
            nodes={[
              { name: "Internet", detail: "คำขอเข้ามา" },
              { name: "Network ACL", detail: "ด่านที่ subnet" },
              { name: "Security group", detail: "ด่านที่ instance" },
              { name: "Instance", detail: "ถึงปลายทาง" },
            ]}
            caption="ใน VPC คำขอต้องผ่านทั้งสองด่าน"
          />
        </>
      ),
    },
  ],
  takeaways: [
    "คนร้ายสำรวจด้วย network mapping, port scanning และ traffic sniffing",
    "ปิดสิ่งที่ไม่ใช้ และเข้ารหัสสิ่งที่ส่ง",
    "Firewall เริ่มจากปิดทั้งหมด แล้วเปิดเท่าที่จำเป็น",
    "Network ACL กั้นระดับ subnet, security group กั้นระดับ instance",
  ],
  selfCheck: [
    { question: "Firewall กับ IPS ต่างกันอย่างไร", answer: "Firewall ตัดสินจากกฎเรื่อง IP, port และ protocol ส่วน IPS ดูพฤติกรรมและรูปแบบของการโจมตี แล้วบล็อกแม้มาทาง port ที่เปิดไว้" },
    { question: "ทำไม database จึงควรรับจาก security group ของ application แทนการใส่ IP", answer: "เครื่อง application เพิ่มลดและเปลี่ยน IP ได้ การอ้าง security group ทำให้กฎยังถูกต้องโดยไม่ต้องแก้" },
    { question: "เปิด network ACL ขาเข้า port 443 แล้วเว็บยังไม่ตอบ อาจขาดอะไร", answer: "กฎขาออกสำหรับคำตอบ เพราะ network ACL เป็น stateless ต้องเปิด ephemeral port ขาออกด้วย" },
    { question: "คนนั่งร้านกาแฟดัก Wi-Fi ได้ แต่เราเปิดเว็บผ่าน HTTPS เขาเห็นอะไร", answer: "เห็นว่าเราติดต่อปลายทางไหนได้บ้าง แต่อ่านเนื้อหาและรหัสผ่านไม่ออกเพราะถูกเข้ารหัส" },
  ],
};
