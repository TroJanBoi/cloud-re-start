import { ComputerExplorer } from "@/components/diagrams/computer-explorer";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const introductionToComputing: Lesson = {
  slug: "introduction-to-computing",
  title: "Introduction to Computing",
  summary:
    "โลกดิจิทัลประกอบด้วยอะไร ข้างในคอมพิวเตอร์มีอะไรบ้าง และแต่ละชิ้นทำหน้าที่อะไร",
  sourceUrl:
    "https://awsrestart.instructure.com/courses/4839/modules/items/3076514",
  sections: [
    {
      id: "digital-world",
      title: "องค์ประกอบของโลกดิจิทัล",
      body: (
        <>
          <p>
            ทุกครั้งที่ซื้อของออนไลน์ ดูวิดีโอ หรือแชตกับเพื่อน
            มีสามส่วนทำงานร่วมกันอยู่เสมอ เทคโนโลยีช่วยให้เราเรียน ทำธุรกรรม
            และติดต่อกันได้โดยไม่ติดข้อจำกัดเรื่องสถานที่และเวลา
          </p>
          <DefinitionGrid
            items={[
              {
                term: "Application",
                description: "โปรแกรมที่เราใช้ทำงาน เช่น เว็บ แอปมือถือ เกม",
              },
              {
                term: "Computer",
                description:
                  "เครื่องที่รันโปรแกรม นับรวมมือถือ แท็บเล็ต eReader และเซิร์ฟเวอร์ด้วย",
              },
              {
                term: "Network",
                description:
                  "ตัวเชื่อมเครื่องเข้าหากัน ทั้งแบบมีสาย ไร้สาย และอินเทอร์เน็ต",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "applications",
      title: "Application คืออะไร",
      body: (
        <>
          <p>
            Application คือโปรแกรมคอมพิวเตอร์
            หรือชุดคำสั่งที่สั่งให้เครื่องทำงานอย่างใดอย่างหนึ่ง
            เขียนขึ้นด้วยภาษาโปรแกรม เช่น Java, Python หรือ C++ คำว่า{" "}
            <strong>software</strong> ก็หมายถึงโปรแกรมเหล่านี้โดยรวม
          </p>
          <p>แบ่งประเภทได้จากสองคำถาม: รันอยู่ที่ไหน และเราเข้าใช้จากอะไร</p>
          <DataTable
            caption="ประเภทของ application"
            head={["ประเภท", "รันที่", "เข้าใช้ผ่าน", "ตัวอย่าง"]}
            rows={[
              ["Web", "Web server หรือ application server", "เบราว์เซอร์", "amazon.com"],
              ["Mobile", "มือถือหรือแท็บเล็ต", "เครื่องนั้นเอง", "แอปธนาคาร"],
              ["Desktop", "คอมพิวเตอร์ตั้งโต๊ะ", "เครื่องนั้นเอง", "โปรแกรมพิมพ์เอกสาร, ตัดต่อวิดีโอ"],
              ["IoT", "อุปกรณ์เฉพาะทางที่ต่ออินเทอร์เน็ต", "อุปกรณ์นั้นเอง", "สมาร์ตวอตช์, ตู้เย็นอัจฉริยะ, GPS ในรถ"],
            ]}
          />
        </>
      ),
    },
    {
      id: "inside-a-computer",
      title: "ข้างในคอมพิวเตอร์",
      body: (
        <>
          <p>
            คอมพิวเตอร์มีสองด้าน <strong>Hardware</strong> คือชิ้นส่วนที่จับต้องได้
            ส่วน <strong>software</strong> คือ OS และ application
            ที่ติดตั้งอยู่บนเครื่อง เลือกชิ้นส่วนบนแผงด้านล่างเพื่อดูหน้าที่ของมัน
          </p>
          <ComputerExplorer
            parts={[
              {
                id: "motherboard",
                name: "Motherboard",
                alias: "system board",
                role: "แผงวงจรหลักที่ยึดและเชื่อมทุกชิ้นส่วนเข้าด้วยกัน",
                facts: [
                  "เป็นแผงวงจรพิมพ์ (PCB)",
                  "เชื่อม CPU, memory, storage, network card, การ์ดจอ และพอร์ตต่าง ๆ ทั้งทางตรงและทางอ้อม",
                ],
              },
              {
                id: "cpu",
                name: "CPU",
                alias: "processor",
                role: "สมองของเครื่อง ทำตามคำสั่งที่ได้รับจาก application และ OS",
                facts: [
                  "คำนวณเลขและตรรกะ ควบคุมการทำงาน และจัดการ input/output",
                  "มีหลาย core ได้ เช่น dual-core ทำงานเหมือนมี CPU สองตัว จึงรันสองงานพร้อมกันได้",
                ],
              },
              {
                id: "memory",
                name: "Memory",
                alias: "RAM",
                role: "ที่พักคำสั่งและข้อมูลที่กำลังใช้งาน เพื่อให้ CPU หยิบใช้ได้เร็ว",
                facts: [
                  "เก็บชั่วคราว ปิดเครื่องแล้วข้อมูลหาย",
                  "วัดขนาดเป็น MB หรือ GB ยิ่งมีมากยิ่งเปิดหลายโปรแกรมพร้อมกันได้ลื่นขึ้น",
                ],
              },
              {
                id: "storage",
                name: "Storage drive",
                alias: "HDD / SSD",
                role: "ที่เก็บโปรแกรม ข้อมูล และเอกสารแบบถาวร",
                facts: [
                  "ปิดเครื่องแล้วข้อมูลยังอยู่ (persistent)",
                  "วัดความเร็วเป็น MB/s หรือ IOPS (จำนวนครั้งที่อ่านเขียนได้ต่อวินาที)",
                ],
              },
              {
                id: "network",
                name: "Network card",
                alias: "network adapter / NIC",
                role: "ตัวเชื่อมคอมพิวเตอร์เข้ากับเครือข่าย",
                facts: [
                  "มีทั้งแบบใช้สาย Ethernet และแบบ Wi-Fi",
                  "วัดความเร็วเป็น Gbps (กิกะบิตต่อวินาที)",
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "memory-vs-storage",
      title: "Memory กับ Storage ต่างกันอย่างไร",
      body: (
        <>
          <p>
            สองอย่างนี้สับสนกันบ่อยเพราะวัดเป็น GB เหมือนกัน จุดตัดสินคือ
            ปิดเครื่องแล้วข้อมูลยังอยู่หรือไม่
          </p>
          <DataTable
            caption="เปรียบเทียบ memory กับ storage"
            head={["", "Memory (RAM)", "Storage drive"]}
            rows={[
              ["เก็บอะไร", "สิ่งที่กำลังใช้อยู่", "ไฟล์ โปรแกรม และเอกสารทั้งหมด"],
              ["เมื่อปิดเครื่อง", "ข้อมูลหาย", "ข้อมูลยังอยู่"],
            ]}
          />
          <h3 className="pt-2 text-xl font-semibold">HDD กับ SSD</h3>
          <DataTable
            caption="เปรียบเทียบ HDD กับ SSD"
            head={["", "HDD", "SSD"]}
            rows={[
              ["วิธีเก็บ", "จานแม่เหล็กหมุน", "Flash memory ไม่มีชิ้นส่วนเคลื่อนไหว"],
              ["ความเร็ว", "ช้ากว่า", "เร็วกว่ามาก"],
              ["ราคา", "ถูกกว่า", "แพงกว่า"],
            ]}
          />
          <Note title="หน่วยที่ควรจำ">
            1 byte = 8 bits เก็บได้หนึ่งตัวอักษร, 1 MB ≈ หนึ่งล้าน bytes, 1 GB ≈
            หนึ่งพันล้าน bytes
          </Note>
        </>
      ),
    },
    {
      id: "networks",
      title: "เครือข่ายคอมพิวเตอร์",
      body: (
        <>
          <p>
            เครือข่ายเชื่อมอุปกรณ์หลายชนิดเข้าด้วยกันเพื่อแบ่งปันข้อมูลและทรัพยากร
            เช่น แอปมือถือที่ดึงข้อมูลจาก web server
            โดยอินเทอร์เน็ตคือเครือข่ายที่ใหญ่ที่สุด
          </p>
          <DefinitionGrid
            items={[
              {
                term: "Wired",
                description: "ต่อเข้า router ด้วยสาย ส่วนใหญ่เป็นสาย Ethernet",
              },
              {
                term: "Wireless",
                description: "ต่อเข้า router ด้วยสัญญาณ Wi-Fi",
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "operating-system",
      title: "Operating system (OS)",
      body: (
        <>
          <p>
            OS จัดการทั้ง hardware และ software ของเครื่อง คอยแบ่ง CPU, memory,
            storage และ network ให้แต่ละ application ใช้ร่วมกันโดยไม่ชนกัน
            และเป็นช่องทางให้เราสั่งงานเครื่อง
          </p>
          <DefinitionGrid
            items={[
              {
                term: "Command line interface",
                description: "สั่งงานด้วยการพิมพ์คำสั่ง",
              },
              {
                term: "Graphical user interface",
                description: "สั่งงานผ่านหน้าต่างและไอคอน OS บางตัวอาจไม่มี",
              },
            ]}
          />
          <p>
            ตัวอย่าง OS ได้แก่ Windows, macOS, Amazon Linux 2, iOS และ Android
            บาง application ใช้ได้เฉพาะบาง OS เท่านั้น
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "โลกดิจิทัลขับเคลื่อนด้วย application, computer และ network",
    "Application คือโปรแกรม หรือชุดคำสั่งที่ทำงานอย่างใดอย่างหนึ่ง",
    "Hardware คือชิ้นส่วนจริง เช่น CPU, memory, storage และ network card",
    "Software คือโปรแกรมที่รันบนเครื่อง ทั้ง OS และ application",
  ],
  selfCheck: [
    {
      question: "ถ้าไฟดับกะทันหัน งานที่ยังไม่ได้บันทึกหายไปเพราะอะไร",
      answer:
        "เพราะงานนั้นยังอยู่ใน memory (RAM) ซึ่งเก็บข้อมูลแค่ตอนมีไฟ เมื่อบันทึกแล้วข้อมูลจึงจะไปอยู่ใน storage ที่เก็บถาวร",
    },
    {
      question: "CPU แบบ dual-core ช่วยให้เครื่องเร็วขึ้นได้อย่างไร",
      answer:
        "มีสอง core ที่ทำงานเหมือน CPU แยกกันสองตัว OS จึงรันสอง application ในเวลาเดียวกันได้",
    },
    {
      question: "งานที่ต้องอ่านเขียนข้อมูลเร็วมากควรเลือก HDD หรือ SSD",
      answer:
        "SSD เพราะใช้ flash memory และไม่มีชิ้นส่วนเคลื่อนไหวจึงเร็วกว่ามาก แลกกับราคาที่สูงกว่า",
    },
    {
      question: "Gbps, IOPS และ GB ใช้วัดอะไร",
      answer:
        "Gbps วัดความเร็ว network card, IOPS วัดจำนวนการอ่านเขียนต่อวินาทีของ storage และ GB วัดขนาดความจุ",
    },
  ],
};
