import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { SequenceExplorer } from "@/components/diagrams/sequence-explorer";
import { DataTable } from "@/components/lesson/data-table";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const preventionIdentityManagement: Lesson = {
  slug: "prevention-identity-management",
  title: "Prevention: Identity Management",
  summary: "พิสูจน์ว่าเป็นใคร ให้ทำได้แค่ไหน และจดไว้ว่าทำอะไร ตั้งแต่รหัสผ่านไปจนถึง SSO",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076622",
  sections: [
    {
      id: "aaa",
      title: "ระบุตัว ยืนยัน ให้สิทธิ์ และจดบันทึก",
      body: (
        <>
          <p>
            Identity management ทำให้คนที่ใช่ได้สิทธิ์ที่พอดีในเวลาที่ควรได้ ในร้านค้า พนักงานเก็บเงินเปิดลิ้นชักได้
            ยามเข้าได้ทุกประตู ส่วนผู้จัดการเข้าได้ทุกที่ หลักคือสิทธิ์ตามหน้าที่
          </p>
          <DataTable
            caption="เทียบกับคนมาติดต่อบริษัท"
            head={["ขั้น", "ความหมาย", "ที่โต๊ะต้อนรับ"]}
            rows={[
              ["Identification", "บอกว่าฉันคือใคร", "แจ้งชื่อและยื่นบัตร"],
              ["Authentication", "พิสูจน์ว่าเป็นคนนั้นจริง", "เทียบรูปในบัตรกับหน้า"],
              ["Authorization", "ทำอะไรได้บ้าง", "โทรถามว่ามีนัดไหม แล้วให้บัตรเข้าเฉพาะชั้น"],
              ["Accounting", "ทำอะไรไปแล้ว", "ลงสมุดเวลาเข้าออก"],
            ]}
          />
          <p>สามอย่างหลังเรียกรวมว่า AAA ถ้านับ identification ด้วยจะเป็น IAAA</p>
        </>
      ),
    },
    {
      id: "factors",
      title: "ปัจจัยในการยืนยันตัว",
      body: (
        <>
          <DetailExplorer
            items={[
              {
                name: "สิ่งที่รู้",
                summary: "Something you know เช่น รหัสผ่าน passphrase และ PIN",
                points: ["ทำง่ายที่สุดแต่อ่อนที่สุด เพราะเดา หลอกถาม และรั่วได้"],
              },
              {
                name: "สิ่งที่มี",
                summary: "Something you have เช่น มือถือ smart card และ USB security key",
                points: [
                  "คนร้ายต้องได้ของจริงไปด้วย จึงใช้เป็นชั้นที่สองได้ดี",
                  "Security key กัน phishing ได้ เพราะตรวจว่าเป็นเว็บจริงก่อนตอบ",
                ],
              },
              {
                name: "สิ่งที่เป็น",
                summary: "Something you are เช่น ลายนิ้วมือ ใบหน้า และม่านตา",
                points: ["พกติดตัวตลอดและลืมไม่ได้", "อุปกรณ์แพงกว่า ต้องแม่น และถ้าข้อมูลรั่วจะเปลี่ยนลายนิ้วมือไม่ได้"],
              },
            ]}
          />
          <p>
            <strong>Multi-factor authentication (MFA)</strong> ต้องใช้ปัจจัยคนละชนิดกัน รหัสผ่านกับ PIN ไม่นับ
            เพราะเป็นสิ่งที่รู้ทั้งคู่ รหัสผ่านกับแอปบนมือถือจึงจะนับ
          </p>
        </>
      ),
    },
    {
      id: "passwords",
      title: "รหัสผ่านและการโจมตี",
      body: (
        <>
          <DataTable
            caption="สองวิธีโจมตีรหัสผ่าน"
            head={["วิธี", "ทำอย่างไร", "ป้องกันอย่างไร"]}
            rows={[
              ["Dictionary attack", "ลองคำที่คนชอบตั้งทีละคำ", "รหัสยาว ห้ามใช้คำที่พบบ่อย และล็อกเมื่อผิดหลายครั้ง"],
              ["Rainbow table", "เอา hash ที่ขโมยมาเทียบกับตารางที่คำนวณไว้แล้ว", "ใส่ salt คือค่าสุ่มของแต่ละคนก่อนทำ hash"],
            ]}
          />
          <p>
            นโยบายที่ดีในสไลด์คืออย่างน้อย 12 ตัว มีตัวใหญ่ ตัวเลข และสัญลักษณ์ หมดอายุใน 45 วัน และห้ามซ้ำ 10 ครั้งล่าสุด
          </p>
          <Note title="คำแนะนำปัจจุบันต่างจากสไลด์">
            NIST SP 800-63B ฉบับล่าสุดเน้นความยาว ถ้าใช้รหัสผ่านอย่างเดียวต้องยาวอย่างน้อย 15 ตัว
            ไม่ให้บังคับผสมตัวอักษรหลายชนิด และไม่ให้บังคับเปลี่ยนตามรอบ ยกเว้นมีหลักฐานว่ารั่ว
            เพราะคนมักเปลี่ยนแค่เลขท้าย ถ้าเจอใน KC ให้ตอบตามสไลด์
          </Note>
          <p>
            <strong>Password manager</strong> ช่วยให้มีรหัสยาวและไม่ซ้ำกันทุกเว็บ โดยจำแค่รหัสหลักดอกเดียว
          </p>
          <p>
            อย่าใช้บัญชีเดียวกันทั้งกลุ่ม เพราะ log จะบอกแค่ว่ากลุ่มเป็นคนทำ หาตัวคนทำจริงไม่ได้ และคนลาออกแล้วยังรู้รหัสอยู่
          </p>
        </>
      ),
    },
    {
      id: "pii",
      title: "ข้อมูลที่ระบุตัวคนได้",
      body: (
        <>
          <p>
            <strong>Personally identifiable information (PII)</strong> คือข้อมูลที่ใช้ระบุตัวคนได้ ทั้งแบบใช้ลำพังหรือรวมกัน เช่น
            ชื่อ วันเกิด เลขบัตรประชาชน อีเมล เบอร์โทร และลายนิ้วมือ
          </p>
          <p>
            ต้องระวังกว่ารหัสผ่านด้วยซ้ำ รหัสรั่วแล้วเปลี่ยนได้ แต่เปลี่ยนวันเกิดหรือลายนิ้วมือไม่ได้
            เก็บเท่าที่ใช้ เข้ารหัส และลบเมื่อหมดความจำเป็น
          </p>
        </>
      ),
    },
    {
      id: "sso",
      title: "SSO และ federation",
      body: (
        <>
          <p>
            <strong>Single sign-on (SSO)</strong> คือ login ครั้งเดียวแล้วเข้าได้หลายระบบ
            ส่วน <strong>federation</strong> คือให้ระบบหนึ่งเชื่อผลการยืนยันตัวจากอีกระบบ เช่น กดเข้าเว็บด้วยบัญชี Google
          </p>
          <SequenceExplorer
            left="ผู้ใช้"
            right="เว็บและ identity provider"
            scenarios={[
              {
                name: "Federation",
                messages: [
                  { from: "left", label: "ขอเข้าเว็บ", detail: "ผู้ใช้กด Sign in with Google เว็บพาไปหน้า login ของ Google" },
                  { from: "left", label: "ยืนยันตัวกับ Google", detail: "รหัสผ่านให้แค่ Google เว็บปลายทางไม่เห็นรหัสเลย" },
                  { from: "right", label: "token", detail: "Google ออก token ที่เซ็นรับรองว่าคนนี้คือใคร" },
                  { from: "left", label: "ส่ง token ให้เว็บ", detail: "เว็บตรวจลายเซ็นของ token ว่ามาจาก Google จริง" },
                  { from: "right", label: "เข้าได้", detail: "ไม่ต้องสมัครหรือใส่รหัสใหม่" },
                ],
              },
            ]}
          />
          <p>
            สไลด์อธิบาย SSO ว่าเป็นการ sync รหัสผ่านระหว่างระบบ แต่ SSO ที่ใช้กันทุกวันนี้ส่ง token ตามมาตรฐานอย่าง SAML หรือ OIDC
            แต่ละระบบจึงไม่ต้องเก็บรหัส
          </p>
        </>
      ),
    },
    {
      id: "aws",
      title: "บริการของ AWS",
      body: (
        <>
          <DataTable
            caption="ใครใช้บริการไหน"
            head={["บริการ", "สำหรับใคร", "ทำอะไร"]}
            rows={[
              ["IAM Identity Center", "พนักงานของเรา", "Login ครั้งเดียว เข้าได้หลาย AWS account และแอปขององค์กร"],
              ["Amazon Cognito", "ลูกค้าที่ใช้แอปของเรา", "สมัคร login และรับสิทธิ์ชั่วคราวไปเรียก AWS"],
              ["AWS IAM", "ทรัพยากรใน account", "กำหนดว่าใครทำอะไรกับอะไรได้"],
            ]}
          />
          <Note title="AWS SSO เปลี่ยนชื่อแล้ว">
            สไลด์ใช้ชื่อ AWS Single Sign-On หรือ AWS SSO ตั้งแต่ปี 2022 ใช้ชื่อว่า AWS IAM Identity Center
          </Note>
          <p>Cognito มีสองส่วนที่ชื่อคล้ายกัน</p>
          <FlowFigure
            nodes={[
              { name: "User pool", detail: "ยืนยันว่าเป็นใคร ได้ token" },
              { name: "Identity pool", detail: "แลก token เป็นสิทธิ์ AWS ชั่วคราว" },
              { name: "AWS service", detail: "เช่น อัปโหลดรูปขึ้น S3" },
            ]}
            caption="User pool ตอบว่าใคร, identity pool ตอบว่าเข้าถึงอะไรใน AWS ได้"
          />
          <p>Identity pool ให้สิทธิ์กับคนที่ยังไม่ login ได้ด้วย ถ้าใช้ต้องจำกัดสิทธิ์ให้น้อยที่สุด</p>
        </>
      ),
    },
  ],
  takeaways: [
    "Authentication ตอบว่าใคร, authorization ตอบว่าทำอะไรได้, accounting ตอบว่าทำอะไรไป",
    "MFA ต้องใช้ปัจจัยคนละชนิด",
    "อย่าใช้บัญชีร่วมกัน และใช้ password manager",
    "Identity Center สำหรับพนักงาน, Cognito สำหรับผู้ใช้แอป",
  ],
  selfCheck: [
    { question: "รหัสผ่านกับคำถามลับ เช่น ชื่อสัตว์เลี้ยง นับเป็น MFA ไหม", answer: "ไม่นับ เพราะเป็นสิ่งที่รู้ทั้งคู่" },
    { question: "Login ผ่านแล้วแต่เปิดหน้ารายงานไม่ได้ ติดที่ขั้นไหน", answer: "Authorization เพราะยืนยันตัวแล้ว แต่ไม่ได้รับสิทธิ์ดูหน้านั้น" },
    { question: "Salt ช่วยกัน rainbow table อย่างไร", answer: "คนสองคนที่ตั้งรหัสเดียวกันจะได้ hash ต่างกัน ตารางที่คำนวณไว้ล่วงหน้าจึงใช้ไม่ได้" },
    { question: "แอปมือถือให้คนทั่วไปสมัครด้วย Facebook แล้วอัปโหลดรูปขึ้น S3 ใช้บริการอะไร", answer: "Amazon Cognito โดย user pool จัดการ login และ identity pool ให้สิทธิ์ชั่วคราวไปเขียน S3" },
  ],
};
