import { BinaryConverter } from "@/components/diagrams/binary-converter";
import { LineAnatomy } from "@/components/diagrams/line-anatomy";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const internetProtocol: Lesson = {
  slug: "internet-protocol",
  title: "Internet Protocol",
  summary: "IP address แบบต่าง ๆ การแปลงเป็นเลขฐานสอง และ port ที่บอกว่าคุยกับโปรแกรมไหน",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076588",
  sections: [
    {
      id: "ip",
      title: "IP ทำอะไร",
      body: (
        <>
          <p>
            IP คือกติกาส่งข้อมูลข้ามเครือข่าย อยู่ชั้น 3 ของ OSI ทุกเครื่องมี IP address
            ซึ่งบอกสองอย่างคือ อยู่<strong>เครือข่าย</strong>ไหน และเป็น<strong>เครื่อง</strong>ไหนในนั้น
          </p>
          <LineAnatomy
            parts={[
              { text: "10.0", label: "Network", detail: "เหมือนชื่อถนน เหมือนกันทั้งวง" },
              { text: "." },
              { text: "0.1", label: "Host", detail: "เหมือนเลขบ้าน ไม่ซ้ำกันในวง" },
            ]}
            caption="ตัวอย่างนี้แบ่งครึ่งเพราะใช้ /16 จุดแบ่งขยับได้ตาม subnet mask ดูแค่เลข IP อย่างเดียวบอกไม่ได้"
          />
        </>
      ),
    },
    {
      id: "ipv4-ipv6",
      title: "IPv4 กับ IPv6",
      body: (
        <>
          <DataTable
            caption="เทียบ IPv4 กับ IPv6"
            head={["", "IPv4", "IPv6"]}
            rows={[
              ["ความยาว", "32 บิต", "128 บิต"],
              ["รูปแบบ", "เลข 0 ถึง 255 สี่ชุด คั่นด้วยจุด", "เลขฐานสิบหกแปดชุด คั่นด้วย :"],
              ["ตัวอย่าง", "`10.100.20.5`", "`2001:db8:0:1::20`"],
              ["จำนวน", "ราว 4.3 พันล้าน", "ราว 340 ล้านล้านล้านล้านล้านล้าน"],
            ]}
          />
          <p>
            IPv4 ไม่พอสำหรับอุปกรณ์ทั้งโลกแล้ว IPv6 จึงถูกสร้างมาแทน เครื่องหมาย <code>::</code>{" "}
            ใช้ย่อชุดที่เป็นศูนย์ติดกัน ใช้ได้ครั้งเดียวต่อ address
          </p>
          <Note title="ตัวเลขในสไลด์">
            สไลด์บอกว่า IPv6 เพิ่มช่วงเป็น 1,028 เท่า และมี : แปดตัว ที่ถูกคือเพิ่มเป็น 2 ยกกำลัง 96 เท่า
            และมีเลขแปดชุดคั่นด้วย : เจ็ดตัว
          </Note>
        </>
      ),
    },
    {
      id: "public-private",
      title: "Public กับ private",
      body: (
        <>
          <DefinitionGrid
            items={[
              { term: "Public IP", description: "ไม่ซ้ำกันทั้งโลก เรียกถึงได้จาก internet เหมือนเบอร์ในสมุดโทรศัพท์" },
              { term: "Private IP", description: "ใช้ภายในเครือข่าย เรียกจาก internet ไม่ได้ เหมือนเบอร์ต่อภายใน" },
            ]}
          />
          <p>ช่วงของ private IP กำหนดไว้ใน RFC 1918</p>
          <DataTable
            caption="ช่วง private IP"
            head={["ช่วง", "แบบย่อ", "มักเจอที่"]}
            rows={[
              ["10.0.0.0 ถึง 10.255.255.255", "`10.0.0.0/8`", "องค์กรใหญ่และ VPC"],
              ["172.16.0.0 ถึง 172.31.255.255", "`172.16.0.0/12`", "Default VPC ของ AWS ใช้ `172.31.0.0/16`"],
              ["192.168.0.0 ถึง 192.168.255.255", "`192.168.0.0/16`", "Router ที่บ้าน"],
            ]}
          />
          <p>
            ช่วงกลางหลอกบ่อย 172.32.0.1 เป็น public เพราะเลยช่วงไปแล้ว เครื่องที่บ้านมี private IP
            แต่ออก internet ได้เพราะ router แปลงเป็น public IP ให้ เรียกว่า NAT
          </p>
        </>
      ),
    },
    {
      id: "static-dynamic",
      title: "Static กับ dynamic",
      body: (
        <>
          <DataTable
            caption="เทียบ static กับ dynamic"
            head={["", "Static", "Dynamic"]}
            rows={[
              ["เปลี่ยนไหม", "คงเดิม", "เปลี่ยนได้"],
              ["ได้มาอย่างไร", "กำหนดเอง", "DHCP แจกให้"],
              ["เหมาะกับ", "Server และเครื่องพิมพ์ที่คนอื่นต้องเรียกหาบ่อย", "โน้ตบุ๊กและมือถือที่ย้ายที่ไปมา"],
            ]}
          />
          <p>บน EC2 ต้องแยกให้ออกว่าพูดถึง IP ตัวไหน</p>
          <DataTable
            caption="IP ของ EC2"
            head={["IP", "Reboot", "Stop แล้ว start"]}
            rows={[
              ["Private IP", "คงเดิม", "คงเดิม"],
              ["Public IP ที่ AWS แจก", "คงเดิม", "เปลี่ยน"],
              ["Elastic IP", "คงเดิม", "คงเดิม จนกว่าเราจะคืน"],
            ]}
          />
          <Note title="ค่าใช้จ่ายที่ควรรู้">
            ตั้งแต่ 1 กุมภาพันธ์ 2024 AWS คิดค่า public IPv4 ทุกตัว 0.005 ดอลลาร์ต่อชั่วโมง
            ทั้งที่ใช้อยู่และที่จองทิ้งไว้ (มีโควตา Free Tier สำหรับตัวที่ใช้กับ EC2) เลิกใช้ Elastic IP แล้วจึงควรคืน
          </Note>
        </>
      ),
    },
    {
      id: "special",
      title: "Address ที่มีหน้าที่พิเศษ",
      body: (
        <>
          <DataTable
            caption="Address พิเศษใน 10.0.0.0/8"
            head={["Address", "ใช้ทำอะไร"]}
            rows={[
              ["`10.0.0.0`", "ตัวแรก เป็นชื่อของเครือข่าย แจกให้เครื่องไม่ได้"],
              ["`10.0.0.1`", "มักตั้งเป็น router หรือ gateway ทางออกของวง"],
              ["`10.255.255.255`", "ตัวสุดท้าย เป็น broadcast ส่งถึงทุกเครื่องในวง"],
              ["`127.0.0.1`", "เครื่องตัวเอง หรือ localhost (เพิ่มจากบทเรียน)"],
            ]}
          />
          <p>VPC ของ AWS ไม่รองรับ broadcast แต่ยังกัน address ตัวสุดท้ายไว้</p>
        </>
      ),
    },
    {
      id: "binary",
      title: "แปลง IP เป็นเลขฐานสอง",
      body: (
        <>
          <p>
            แต่ละชุดของ IPv4 คือ 8 บิต แต่ละบิตมีค่าตามตำแหน่ง เปิดเป็น 1 ปิดเป็น 0
            แล้วบวกเฉพาะบิตที่เปิด ลองกดเหมือนเปิดปิดสวิตช์ไฟ
          </p>
          <BinaryConverter />
          <p>
            จะแปลงเลขฐานสิบ ให้ไล่จาก 128 ลงมา ถ้าลบได้ให้ใส่ 1 แล้วลบออก ถ้าลบไม่ได้ให้ใส่ 0 เช่น 103
          </p>
          <CodeBlock
            label="แปลง 103 เป็นเลขฐานสอง"
            code={`128  ลบไม่ได้           0
 64  103 - 64 = 39      1
 32   39 - 32 = 7       1
 16  ลบไม่ได้           0
  8  ลบไม่ได้           0
  4    7 - 4 = 3        1
  2    3 - 2 = 1        1
  1    1 - 1 = 0        1

103 = 01100111`}
          />
          <Note title="สไลด์ตกไปหนึ่งบิต">
            เฉลยของ 219.103.21.59 ในสไลด์เขียน 103 เป็น 0100111 ซึ่งมีแค่ 7 หลัก ที่ถูกคือ{" "}
            <code>11011011.01100111.00010101.00111011</code> ทุกชุดต้องมีครบ 8 หลักเสมอ
          </Note>
        </>
      ),
    },
    {
      id: "ports",
      title: "Port",
      body: (
        <>
          <p>
            IP พาไปถึงเครื่อง port พาไปถึงโปรแกรม เหมือนเบอร์โรงพยาบาลกับเบอร์ต่อแผนก
            เครื่องเดียวจึงให้หลายบริการพร้อมกันได้ IP รวมกับ port เรียกว่า endpoint
          </p>
          <LineAnatomy
            parts={[
              { text: "192.0.2.10", label: "IP address", detail: "เครื่องไหน" },
              { text: ":" },
              { text: "443", label: "Port", detail: "โปรแกรมไหน ในที่นี้คือ HTTPS" },
            ]}
            caption="Endpoint ของเว็บที่ใช้ HTTPS"
          />
          <DataTable
            caption="Port ที่ควรจำ"
            head={["Port", "Protocol", "ใช้ทำอะไร"]}
            rows={[
              ["22", "SSH", "เข้า Linux จากระยะไกลแบบเข้ารหัส"],
              ["53", "DNS", "แปลงชื่อเป็น IP"],
              ["80", "HTTP", "เว็บที่ไม่เข้ารหัส"],
              ["443", "HTTPS", "เว็บที่เข้ารหัส"],
              ["3389", "RDP", "เข้า desktop ของ Windows"],
            ]}
          />
          <p>
            Port มีได้ 0 ถึง 65535 ฝั่ง client จะได้เลขสูงแบบสุ่มชั่วคราว เรียกว่า ephemeral port
            ซึ่งสำคัญตอนตั้ง network ACL
          </p>
        </>
      ),
    },
    {
      id: "troubleshoot",
      title: "เครื่องมือตรวจแต่ละชั้น",
      body: (
        <>
          <DataTable
            caption="คำสั่งตรวจเครือข่าย"
            head={["คำสั่ง", "ชั้น", "ตอบคำถามว่า"]}
            rows={[
              ["`ping`", "3", "ไปถึงเครื่องนั้นไหม"],
              ["`traceroute`", "3", "ผ่าน router ตัวไหนบ้าง และช้าตรงไหน"],
              ["`ss -tlnp`", "4", "เครื่องนี้เปิดรอที่ port ไหน"],
              ["`telnet host 80`", "4", "Port ปลายทางรับการเชื่อมต่อไหม"],
            ]}
          />
          <p>
            <code>netstat</code> ทำงานคล้าย <code>ss</code> แต่เก่ากว่า สไลด์บอกว่า <code>ss</code>{" "}
            ดูได้เฉพาะ IPv4 ความจริงดูได้ทั้ง IPv4 และ IPv6 ใส่ <code>-4</code> หรือ <code>-6</code>{" "}
            ถ้าต้องการกรอง
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "IP address บอกทั้งเครือข่ายและเครื่อง จุดแบ่งขึ้นกับ subnet mask",
    "IPv4 มี 32 บิต เขียนเป็นเลข 0 ถึง 255 สี่ชุด IPv6 มี 128 บิต",
    "Private IP คือ 10/8, 172.16/12 และ 192.168/16",
    "Public IP ของ EC2 เปลี่ยนเมื่อ stop แล้ว start ถ้าต้องการให้คงที่ใช้ Elastic IP",
    "IP บอกเครื่อง port บอกโปรแกรม รวมกันเป็น endpoint",
  ],
  selfCheck: [
    {
      question: "172.20.5.9 เป็น public หรือ private",
      answer: "Private เพราะอยู่ในช่วง 172.16.0.0 ถึง 172.31.255.255",
    },
    {
      question: "192 เป็นเลขฐานสองแบบ 8 บิตเขียนว่าอะไร",
      answer: "11000000 เพราะ 128 + 64 = 192 บิตที่เหลือเป็น 0",
    },
    {
      question: "ตั้ง DNS ชี้ไปที่ public IP ของ EC2 พอ stop แล้ว start เว็บเข้าไม่ได้ เพราะอะไร",
      answer: "Public IP ที่ AWS แจกเปลี่ยนไปแล้ว DNS จึงยังชี้ไปที่เดิม แก้โดยผูก Elastic IP กับ instance",
    },
    {
      question: "ทำไมเครื่องเดียวรันทั้งเว็บและรับ SSH พร้อมกันได้",
      answer: "ใช้ IP เดียวกันแต่คนละ port เว็บอยู่ที่ 443 ส่วน SSH อยู่ที่ 22 ระบบจึงส่งข้อมูลให้ถูกโปรแกรม",
    },
  ],
};
