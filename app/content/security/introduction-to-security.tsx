import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const introductionToSecurity: Lesson = {
  slug: "introduction-to-security",
  title: "Introduction to Security",
  summary: "ปกป้องอะไร จากใคร และด้วยวิธีไหน เริ่มจาก CIA triad ไปจนถึงวงจรความปลอดภัย 4 ขั้น",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076605",
  sections: [
    {
      id: "cia",
      title: "เป้าหมายของ security คือ CIA",
      body: (
        <>
          <p>
            Security คือการปกป้องของมีค่า ทั้งที่จับต้องได้ เช่น คน อาคาร เครื่อง และที่เป็นดิจิทัล เช่น โปรแกรมและข้อมูล
            ส่วน cybersecurity เน้นข้อมูลและระบบ โดยวัดจากสามเรื่องที่เรียกรวมกันว่า CIA triad
          </p>
          <DefinitionGrid
            items={[
              { term: "Confidentiality", description: "คนที่ไม่มีสิทธิ์อ่านไม่ได้ ใช้การยืนยันตัวตนและการเข้ารหัส" },
              { term: "Integrity", description: "ข้อมูลถูกต้อง ไม่ถูกแอบแก้ ตรวจได้ด้วย hashing" },
              { term: "Availability", description: "คนที่มีสิทธิ์เปิดใช้ได้เมื่อต้องการ เตรียมด้วยระบบสำรองและแผนกู้คืน" },
            ]}
          />
          <p>
            ลองนึกถึงแอปธนาคาร ถ้าคนอื่นเห็นยอดเงินคือเสีย confidentiality ถ้ายอดเงินถูกแก้คือเสีย integrity
            และถ้าแอปล่มวันเงินเดือนออกคือเสีย availability
          </p>
        </>
      ),
    },
    {
      id: "terms",
      title: "คำที่ต้องแยกให้ออก",
      body: (
        <>
          <DataTable
            caption="คำศัพท์พื้นฐาน เทียบกับบ้าน"
            head={["คำ", "ความหมาย", "เทียบกับบ้าน"]}
            rows={[
              ["Attacker", "คนที่ตั้งใจทำร้ายระบบ", "ขโมย"],
              ["Vulnerability", "จุดอ่อนที่ถูกใช้โจมตีได้", "หน้าต่างที่ลืมล็อก"],
              ["Threat", "เหตุที่อาจสร้างความเสียหาย", "มีคนจะปีนเข้าทางหน้าต่าง"],
              ["Breach", "โจมตีสำเร็จแล้ว", "ขโมยเข้าบ้านได้"],
              ["Control", "สิ่งที่ลดหรือปิดจุดอ่อน", "กลอนหน้าต่าง"],
            ]}
          />
          <p>
            เราสั่งให้คนร้ายหายไปไม่ได้ แต่ปิด vulnerability ได้ งาน security ส่วนใหญ่จึงเป็นการหาจุดอ่อนแล้วใส่ control
          </p>
        </>
      ),
    },
    {
      id: "threats",
      title: "ภัยที่เจอบ่อย",
      body: (
        <>
          <DetailExplorer
            items={[
              {
                name: "Malware",
                summary: "โปรแกรมที่เขียนมาเพื่อสร้างความเสียหาย",
                points: [
                  { term: "Virus", description: "ทำลายไฟล์และแพร่ไปเครื่องอื่น" },
                  { term: "Spyware", description: "แอบเก็บข้อมูลส่งกลับไปให้คนร้าย" },
                  { term: "Worm", description: "แพร่ตัวเองและกินทรัพยากรจนเครื่องช้า" },
                  { term: "Remote access Trojan", description: "เปิดทางให้คนร้ายควบคุมเครื่องจากไกล ๆ" },
                ],
              },
              {
                name: "Ransomware",
                summary: "ล็อกเครื่องหรือข้อมูลไว้แล้วเรียกค่าไถ่ กระทบ availability",
                points: [
                  "ปัจจุบันหลายกลุ่มขโมยข้อมูลออกไปก่อนล็อก แล้วขู่จะเผยแพร่ จึงกระทบ confidentiality ด้วย",
                  "Backup ที่แยกเก็บและลองกู้แล้วคือทางรอดหลัก",
                ],
              },
              {
                name: "DoS และ DDoS",
                summary: "ส่งคำขอถล่มจนคนใช้จริงเข้าไม่ได้ กระทบ availability",
                points: [
                  { term: "DoS", description: "ยิงจากแหล่งเดียว" },
                  { term: "DDoS", description: "ยิงพร้อมกันจากหลายเครื่อง บล็อกยากกว่า" },
                ],
              },
              {
                name: "Man-in-the-middle",
                summary: "แทรกกลางการสื่อสาร แล้วแอบอ่าน แก้ หรือสวมรอยเป็นอีกฝ่าย",
                points: [
                  "สไลด์จัดว่ากระทบ integrity แต่ถ้าแอบอ่านได้ก็เสีย confidentiality ด้วย",
                  "TLS ป้องกันได้ เพราะทั้งเข้ารหัสและยืนยันตัว server",
                ],
              },
              {
                name: "Phishing",
                summary: "ปลอมเป็นคนหรือบริษัทที่น่าเชื่อถือ เพื่อหลอกเอารหัสผ่านหรือเลขบัตร",
                points: ["มักมาทางอีเมลหรือเว็บที่ทำเลียนแบบ", "สังเกตชื่อ domain และความเร่งรีบที่ผิดปกติ"],
              },
              {
                name: "Social engineering",
                summary: "หลอกคนแทนที่จะเจาะระบบ",
                points: [
                  "ใช้จิตวิทยาให้เหยื่อบอกความลับหรือข้ามขั้นตอนเอง",
                  "Phishing เป็น social engineering แบบหนึ่ง",
                  "ป้องกันด้วยการอบรมและกติกาที่ชัดเจน เครื่องมืออย่างเดียวไม่พอ",
                ],
              },
            ]}
          />
          <Note title="ความเสียหายวัดเป็นเงินได้">
            รายงานปี 2021 ที่สไลด์อ้างถึง ระบุค่าเสียหายเฉลี่ยราว 4.24 ล้านดอลลาร์ต่อครั้ง
            และใช้เวลาเฉลี่ย 287 วันกว่าจะพบและควบคุมได้ ยิ่งรู้ช้ายิ่งแพง
          </Note>
        </>
      ),
    },
    {
      id: "strategy",
      title: "กลยุทธ์ตอบสามคำถาม",
      body: (
        <>
          <DataTable
            caption="สิ่งที่ security strategy ต้องกำหนด"
            head={["คำถาม", "คำตอบ"]}
            rows={[
              ["ทำอะไร", "Security controls"],
              ["ทำเมื่อไร", "Security lifecycle"],
              ["ใครทำ", "Security responsibility ข้อนี้เพิ่มมาเมื่อใช้ cloud"],
            ]}
          />
          <p>
            บน AWS ข้อสุดท้ายตอบด้วย shared responsibility model คือ AWS ดูแลตัว cloud ส่วนเราดูแลสิ่งที่วางไว้ใน cloud
            เช่น ข้อมูลอยู่ประเทศไหน เข้ารหัสหรือยัง และใครเข้าถึงได้
          </p>
        </>
      ),
    },
    {
      id: "controls",
      title: "Control แบ่งได้สองแกน",
      body: (
        <>
          <p>แกนแรกแบ่งตามเวลา คือกันก่อนเกิด จับตอนเกิด และแก้หลังเกิด แกนที่สองแบ่งตามรูปแบบของสิ่งที่ใช้</p>
          <DataTable
            caption="ตัวอย่าง control ในแต่ละช่อง"
            head={["", "Physical", "Administrative", "Technical"]}
            rows={[
              ["Preventive กันก่อนเกิด", "ประตูที่ต้องแตะบัตร", "กฎว่าทุกคนต้องแตะบัตรของตัวเอง", "Firewall และการเข้ารหัส"],
              ["Detective จับให้เจอ", "กล้องวงจรปิด", "ขั้นตอนที่ต้องรายงานเมื่อมีการแก้ระบบ", "Antivirus ที่สแกนตามรอบ"],
              ["Corrective แก้ให้กลับมา", "เครื่องปั่นไฟสำรอง", "แผนให้ธุรกิจเดินต่อ", "Antivirus ที่ลบ malware"],
            ]}
          />
          <p>เริ่มจากคุมการเข้าถึงทางกายภาพ ตั้งกฎ แล้วใช้เครื่องมือบังคับให้เป็นไปตามกฎ</p>
        </>
      ),
    },
    {
      id: "lifecycle",
      title: "วงจร 4 ขั้น",
      body: (
        <>
          <FlowFigure
            nodes={[
              { name: "Prevention", detail: "รู้ว่ามีอะไร หาจุดอ่อน แล้วป้องกัน" },
              { name: "Detection", detail: "เฝ้าดูและแจ้งเตือนเมื่อผิดปกติ" },
              { name: "Response", detail: "หยุดความเสียหายและกู้ระบบ" },
              { name: "Analysis", detail: "หาสาเหตุและปรับกฎ" },
            ]}
            caption="จบ analysis แล้ววนกลับไปปรับ prevention ให้ดีขึ้น"
          />
          <p>
            สามขั้นแรกตรงกับ control แบบ preventive, detective และ corrective ส่วน analysis คือการเรียนรู้จากสิ่งที่เกิดขึ้น
            บทที่เหลือของ module นี้ไล่ตามวงจรนี้ทีละขั้น
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "Security วัดจาก confidentiality, integrity และ availability",
    "Vulnerability คือจุดอ่อน, threat คือเหตุที่อาจเกิด, breach คือเกิดสำเร็จแล้ว",
    "Control มีแบบ preventive, detective และ corrective และเป็นได้ทั้ง physical, administrative และ technical",
    "วงจรคือ prevention, detection, response และ analysis",
  ],
  selfCheck: [
    { question: "เว็บขายของล่มเพราะถูกยิงคำขอถล่ม เสียด้านไหนของ CIA", answer: "Availability เพราะลูกค้าที่มีสิทธิ์ใช้กลับเข้าไม่ได้" },
    { question: "Server ที่ยังไม่ได้ลง patch เป็น threat หรือ vulnerability", answer: "Vulnerability เพราะเป็นจุดอ่อนในระบบ ส่วน threat คือเหตุที่อาจมีคนใช้จุดอ่อนนั้น" },
    { question: "กฎของบริษัทที่ห้ามใช้บัตรพนักงานร่วมกัน เป็น control แบบไหน", answer: "Preventive และ administrative เพราะเป็นกติกาที่กันไว้ก่อนเกิดเหตุ" },
    { question: "ทำไมกลยุทธ์บน cloud ต้องเพิ่มคำถามว่าใครทำ", answer: "เพราะงานแบ่งกันระหว่างผู้ให้บริการกับลูกค้า ถ้าไม่ชัดจะมีช่องที่ต่างฝ่ายต่างคิดว่าอีกฝ่ายดูแล" },
  ],
};
