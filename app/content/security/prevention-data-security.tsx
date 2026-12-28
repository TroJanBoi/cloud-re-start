import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { HashComparer } from "@/components/diagrams/hash-comparer";
import { SequenceExplorer } from "@/components/diagrams/sequence-explorer";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const preventionDataSecurity: Lesson = {
  slug: "prevention-data-security",
  title: "Prevention: Data Security",
  summary: "เข้ารหัสให้อ่านไม่ออก ใช้ hash ให้รู้ว่าถูกแก้ และให้สิทธิ์เฉพาะคนที่ควรได้",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076616",
  sections: [
    {
      id: "states",
      title: "ข้อมูลที่เก็บกับข้อมูลที่กำลังส่ง",
      body: (
        <>
          <DefinitionGrid
            items={[
              { term: "Data at rest", description: "อยู่กับที่ เช่น ในดิสก์ USB หรือ S3 ป้องกันด้วยการเข้ารหัสไฟล์หรือทั้งดิสก์ เช่น BitLocker" },
              { term: "Data in motion", description: "กำลังเดินทางผ่านเครือข่าย บางครั้งเรียก in transit ป้องกันด้วย TLS หรือ IPsec" },
            ]}
          />
          <p>
            ต้องป้องกันทั้งสองช่วง เหมือนขนเงินต้องมีทั้งตู้นิรภัยและรถขนเงิน เข้ารหัสแค่ตอนส่งแล้วดิสก์หาย ข้อมูลก็ยังรั่ว
          </p>
          <p>ถ้าอยากให้ตัวอีเมลถูกเข้ารหัสจนถึงมือผู้รับ ไม่ใช่แค่ระหว่างทาง ใช้ S/MIME หรือ PGP</p>
        </>
      ),
    },
    {
      id: "encryption",
      title: "การเข้ารหัส",
      body: (
        <>
          <p>
            <strong>Cryptography</strong> คือศาสตร์ทั้งหมดของการปกป้องข้อมูล ส่วน <strong>encryption</strong> เป็นส่วนหนึ่ง
            คือใช้วิธีคำนวณที่เรียกว่า cipher ร่วมกับ key เปลี่ยนข้อความให้อ่านไม่ออก คนที่มี key เท่านั้นจึงถอดกลับได้
          </p>
          <SequenceExplorer
            left="John"
            right="Sofía"
            scenarios={[
              {
                name: "Symmetric",
                messages: [
                  { from: "left", label: "ส่ง key ให้ก่อน", detail: "ทั้งสองฝ่ายต้องมี key ดอกเดียวกัน จุดเสี่ยงคือการส่ง key ถ้ามีคนดักได้ก็อ่านได้ทั้งหมด" },
                  { from: "left", label: "ข้อความที่เข้ารหัส", detail: "John ล็อกด้วย key นั้น Sofía เปิดด้วย key ดอกเดียวกัน ทำงานเร็ว เหมาะกับข้อมูลก้อนใหญ่" },
                ],
              },
              {
                name: "Asymmetric",
                messages: [
                  { from: "right", label: "public key", detail: "Sofía มีกุญแจสองดอก แจก public key ให้ใครก็ได้ และเก็บ private key ไว้คนเดียว" },
                  { from: "left", label: "ล็อกด้วย public key", detail: "ใครก็ล็อกได้ แต่เปิดได้ด้วย private key ของ Sofía เท่านั้น ไม่ต้องส่งความลับหากัน แต่คำนวณช้ากว่ามาก" },
                ],
              },
              {
                name: "Hybrid",
                messages: [
                  { from: "right", label: "public key", detail: "Sofía ส่ง public key มาก่อน" },
                  { from: "left", label: "secret key ที่ถูกล็อก", detail: "John สุ่ม secret key ขึ้นมา แล้วล็อกมันด้วย public key ของ Sofía นี่คือส่วน asymmetric" },
                  { from: "left", label: "ข้อความที่ถูกล็อก", detail: "ตัวข้อความล็อกด้วย secret key เพราะเร็วกว่า นี่คือส่วน symmetric" },
                  { from: "right", label: "เปิดได้แล้ว ตอบกลับ", detail: "Sofía ใช้ private key เปิดเอา secret key แล้วใช้มันเปิดข้อความ จากนี้ทั้งคู่ใช้ secret key เดียวกันคุยต่อได้" },
                ],
              },
            ]}
          />
          <DataTable
            caption="เทียบสองแบบ"
            head={["", "Symmetric", "Asymmetric"]}
            rows={[
              ["จำนวน key", "ดอกเดียวใช้ร่วมกัน", "คู่ public และ private"],
              ["ความเร็ว", "เร็ว", "ช้า"],
              ["ขนาด key ที่ใช้กัน", "128 หรือ 256 bit", "RSA 2048 bit ขึ้นไป"],
              ["ข้อระวัง", "ส่ง key ให้ปลอดภัยยาก และ key เยอะเมื่อคนเยอะ", "ต้องแน่ใจว่า public key เป็นของคนนั้นจริง"],
              ["ใช้กับ", "ดิสก์ database และข้อมูลก้อนใหญ่", "ลายเซ็นดิจิทัล ยืนยันตัว และแลก key"],
              ["ตัวอย่าง", "AES, Twofish", "RSA, Diffie-Hellman, ElGamal"],
            ]}
          />
          <p>
            TLS เป็นแบบ hybrid คือใช้ asymmetric ตอนเริ่มเพื่อยืนยันตัวและตกลง key แล้วใช้ symmetric คุยต่อ
            ใน TLS 1.3 ทั้งสองฝั่งช่วยกันคำนวณ key ด้วย Diffie-Hellman แทนการส่ง key ที่ล็อกไว้ไปให้
          </p>
          <Note title="จุดที่สไลด์คลาดเคลื่อน">
            AES ใช้ key ได้สามขนาดคือ 128, 192 และ 256 bit โดย block คงที่ 128 bit ไม่ใช่ key ไม่จำกัดขนาดตามที่เขียนในโน้ต
            และข้อความที่ใช้เป็นตัวอย่างผลเข้ารหัส เช่น <code>SGVsbG8=</code> เป็นแค่ Base64 ของคำว่า Hello
            ใครก็แปลงกลับได้โดยไม่ต้องมี key จึงไม่ใช่การเข้ารหัส
          </Note>
        </>
      ),
    },
    {
      id: "keys",
      title: "เก็บ key ไว้ที่ไหน",
      body: (
        <>
          <p>
            เข้ารหัสดีแค่ไหน ถ้าวาง key ไว้ข้างข้อมูลก็เท่ากับเสียบกุญแจคาตู้ AWS มีบริการดูแล key สองตัว
          </p>
          <DataTable
            caption="AWS KMS กับ AWS CloudHSM"
            head={["", "AWS KMS", "AWS CloudHSM"]}
            rows={[
              ["คืออะไร", "บริการสร้างและคุมการใช้ key", "อุปกรณ์ HSM ที่จองไว้ให้เราใช้เอง"],
              ["ต่อกับบริการอื่น", "ต่อกับบริการ AWS จำนวนมากได้ทันที", "ใช้กับ application ที่เราเขียนต่อเอง"],
              ["คนคุม key", "คุมด้วย key policy และ IAM", "เราคุมผู้ใช้และ key ใน HSM เองทั้งหมด"],
              ["เลือกเมื่อ", "งานทั่วไป", "กฎบังคับว่าต้องมี HSM ของตัวเอง"],
            ]}
          />
          <p>
            <strong>HSM</strong> คืออุปกรณ์เก็บ key ที่ออกแบบให้งัดแงะยากและผ่านมาตรฐาน FIPS
            ทั้งสองบริการใช้ร่วมกันได้ โดยให้ KMS เก็บ key ไว้ใน CloudHSM ของเรา
          </p>
        </>
      ),
    },
    {
      id: "hashing",
      title: "Hash บอกว่าข้อมูลถูกแก้ไหม",
      body: (
        <>
          <p>
            Hash function อ่านข้อมูลแล้วให้ค่าความยาวคงที่ เหมือนลายนิ้วมือของไฟล์ ข้อมูลเดิมได้ค่าเดิมเสมอ
            แก้ไปตัวเดียวค่าก็เปลี่ยนทั้งก้อน และย้อนกลับเป็นข้อมูลเดิมไม่ได้
          </p>
          <HashComparer />
          <DataTable
            caption="Encryption กับ hashing"
            head={["", "Encryption", "Hashing"]}
            rows={[
              ["ย้อนกลับได้ไหม", "ได้ ถ้ามี key", "ไม่ได้"],
              ["ปกป้อง", "Confidentiality", "Integrity"],
              ["ตัวอย่างการใช้", "ส่งข้อมูลลับ", "ตรวจไฟล์ที่โหลดมา"],
            ]}
          />
          <Note title="อย่าใช้ MD5 และ SHA-1 กับเรื่องความปลอดภัย">
            สไลด์ยกสองตัวนี้เป็นตัวอย่าง แต่ปัจจุบันสร้างไฟล์สองไฟล์ที่ได้ค่าเดียวกันได้แล้ว ให้ใช้ SHA-256 ขึ้นไป
            และถ้าคนร้ายแก้ได้ทั้งไฟล์และค่า hash บนเว็บ การเทียบก็ไม่ช่วย ต้องใช้ลายเซ็นดิจิทัลด้วย
          </Note>
        </>
      ),
    },
    {
      id: "permissions",
      title: "ให้สิทธิ์สองแบบ",
      body: (
        <>
          <p>สิทธิ์คือการบอกว่า subject เช่น คนหรือโปรแกรม ทำอะไรกับ object เช่น ไฟล์ ได้บ้าง</p>
          <DetailExplorer
            items={[
              {
                name: "Discretionary (DAC)",
                summary: "ให้สิทธิ์กับตัวบุคคล เจ้าของเป็นคนกำหนด",
                points: [
                  "เก็บไว้ใน access control list หรือ ACL แต่ละบรรทัดเรียกว่า access control entry",
                  "เช่น เจ้าของได้ full control เพื่อนร่วมทีมได้ read",
                  "เข้าใจง่าย แต่คนเยอะแล้วตามแก้ไม่ไหว สิทธิ์ของ Linux ก็เป็นแบบนี้",
                ],
              },
              {
                name: "Role-based (RBAC)",
                summary: "ให้สิทธิ์กับหน้าที่ แล้วให้คนรับหน้าที่นั้น",
                points: [
                  "คนใหม่เข้ามาก็ใส่กลุ่ม ได้สิทธิ์ครบทันที ย้ายงานก็ย้ายกลุ่ม",
                  "เหมาะกับองค์กรที่คนเข้าออกบ่อย",
                  "IAM group และ role ใช้แนวคิดนี้",
                ],
              },
            ]}
          />
          <p>
            โน้ตในสไลด์บอกว่า IAM ใช้ ACL แต่ IAM ให้สิทธิ์ผ่าน policy เป็นหลัก ACL เหลือใช้ในบางบริการเช่น S3
            ซึ่ง AWS แนะนำให้ปิดและใช้ policy แทน
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "ป้องกันข้อมูลทั้งตอนเก็บและตอนส่ง",
    "Symmetric เร็วแต่ส่ง key ยาก, asymmetric ช้าแต่ไม่ต้องแชร์ private key, hybrid เอาข้อดีมารวมกัน",
    "Encryption ปกป้อง confidentiality ส่วน hashing ตรวจ integrity",
    "ให้สิทธิ์ตามหน้าที่ดูแลง่ายกว่าให้รายคน",
  ],
  selfCheck: [
    { question: "จะส่งข้อความลับให้ Sofía ควรใช้กุญแจดอกไหนล็อก", answer: "Public key ของ Sofía เพราะมีแค่ private key ของ Sofía ที่เปิดได้" },
    { question: "ทำไม TLS ไม่ใช้ asymmetric ตลอดการเชื่อมต่อ", answer: "เพราะช้ากว่ามาก จึงใช้แค่ช่วงแรกเพื่อยืนยันตัวและตกลง key แล้วเปลี่ยนไปใช้ symmetric" },
    { question: "มีคนบอกว่าเข้ารหัสรหัสผ่านด้วย Base64 แล้ว ปลอดภัยไหม", answer: "ไม่ปลอดภัย Base64 เป็นแค่การแปลงรูปแบบ ไม่มี key และใครก็แปลงกลับได้" },
    { question: "Hash ของไฟล์ที่โหลดมาไม่ตรงกับหน้าเว็บ ควรทำอะไร", answer: "อย่าเปิดไฟล์ ลบแล้วโหลดใหม่จากแหล่งทางการ ไฟล์อาจเสียระหว่างทางหรือถูกแก้" },
  ],
};
