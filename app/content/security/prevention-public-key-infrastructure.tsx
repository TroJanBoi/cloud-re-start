import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const preventionPublicKeyInfrastructure: Lesson = {
  slug: "prevention-public-key-infrastructure",
  title: "Prevention: Public Key Infrastructure",
  summary: "รู้ได้อย่างไรว่า public key ที่ได้มาเป็นของคนนั้นจริง คำตอบคือ certificate และ CA",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076619",
  sections: [
    {
      id: "trust",
      title: "ปัญหาคือความเชื่อใจ",
      body: (
        <>
          <p>
            Asymmetric encryption มีช่องโหว่อยู่ข้อหนึ่ง ถ้าเว็บปลอมส่ง public key ของตัวเองมาแล้วอ้างว่าเป็นธนาคาร
            เราจะเข้ารหัสอย่างดีแล้วส่งรหัสผ่านให้คนร้าย
          </p>
          <p>
            <strong>Public key infrastructure (PKI)</strong> คือระบบที่แก้เรื่องนี้ มีคนกลางที่ทุกฝ่ายเชื่อถือ
            ออกเอกสารรับรองว่า key นี้เป็นของใคร ได้ทั้ง confidentiality, integrity, authenticity และ non-repudiation
          </p>
          <p>
            <strong>Non-repudiation</strong> คือปฏิเสธภายหลังไม่ได้ว่าไม่ได้เป็นคนเซ็น เพราะมีแค่เจ้าของที่ถือ private key
          </p>
        </>
      ),
    },
    {
      id: "components",
      title: "ใครทำหน้าที่อะไร",
      body: (
        <>
          <p>เทียบกับการทำบัตรประชาชนจะเห็นภาพง่ายที่สุด</p>
          <DataTable
            caption="ส่วนประกอบของ PKI"
            head={["ส่วน", "หน้าที่", "เทียบกับ"]}
            rows={[
              ["Entity", "คนหรือเครื่องที่ขอ certificate", "ประชาชน"],
              ["Registration authority (RA)", "ตรวจว่าผู้ขอเป็นตัวจริง", "เจ้าหน้าที่ที่ตรวจหลักฐาน"],
              ["Certificate authority (CA)", "เซ็นและออก certificate", "หน่วยงานที่ออกบัตร"],
              ["Certificate", "บอกว่า public key นี้เป็นของใคร ใครรับรอง ใช้ได้ถึงเมื่อไร", "บัตรประชาชน"],
              ["Certificate template", "แบบฟอร์มว่า certificate แต่ละชนิดมีอะไร", "แบบฟอร์มบัตร"],
              ["Revocation list", "รายการที่ถูกยกเลิกก่อนหมดอายุ", "รายการบัตรหาย"],
            ]}
          />
          <FlowFigure
            nodes={[
              { name: "Entity", detail: "ส่งคำขอ" },
              { name: "RA", detail: "ตรวจตัวตน" },
              { name: "CA", detail: "เซ็น certificate" },
              { name: "Entity", detail: "ติดตั้งและใช้งาน" },
            ]}
            caption="เส้นทางของการขอ certificate"
          />
        </>
      ),
    },
    {
      id: "ca",
      title: "Root CA และ subordinate CA",
      body: (
        <>
          <p>
            Browser และระบบปฏิบัติการมีรายชื่อ root CA ที่เชื่อถืออยู่แล้ว root เซ็นรับรอง subordinate CA
            แล้ว subordinate CA จึงออก certificate ให้เว็บ เรียกสายนี้ว่า <strong>chain of trust</strong>
          </p>
          <FlowFigure
            nodes={[
              { name: "Root CA", detail: "เก็บแบบ offline ใช้เซ็นแค่ CA ลูก" },
              { name: "Subordinate CA", detail: "ออก certificate ทุกวัน" },
              { name: "Certificate ของเว็บ", detail: "ติดตั้งบน server" },
            ]}
            caption="Browser ไล่ตรวจย้อนจากเว็บขึ้นไปจนเจอ root ที่เชื่อถือ"
          />
          <p>
            Root ต้องเก็บแยกเพราะถ้า key ของ root หลุด ทุกอย่างที่อยู่ใต้มันเชื่อไม่ได้หมด
            ถ้า subordinate CA มีปัญหา ยกเลิกแค่ตัวนั้นแล้วสร้างใหม่ได้
          </p>
          <DataTable
            caption="CA ภายในกับภายนอก"
            head={["", "Internal CA", "External CA"]}
            rows={[
              ["ดูแลโดย", "องค์กรเอง", "บริษัทภายนอก"],
              ["ใครเชื่อถือ", "เฉพาะเครื่องที่ติดตั้ง root ขององค์กร", "Browser ทั่วไป"],
              ["งานดูแล", "มาก", "น้อย"],
              ["เหมาะกับ", "ระบบที่ใช้ภายใน", "เว็บที่เปิดให้คนทั่วไป"],
            ]}
          />
          <p>
            สไลด์บอกว่า internal CA ไม่มีค่าใช้จ่าย หมายถึงไม่ต้องซื้อ certificate ทีละใบ
            แต่ยังมีค่าเครื่องและค่าคนดูแล บริการ AWS Private CA ก็คิดเงิน
          </p>
        </>
      ),
    },
    {
      id: "certificates",
      title: "Certificate ใช้ทำอะไร",
      body: (
        <>
          <DetailExplorer
            items={[
              {
                name: "SSL/TLS",
                summary: "ยืนยันว่าเว็บเป็นตัวจริงและเปิดการเชื่อมต่อแบบเข้ารหัส",
                points: [
                  "ใช้กับหน้า login การจ่ายเงิน และการส่งข้อมูลทุกชนิด",
                  "เว็บที่มีแม่กุญแจแปลว่าคุยแบบเข้ารหัสกับเจ้าของ domain นั้น ไม่ได้แปลว่าเจ้าของ domain เป็นคนดี",
                ],
              },
              {
                name: "Code signing",
                summary: "ยืนยันว่าโปรแกรมมาจากใคร และไม่ถูกแก้หลังเซ็น",
                points: [
                  "ผู้เขียนเซ็นด้วย private key",
                  "ผู้ใช้ตรวจด้วย public key ใน certificate",
                  "กลับกันกับการเข้ารหัส ซึ่งล็อกด้วย public key และเปิดด้วย private key",
                ],
              },
              {
                name: "Self-signed",
                summary: "เซ็นรับรองตัวเอง ไม่มีคนกลาง",
                points: [
                  "เข้ารหัสได้เหมือนกัน แต่ browser จะเตือนเพราะไม่มีใครยืนยัน",
                  "ใช้ได้กับเครื่องทดสอบ ไม่ควรใช้กับเว็บจริง",
                ],
              },
            ]}
          />
        </>
      ),
    },
    {
      id: "obtain",
      title: "ขอ certificate อย่างไร",
      body: (
        <>
          <StepList
            steps={[
              { title: "สร้างคู่ key และ CSR", detail: "CSR หรือ certificate signing request มี public key, ชื่อ domain และข้อมูลองค์กร ทำด้วย OpenSSL ได้" },
              { title: "ส่ง CSR ให้ CA", detail: "ส่งไปแค่ CSR ห้ามส่ง private key ให้ใคร" },
              { title: "CA ตรวจ", detail: "อย่างน้อยต้องพิสูจน์ว่าเราคุม domain นั้นจริง" },
              { title: "รับ certificate แล้วติดตั้ง", detail: "ลงบน server คู่กับ private key และจดวันหมดอายุ" },
            ]}
          />
          <p>
            Private key ควรเก็บในที่ที่คัดลอกออกยาก เช่น smart card, ชิป TPM หรือ HSM
          </p>
          <p>
            <strong>AWS Certificate Manager (ACM)</strong> ทำขั้นตอนเหล่านี้ให้ รวมถึงต่ออายุ ดูตัวอย่างจริงในบทถัดไป
          </p>
        </>
      ),
    },
    {
      id: "revocation",
      title: "หมดอายุกับถูกยกเลิก",
      body: (
        <>
          <p>
            ทุก certificate มีวันหมดอายุ และยกเลิกก่อนเวลาได้ เช่น private key หลุด เลิกใช้ domain หรือมีใบใหม่มาแทน
          </p>
          <DataTable
            caption="วิธีตรวจว่าถูกยกเลิกหรือไม่"
            head={["วิธี", "ทำงานอย่างไร", "ข้อควรรู้"]}
            rows={[
              ["CRL", "CA ประกาศรายการที่ยกเลิก ให้โหลดไปตรวจเอง", "รายการยาว และต้องเข้าถึงได้ตลอด"],
              ["OCSP", "ถามทีละใบว่ายังใช้ได้ไหม", "เบากว่า แต่ต้องพึ่ง server ที่ตอบคำถาม"],
            ]}
          />
          <Note title="หมดอายุไม่ได้แปลว่าอยู่ใน CRL">
            สไลด์รวมสองเรื่องเข้าด้วยกัน จริง ๆ แล้วการหมดอายุดูจากวันที่ในใบได้เลย ส่วน CRL มีไว้สำหรับใบที่ถูกยกเลิกก่อนถึงวันนั้น
          </Note>
        </>
      ),
    },
  ],
  takeaways: [
    "PKI ทำให้เชื่อได้ว่า public key เป็นของใคร",
    "RA ตรวจตัวตน CA เซ็นและออก certificate",
    "Root CA เก็บแบบ offline แล้วให้ subordinate CA ออก certificate แทน",
    "ใบที่ถูกยกเลิกตรวจได้ด้วย CRL หรือ OCSP",
  ],
  selfCheck: [
    { question: "ทำไม browser เตือนเมื่อเจอ self-signed certificate ทั้งที่เข้ารหัสได้", answer: "เพราะไม่มีคนกลางยืนยันว่าเจ้าของเป็นใคร เราอาจคุยแบบเข้ารหัสอยู่กับคนร้ายก็ได้" },
    { question: "Private key ของเว็บหลุด แต่ certificate ยังไม่หมดอายุ ต้องทำอะไร", answer: "ขอให้ CA ยกเลิกใบเดิม สร้างคู่ key ใหม่ แล้วขอและติดตั้ง certificate ใหม่" },
    { question: "ระบบภายในที่มีแต่พนักงานใช้ เลือก CA แบบไหนได้", answer: "Internal CA ได้ โดยติดตั้ง root ขององค์กรไว้ในเครื่องพนักงานให้เชื่อถือ" },
    { question: "เซ็นโปรแกรมใช้ key ดอกไหน และตรวจใช้ดอกไหน", answer: "เซ็นด้วย private key ของผู้เขียน และใครก็ตรวจได้ด้วย public key" },
  ],
};
