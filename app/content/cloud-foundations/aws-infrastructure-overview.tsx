import { FlowFigure } from "@/components/diagrams/flow-figure";
import { RegionExplorer } from "@/components/diagrams/region-explorer";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const awsInfrastructureOverview: Lesson = {
  slug: "aws-infrastructure-overview",
  title: "AWS Infrastructure Overview",
  summary: "Region, Availability Zone และ edge location ต่างกันอย่างไร และวางระบบอย่างไรให้ไม่ล่มง่าย",
  sourceUrl:
    "https://awsrestart.instructure.com/courses/4839/modules/items/3076528",
  sections: [
    {
      id: "overview",
      title: "โครงสร้างจากใหญ่ไปเล็ก",
      body: (
        <>
          <p>
            บริการทุกอย่างของ AWS รันอยู่บนเครื่องจริงที่กระจายอยู่ทั่วโลก
            รวมเรียกว่า AWS Global Infrastructure
          </p>
          <DataTable
            caption="องค์ประกอบของ AWS Global Infrastructure"
            head={["", "คืออะไร", "ใช้ทำอะไร"]}
            rows={[
              ["Region", "พื้นที่ทางภูมิศาสตร์ เช่น สิงคโปร์", "เลือกว่าระบบและข้อมูลอยู่ประเทศไหน"],
              ["Availability Zone (AZ)", "กลุ่ม data center หนึ่งแห่งขึ้นไปใน Region", "กระจายระบบเพื่อไม่ให้ล่มพร้อมกัน"],
              ["Data center", "อาคารที่มีเครื่องจริง", "เราเลือกเองไม่ได้ AWS จัดการให้"],
              ["Point of presence (PoP)", "จุดเล็ก ๆ ในเมืองใหญ่ทั่วโลก", "ส่งเนื้อหาให้ผู้ใช้จากที่ใกล้ที่สุด"],
            ]}
          />
          <Note title="ตัวเลขเพิ่มขึ้นตลอด">
            ในบทเรียนมีทั้ง 24 Region (สิงหาคม 2020) และ 26 Region กับ 84 AZ
            เมื่อตรวจในเดือนธันวาคม 2026 หน้าเว็บของ AWS ระบุ 40 Region กับ 127 AZ
            และมี Region ในไทยแล้วตั้งแต่มกราคม 2025 รหัส ap-southeast-7
          </Note>
        </>
      ),
    },
    {
      id: "data-centers",
      title: "Data center",
      body: (
        <>
          <p>
            เป็นที่ที่ข้อมูลอยู่และถูกประมวลผลจริง
            หนึ่งแห่งมีเซิร์ฟเวอร์ราว 50,000 ถึง 80,000 เครื่อง
          </p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>
              <strong>ทุกแห่งเปิดใช้งานจริง</strong> ไม่มีแห่งไหนที่ตั้งไว้เฉย ๆ เพื่อสำรอง
            </li>
            <li>
              <strong>ออกแบบโดยคิดว่าของจะเสีย</strong> เมื่อเสีย
              ระบบจะย้าย traffic ออกจากจุดนั้นโดยอัตโนมัติ
            </li>
            <li>
              <strong>ไม่เปิดเผยที่ตั้ง</strong> และจำกัดคนเข้าออก
            </li>
            <li>
              <strong>ใช้อุปกรณ์เครือข่ายที่สั่งทำเอง</strong>{" "}
              จากผู้ผลิตหลายราย จึงไม่ต้องพึ่งเจ้าเดียว
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "availability-zones",
      title: "Availability Zone ช่วยไม่ให้ล่มพร้อมกัน",
      body: (
        <>
          <p>
            แต่ละ AZ แยกอาคาร แยกแหล่งไฟ และแยกเครือข่ายจากกัน
            แต่ต่อถึงกันด้วยสายความเร็วสูงของ AWS เอง
            จึงไกลพอที่น้ำท่วมหรือไฟดับจะไม่โดนพร้อมกัน
            และใกล้พอที่จะส่งข้อมูลหากันได้แทบทันที ลองทำให้บางส่วนล่มดู
          </p>
          <RegionExplorer />
          <p>
            AWS เตรียม AZ ไว้ให้ แต่การวาง application ให้อยู่หลาย AZ
            เป็นหน้าที่ของเรา ถ้าเปิด EC2 เครื่องเดียว
            เครื่องนั้นก็อยู่แค่ AZ เดียว
          </p>
        </>
      ),
    },
    {
      id: "regions",
      title: "Region",
      body: (
        <>
          <p>
            หนึ่ง Region มีอย่างน้อยสอง AZ ตามบทเรียน
            (ปัจจุบัน AWS ออกแบบให้มีอย่างน้อยสาม) แต่ละ Region แยกขาดจากกัน
            ปัญหาใน Region หนึ่งจึงไม่ลามไปที่อื่น
          </p>
          <p>
            <strong>ข้อมูลไม่ออกจาก Region เอง</strong> ถ้าเก็บไฟล์ไว้ที่สิงคโปร์
            ไฟล์จะอยู่ที่สิงคโปร์จนกว่าเราจะสั่งคัดลอกไปที่อื่น
            ข้อดีคือคุมได้ว่าข้อมูลอยู่ประเทศไหน แต่ถ้าอยากมีสำเนาข้ามประเทศต้องตั้งค่าเอง
          </p>
          <Note title="Region ที่จำกัดคนใช้">
            บาง Region เปิดเฉพาะกลุ่ม เช่น AWS GovCloud (US)
            สำหรับหน่วยงานรัฐของสหรัฐฯ และลูกค้าที่ต้องทำตามข้อกำหนดเดียวกัน
          </Note>
        </>
      ),
    },
    {
      id: "choosing-region",
      title: "เลือก Region จาก 4 เรื่อง",
      body: (
        <>
          <DefinitionGrid
            items={[
              {
                term: "กฎหมาย",
                description: "ข้อมูลบางชนิดต้องอยู่ในประเทศที่กำหนด ข้อนี้ต่อรองไม่ได้ จึงดูก่อน",
              },
              {
                term: "ระยะห่างจากผู้ใช้",
                description: "ยิ่งใกล้ latency ยิ่งต่ำ",
              },
              {
                term: "บริการที่มี",
                description: "ไม่ใช่ทุก Region ที่มีครบทุกบริการ โดยเฉพาะ Region ใหม่",
              },
              {
                term: "ราคา",
                description: "เครื่องชนิดเดียวกันในคนละ Region ราคาไม่เท่ากัน",
              },
            ]}
          />
          <p>
            ตัวอย่างเช่น ร้านค้าออนไลน์ที่ลูกค้าอยู่ในไทย เริ่มจากดูว่ากฎหมายบังคับที่เก็บข้อมูลหรือไม่
            แล้วเทียบ Region ไทยกับสิงคโปร์ ถ้าบริการที่ต้องใช้ยังไม่มีใน Region ไทย
            สิงคโปร์ก็เป็นตัวเลือกที่ยังใกล้อยู่
          </p>
        </>
      ),
    },
    {
      id: "points-of-presence",
      title: "Point of presence ส่งเนื้อหาจากที่ใกล้ผู้ใช้",
      body: (
        <>
          <p>
            PoP มีสองแบบคือ <strong>edge location</strong> ซึ่งมีจำนวนมากและอยู่ใกล้ผู้ใช้
            กับ <strong>Regional edge cache</strong> ซึ่งมีน้อยกว่าแต่เก็บของได้มากกว่า
            ใช้กับสองบริการหลัก
          </p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>
              <strong>Amazon CloudFront</strong> เป็น CDN ที่เก็บสำเนาเนื้อหาไว้ใกล้ผู้ใช้
            </li>
            <li>
              <strong>Amazon Route 53</strong> เป็น DNS ที่แปลงชื่อเว็บเป็น IP address
            </li>
          </ul>
          <FlowFigure
            nodes={[
              { name: "ผู้ใช้", detail: "ขอดูรูป" },
              { name: "Edge location", detail: "มีสำเนาก็ส่งให้เลย" },
              { name: "Regional edge cache", detail: "เก็บของที่คนขอไม่บ่อย" },
              { name: "Origin", detail: "ต้นฉบับ เช่น S3 ใน Region" },
            ]}
            caption="ไม่เจอที่จุดไหนก็ถามจุดถัดไป แล้วเก็บสำเนาไว้ให้คนต่อไป"
          />
          <p>
            คนแรกที่ขอรูปอาจรอนานหน่อยเพราะต้องไปเอาจาก origin
            แต่คนถัดไปในเมืองเดียวกันจะได้จาก edge location ทันที
          </p>
        </>
      ),
    },
    {
      id: "features",
      title: "คุณสมบัติที่ได้จากโครงสร้างนี้",
      body: (
        <DataTable
          caption="คุณสมบัติของโครงสร้างพื้นฐาน AWS"
          head={["คำ", "ความหมาย", "ตัวอย่าง"]}
          rows={[
            ["Elastic", "เพิ่มและลดตามความต้องการขณะนั้น", "กลางวัน 10 เครื่อง กลางคืนเหลือ 2"],
            ["Scalable", "โตขึ้นเพื่อรองรับงานที่มากขึ้น", "ผู้ใช้เพิ่มจากพันเป็นล้าน"],
            ["Fault-tolerant", "ทำงานต่อได้แม้บางส่วนเสีย", "AZ หนึ่งล่ม ผู้ใช้ไม่รู้สึก"],
            ["Highly available", "เปิดใช้ได้เกือบตลอดเวลา และหยุดน้อยที่สุด", "เครื่องเสียแล้วกลับมาได้เองในไม่กี่นาที"],
          ]}
        />
      ),
    },
  ],
  takeaways: [
    "Region ประกอบด้วยหลาย AZ และแต่ละ AZ มี data center หนึ่งแห่งขึ้นไป",
    "AZ แยกไฟ เครือข่าย และอาคารกัน จึงควรกระจายระบบไว้มากกว่าหนึ่ง AZ",
    "ข้อมูลไม่ถูกคัดลอกออกนอก Region ถ้าเราไม่สั่ง",
    "เลือก Region จากกฎหมาย ระยะห่างจากผู้ใช้ บริการที่มี และราคา",
    "Edge location และ Regional edge cache เก็บสำเนาเนื้อหาไว้ใกล้ผู้ใช้",
  ],
  selfCheck: [
    {
      question: "เปิด EC2 สองเครื่องใน AZ เดียวกัน ป้องกันอะไรได้และป้องกันอะไรไม่ได้",
      answer: "ป้องกันกรณีเครื่องใดเครื่องหนึ่งเสียได้ แต่ถ้า AZ นั้นล่มจะหายไปทั้งสองเครื่อง",
    },
    {
      question: "Region กับ edge location ต่างกันอย่างไร",
      answer:
        "Region เป็นที่วางระบบและเก็บข้อมูลหลัก ส่วน edge location เก็บสำเนาเนื้อหาไว้ส่งให้ผู้ใช้ใกล้ ๆ",
    },
    {
      question: "โรงพยาบาลมีกฎหมายบังคับให้ข้อมูลผู้ป่วยอยู่ในประเทศ แต่ Region ประเทศอื่นถูกกว่า ควรทำอย่างไร",
      answer: "ยึดกฎหมายก่อน เลือก Region ในประเทศ แล้วค่อยหาทางลดค่าใช้จ่ายอย่างอื่น",
    },
    {
      question: "เก็บไฟล์ไว้ที่ Region โตเกียวแห่งเดียว ถ้าอยากมีสำเนาที่สิงคโปร์ต้องทำอย่างไร",
      answer: "ตั้งค่าคัดลอกข้าม Region เอง เพราะ AWS ไม่ย้ายหรือคัดลอกข้อมูลออกนอก Region ให้",
    },
  ],
};
