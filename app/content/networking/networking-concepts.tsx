import { FlowFigure } from "@/components/diagrams/flow-figure";
import { SequenceExplorer } from "@/components/diagrams/sequence-explorer";
import { TopologyExplorer } from "@/components/diagrams/topology-explorer";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const networkingConcepts: Lesson = {
  slug: "networking-concepts",
  title: "Networking Concepts",
  summary: "ชนิดของเครือข่าย รูปแบบการต่อ การแบ่งหน้าที่ และความต่างของ TCP กับ UDP",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076586",
  sections: [
    {
      id: "lan-wan",
      title: "LAN กับ WAN",
      body: (
        <>
          <DataTable
            caption="เทียบ LAN กับ WAN"
            head={["", "LAN", "WAN"]}
            rows={[
              ["พื้นที่", "จำกัด เช่น ชั้น ตึก หรือวิทยาเขต", "กว้าง ข้ามเมืองหรือประเทศ"],
              ["เชื่อมอะไร", "อุปกรณ์ในที่เดียวกัน", "LAN หลายแห่งเข้าด้วยกัน"],
              ["เทคโนโลยี", "Ethernet และ Wi-Fi", "Fiber และดาวเทียม"],
              ["ตัวอย่าง", "เครือข่ายในสำนักงาน", "สองสาขาต่างเมือง และ internet ซึ่งเป็น WAN ที่ใหญ่ที่สุด"],
            ]}
          />
          <p>ข้อมูลใน WAN เดินทางไกลกว่าและผ่านอุปกรณ์มากกว่า จึงมักช้ากว่า LAN</p>
        </>
      ),
    },
    {
      id: "topology",
      title: "รูปแบบการต่อ (topology)",
      body: (
        <>
          <p>Topology คือผังว่า node ต่อกันอย่างไร มีสองมุม</p>
          <DefinitionGrid
            items={[
              { term: "Physical", description: "สายและอุปกรณ์วางจริงอย่างไร" },
              { term: "Logical", description: "ข้อมูลเดินทางอย่างไร อาจไม่ตรงกับผังสายจริง" },
            ]}
          />
          <p>เลือกแบบแล้วลองกดให้พัง ดูว่าใครยังคุยกันได้</p>
          <TopologyExplorer />
          <p>
            Partial mesh เป็นทางสายกลาง แต่ละเครื่องต่อกับเครื่องอื่นอย่างน้อยสองเครื่อง
            ได้ทางสำรองโดยไม่ต้องลากสายครบทุกคู่
          </p>
          <Note title="แนวคิดนี้กลับมาอีกบน AWS">
            สิ่งที่พังแล้วล่มทั้งระบบเรียกว่า single point of failure บน AWS จึงแนะนำให้วางระบบอย่างน้อยสอง
            AZ ด้วยเหตุผลเดียวกับที่ mesh ทนกว่า star
          </Note>
        </>
      ),
    },
    {
      id: "vpc",
      title: "VPC คือเครือข่ายแบบ logical",
      body: (
        <>
          <p>
            Amazon VPC เป็นเครือข่ายเสมือนที่เรากำหนดเองบน AWS ไม่มีสายหรือ switch ให้เห็น
            แต่หน้าที่ของแต่ละส่วนเทียบกับ LAN ได้
          </p>
          <DataTable
            caption="เทียบเครือข่ายทั่วไปกับ AWS"
            head={["เครือข่ายทั่วไป", "บน AWS"]}
            rows={[
              ["เครือข่ายที่แยกเป็นของตัวเอง", "Amazon VPC"],
              ["ส่วนย่อยของเครือข่าย", "Subnet"],
              ["Router", "Route table"],
              ["Firewall", "Security group และ network ACL"],
              ["Server", "EC2 instance"],
            ]}
          />
          <FlowFigure
            nodes={[
              { name: "VPC ใน Oregon", detail: "us-west-2" },
              { name: "VPC peering", detail: "เส้นทางส่วนตัว" },
              { name: "VPC ใน N. Virginia", detail: "us-east-1" },
            ]}
            caption="VPC สองวงคุยกันได้ผ่าน peering คล้าย WAN ขององค์กร โดยช่วง IP ของทั้งสองวงต้องไม่ทับกัน"
          />
        </>
      ),
    },
    {
      id: "models",
      title: "Client-server กับ peer-to-peer",
      body: (
        <>
          <DataTable
            caption="เทียบสองโมเดล"
            head={["", "Client-server", "Peer-to-peer"]}
            rows={[
              ["ข้อมูลอยู่ที่", "Server กลาง", "กระจายในทุกเครื่อง"],
              ["ใครดูแล", "ผู้ดูแลส่วนกลาง", "แต่ละเครื่องดูแลและสำรองเอง"],
              ["ถ้าเครื่องหนึ่งล่ม", "Server ล่ม ทุกคนใช้บริการนั้นไม่ได้", "เครื่องอื่นยังทำงานต่อได้"],
              ["เหมาะกับ", "องค์กรที่ต้องคุมสิทธิ์และความปลอดภัย", "กลุ่มเล็กที่ไม่เข้มเรื่องความปลอดภัย"],
              ["ตัวอย่าง", "File server, print server, เว็บทั่วไป", "แชร์ไฟล์ระหว่างเครื่องโดยตรง"],
            ]}
          />
        </>
      ),
    },
    {
      id: "protocols",
      title: "Protocol สองแบบ",
      body: (
        <>
          <p>
            Protocol คือกติกาว่าข้อมูลมีรูปแบบอย่างไรและส่งอย่างไร สองฝั่งต้องใช้กติกาเดียวกันจึงจะเข้าใจกัน
          </p>
          <DataTable
            caption="เทียบ TCP กับ UDP"
            head={["", "TCP", "UDP"]}
            rows={[
              ["แบบ", "Connection-oriented", "Connectionless"],
              ["เหมือน", "โทรศัพท์ ต้องมีคนรับก่อนจึงคุย", "ส่งไปรษณีย์ ส่งแล้วไม่รู้ว่าถึงไหม"],
              ["รับประกันว่าถึง", "ใช่ หายแล้วส่งใหม่", "ไม่"],
              ["เรียงลำดับ", "ใช่", "ไม่"],
              ["ความเร็ว", "มีงานเพิ่มจึงช้ากว่า", "เบาและเร็วกว่า"],
              ["ใช้กับ", "เว็บ อีเมล โอนไฟล์ SSH", "โทรและวิดีโอคอล เกมออนไลน์ DNS"],
            ]}
          />
          <p>
            <strong>IP</strong> อยู่ใต้ทั้งสองตัว ทำหน้าที่หาทางไปเครื่องปลายทาง ชื่อ TCP/IP
            หมายถึงชุด protocol ทั้งหมดที่ internet ใช้ ซึ่งมี UDP รวมอยู่ด้วย
          </p>
          <Note title="เรื่องสตรีมหนัง">
            สไลด์ยกการดูหนังเป็นตัวอย่างของ UDP และ KC อาจถามแบบนั้น แต่บริการดูหนังย้อนหลังส่วนใหญ่ส่งผ่าน HTTP
            และโหลดล่วงหน้าไว้ก่อน UDP เห็นชัดกว่าในการคุยสด ซึ่งข้อมูลที่มาช้าไม่มีประโยชน์แล้ว
          </Note>
        </>
      ),
    },
    {
      id: "handshake",
      title: "TCP handshake",
      body: (
        <>
          <p>TCP ต้องทำความรู้จักกันก่อนส่งข้อมูล เทียบกับ UDP ที่ส่งเลย</p>
          <SequenceExplorer
            left="เครื่อง A"
            right="เครื่อง B"
            scenarios={[
              {
                name: "เปิด TCP",
                messages: [
                  { from: "left", label: "SYN", detail: "A ขอเริ่มคุย พร้อมบอกเลขลำดับเริ่มต้นของตัวเอง" },
                  { from: "right", label: "SYN/ACK", detail: "B ตอบว่าได้รับแล้ว และส่งเลขลำดับของฝั่ง B มาด้วย" },
                  { from: "left", label: "ACK", detail: "A ยืนยันกลับ การเชื่อมต่อพร้อมใช้ เริ่มส่งข้อมูลได้" },
                ],
              },
              {
                name: "ปิด TCP",
                messages: [
                  { from: "left", label: "FIN", detail: "A บอกว่าส่งครบแล้ว ขอปิด" },
                  { from: "right", label: "FIN/ACK", detail: "B รับทราบและขอปิดฝั่งตัวเองด้วย บางครั้ง B แยกส่ง `ACK` กับ `FIN` เป็นสองข้อความ" },
                  { from: "left", label: "ACK", detail: "A ยืนยัน ปิดเรียบร้อยทั้งสองฝั่ง" },
                ],
              },
              {
                name: "ถูกปฏิเสธ",
                messages: [
                  { from: "left", label: "SYN", detail: "A ขอเริ่มคุยกับ port ที่ไม่มีโปรแกรมรออยู่" },
                  { from: "right", label: "RST", detail: "B ตัดทันที ฝั่ง A มักเห็นข้อความ connection refused" },
                ],
              },
              {
                name: "UDP",
                messages: [
                  { from: "left", label: "ข้อมูล 1", detail: "A ส่งเลย ไม่ถามก่อนว่า B พร้อมไหม" },
                  { from: "left", label: "ข้อมูล 2", detail: "ส่งต่อโดยไม่รอคำตอบ ถ้าชิ้นไหนหาย UDP ไม่ส่งซ้ำให้" },
                  { from: "left", label: "ข้อมูล 3", detail: "ถ้าต้องการความแน่นอน โปรแกรมต้องตรวจเอง" },
                ],
              },
            ]}
          />
          <p>
            ใช้ <code>tcpdump</code> หรือ Wireshark ดูข้อความเหล่านี้ได้จริง ถ้าเห็น SYN ออกไปแล้วเงียบ
            มักเป็น firewall ทิ้ง packet หรือเส้นทางไม่ถูก แต่ถ้าได้ RST แปลว่าไปถึงเครื่องแล้ว
            แต่ port นั้นไม่รับ
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "LAN อยู่ในพื้นที่จำกัด WAN เชื่อม LAN ข้ามพื้นที่ไกล",
    "Star พังที่ switch แล้วล่มทั้งหมด full mesh ทนที่สุดแต่แพงที่สุด",
    "VPC คือเครือข่ายแบบ logical ที่เรากำหนดเองบน AWS",
    "TCP สร้างการเชื่อมต่อและรับประกันการส่ง UDP เร็วกว่าแต่ไม่รับประกัน",
    "TCP เปิดด้วย SYN, SYN/ACK, ACK",
  ],
  selfCheck: [
    {
      question: "เชื่อม 4 เครื่องแบบ full mesh ต้องใช้สายกี่เส้น",
      answer: "6 เส้น คิดจาก n(n-1)/2 คือ 4 × 3 ÷ 2 ยิ่งเครื่องมากสายยิ่งเพิ่มเร็ว",
    },
    {
      question: "โอนไฟล์สัญญากับคุยวิดีโอสด ควรใช้ protocol ไหน",
      answer: "ไฟล์สัญญาใช้ TCP เพราะขาดแม้ชิ้นเดียวไม่ได้ วิดีโอสดใช้ UDP เพราะภาพกระตุกนิดหน่อยยังดีกว่ารอข้อมูลเก่า",
    },
    {
      question: "ส่ง SYN ไปแล้วได้ RST กลับมา ต่างจากไม่ได้อะไรเลยอย่างไร",
      answer: "ได้ RST แปลว่าไปถึงเครื่องแล้วแต่ไม่มีโปรแกรมรอที่ port นั้น ถ้าเงียบ มักโดน firewall ทิ้งหรือไปไม่ถึงเครื่อง",
    },
    {
      question: "File server ขององค์กรล่ม แต่ internet ยังใช้ได้ เป็นข้อจำกัดของโมเดลไหน",
      answer: "Client-server เพราะข้อมูลรวมอยู่ที่เดียว ทุกคนจึงใช้ไฟล์ไม่ได้จนกว่า server จะกลับมา แต่ส่วนอื่นของเครือข่ายไม่กระทบ",
    },
  ],
};
