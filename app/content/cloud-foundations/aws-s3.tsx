import { DetailExplorer } from "@/components/diagrams/detail-explorer";
import { FlowFigure } from "@/components/diagrams/flow-figure";
import { LineAnatomy } from "@/components/diagrams/line-anatomy";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const awsS3: Lesson = {
  slug: "aws-s3",
  title: "AWS S3",
  summary: "ที่เก็บไฟล์ของ AWS ที่เก็บได้แทบไม่จำกัด ทำงานอย่างไร มีแบบไหนบ้าง และคิดเงินอย่างไร",
  sourceUrl:
    "https://awsrestart.instructure.com/courses/4839/modules/items/3076534",
  sections: [
    {
      id: "basics",
      title: "Bucket, object และ key",
      body: (
        <>
          <p>
            Amazon Simple Storage Service (Amazon S3) เก็บข้อมูลแบบ{" "}
            <strong>object storage</strong> โดยไม่ต้องดูแลเครื่องหรือกำหนดขนาดล่วงหน้า
          </p>
          <DefinitionGrid
            items={[
              {
                term: "Bucket",
                description: "ที่ใส่ object ตั้งอยู่ใน Region ที่เลือก และชื่อต้องไม่ซ้ำกับของใครในโลก",
              },
              {
                term: "Object",
                description: "ไฟล์หนึ่งไฟล์พร้อม metadata เช่น ชนิดไฟล์และวันที่แก้ไข",
              },
              {
                term: "Key",
                description: "ชื่อเต็มของ object ใน bucket เช่น trip/beach.jpg",
              },
            ]}
          />
          <p>
            จะเก็บกี่ object ก็ได้ บทเรียนระบุว่า object หนึ่งใหญ่ได้ถึง 5 TB
            แต่ AWS ขยายเป็น 50 TB แล้วในเดือนธันวาคม 2025
          </p>
          <Note title="ต่างจากดิสก์ในเครื่องอย่างไร">
            แก้แค่บางส่วนของ object ไม่ได้ ถ้าแก้คำเดียวในไฟล์ ต้องอัปโหลดใหม่ทั้งไฟล์
            S3 จึงเหมาะกับไฟล์ที่เขียนครั้งเดียวอ่านหลายครั้ง
            ไม่เหมาะเป็นดิสก์ของฐานข้อมูล ซึ่งควรใช้ EBS
          </Note>
        </>
      ),
    },
    {
      id: "url",
      title: "URL ของ object",
      body: (
        <>
          <p>ทุก object มี URL ของตัวเอง ประกอบจากชื่อ bucket, Region และ key</p>
          <LineAnatomy
            parts={[
              { text: "https://" },
              { text: "my-photos", label: "ชื่อ bucket" },
              { text: ".s3." },
              { text: "ap-southeast-7", label: "รหัส Region" },
              { text: ".amazonaws.com/" },
              { text: "trip/beach.jpg", label: "object key" },
            ]}
            caption="ชื่อ bucket และไฟล์ในภาพเป็นตัวอย่างสมมติ"
          />
          <p>
            เพราะชื่อ bucket อยู่ใน URL จึงต้องไม่ซ้ำกันทั้งโลก
            และใช้ได้แค่ตัวพิมพ์เล็ก ตัวเลข ขีดกลาง และจุด
          </p>
          <p>
            ในบทเรียนจะเห็น URL อีกแบบที่ชื่อ bucket อยู่หลังชื่อโดเมน
            (path-style) ซึ่งเป็นรูปแบบเก่า ปัจจุบัน AWS
            แนะนำแบบในภาพที่ชื่อ bucket อยู่ข้างหน้า
          </p>
          <Note title="มี URL ไม่ได้แปลว่าเปิดได้">
            Object เป็น private ตั้งแต่แรก คนอื่นที่รู้ URL จะเปิดไม่ได้
            จนกว่าเราจะให้สิทธิ์
          </Note>
        </>
      ),
    },
    {
      id: "durability",
      title: "ทำไมข้อมูลแทบไม่หาย",
      body: (
        <>
          <FlowFigure
            nodes={[
              { name: "อัปโหลดไฟล์", detail: "ส่งครั้งเดียว" },
              { name: "Amazon S3", detail: "เก็บซ้ำให้เอง" },
              { name: "อย่างน้อย 3 AZ", detail: "ในทุก class ยกเว้นแบบ One Zone" },
            ]}
            caption="ออกแบบให้ข้อมูลยังอยู่แม้สถานที่เก็บเสียพร้อมกันสองแห่ง"
          />
          <DataTable
            caption="durability กับ availability"
            head={["", "ถามว่า", "S3 Standard ออกแบบไว้ที่"]}
            rows={[
              ["Durability", "ข้อมูลจะหายไหม", "99.999999999% (11 nines) ต่อปี"],
              ["Availability", "ตอนนี้เปิดได้ไหม", "99.99% ต่อปี"],
            ]}
          />
          <p>
            11 nines หมายความว่า ถ้าเก็บ 10 ล้าน object
            โดยเฉลี่ยจะหายหนึ่ง object ในทุก 10,000 ปี ส่วน availability 99.99%
            คือเปิดไม่ได้รวมกันราว 53 นาทีต่อปี โดยที่ข้อมูลยังอยู่ครบ
          </p>
          <Note title="ยังต้องระวังมือตัวเอง">
            การเก็บซ้ำป้องกันเครื่องเสีย แต่ไม่ป้องกันการลบผิด
            ถ้ากลัวลบหรือเขียนทับ ให้เปิด versioning
          </Note>
        </>
      ),
    },
    {
      id: "storage-classes",
      title: "Storage class เลือกตามความถี่ที่เปิดใช้",
      body: (
        <>
          <p>
            ทุกแบบออกแบบ durability ไว้เท่ากัน ต่างกันที่ค่าเก็บ ค่านำออกมาใช้
            และเวลาที่ต้องรอ โดยทั่วไปยิ่งค่าเก็บถูก ยิ่งแพงหรือช้าตอนนำออก
          </p>
          <DetailExplorer
            items={[
              {
                name: "Standard",
                summary: "ข้อมูลที่ใช้บ่อย และเป็นค่าเริ่มต้น",
                points: ["ไม่มีค่านำข้อมูลออกมาใช้", "เช่น รูปในเว็บ ไฟล์ของ app ข้อมูลที่กำลังวิเคราะห์"],
              },
              {
                name: "Intelligent-Tiering",
                summary: "ไม่แน่ใจว่าจะใช้บ่อยแค่ไหน",
                points: [
                  "ไม่ถูกเปิด 30 วันติดกันจะย้ายไปชั้นที่ถูกกว่า เปิดเมื่อไรก็ย้ายกลับ",
                  "มีค่าติดตามต่อ object เล็กน้อย แต่ไม่มีค่านำออกมาใช้",
                ],
              },
              {
                name: "Standard-IA",
                summary: "นาน ๆ ใช้ที แต่ต้องได้ทันที",
                points: [
                  "ค่าเก็บถูกลง แต่คิดค่านำออกต่อ GB",
                  "คิดค่าเก็บขั้นต่ำ 30 วัน",
                  "เช่น ไฟล์สำรอง และข้อมูลไว้กู้ระบบ",
                ],
              },
              {
                name: "One Zone-IA",
                summary: "เหมือน Standard-IA แต่เก็บใน AZ เดียว",
                points: [
                  "ถูกกว่า Standard-IA แต่ถ้า AZ นั้นถูกทำลาย ข้อมูลจะหาย",
                  "ใช้กับของที่สร้างใหม่ได้ เช่น รูปย่อ หรือสำเนาที่สอง",
                ],
              },
              {
                name: "Glacier",
                summary: "เก็บถาวร รอได้",
                points: [
                  "ที่บทเรียนเรียก S3 Glacier ตอนนี้ชื่อ S3 Glacier Flexible Retrieval ใช้เวลานำออกตั้งแต่ไม่กี่นาทีถึงหลายชั่วโมง",
                  "มี S3 Glacier Instant Retrieval เพิ่มมา สำหรับของเก็บถาวรที่ต้องเปิดได้ทันที",
                ],
              },
              {
                name: "Glacier Deep Archive",
                summary: "ค่าเก็บถูกที่สุด เปิดปีละครั้งสองครั้ง",
                points: [
                  "นำออกมาได้ภายใน 12 ชั่วโมงด้วยการเรียกแบบมาตรฐาน",
                  "ใช้แทนเทปสำรองข้อมูล เช่น เอกสารที่กฎหมายให้เก็บ 7 ถึง 10 ปี",
                ],
              },
            ]}
          />
          <p>
            เลือกได้เป็นราย object และตั้ง <strong>lifecycle rule</strong>{" "}
            ให้ย้ายเองได้ เช่น ครบ 30 วันย้ายไป Standard-IA ครบ 1 ปีย้ายไป Glacier
            และครบ 7 ปีลบทิ้ง
          </p>
        </>
      ),
    },
    {
      id: "access",
      title: "เข้าถึงได้หลายทาง",
      body: (
        <>
          <p>
            ใช้ Management Console, AWS CLI หรือ SDK ได้เหมือนบริการอื่น
            และเรียกตรงผ่าน REST endpoint ด้วย HTTP หรือ HTTPS ก็ได้
            จึงให้เบราว์เซอร์ของผู้ใช้โหลดรูปจาก S3 ได้เลย ไม่ต้องผ่านเซิร์ฟเวอร์ของเรา
          </p>
        </>
      ),
    },
    {
      id: "use-cases",
      title: "ใช้ทำอะไรได้บ้าง",
      body: (
        <DataTable
          caption="ตัวอย่างการใช้ Amazon S3"
          head={["งาน", "ทำไมถึงเหมาะ"]}
          rows={[
            ["เก็บไฟล์ของ application", "ทุกเครื่องเห็นไฟล์ชุดเดียวกัน เพิ่มลดเครื่องแล้วไฟล์ไม่หาย"],
            ["Static website", "วาง HTML, CSS, JavaScript แล้วเปิดเป็นเว็บได้ ไม่ต้องมี web server"],
            ["สำรองข้อมูลและกู้ระบบ", "Durability สูง และคัดลอกไปอีก Region อัตโนมัติได้"],
            ["พักข้อมูลสำหรับ big data", "รับข้อมูลปริมาณมาก แล้วให้เครื่องมือวิเคราะห์มาอ่าน"],
          ]}
        />
      ),
    },
    {
      id: "pricing",
      title: "คิดเงินจากอะไร",
      body: (
        <>
          <DataTable
            caption="ค่าใช้จ่ายของ Amazon S3"
            head={["รายการ", "คิดอย่างไร"]}
            rows={[
              ["พื้นที่เก็บ", "ต่อ GB ต่อเดือน ราคาตาม storage class และ Region"],
              ["Request", "ตามจำนวนครั้ง โดย PUT, COPY, POST, LIST มีราคาคนละอัตรากับ GET"],
              ["ข้อมูลขาออก", "ต่อ GB เมื่อออกนอก Region หรือออกอินเทอร์เน็ต"],
              ["ข้อมูลขาเข้า", "ไม่คิด"],
              ["ส่งไป EC2 ใน Region เดียวกัน หรือไป CloudFront", "ไม่คิด"],
            ]}
          />
          <p>
            <strong>GET</strong> คืออ่าน object ต้องมีสิทธิ์อ่าน{" "}
            <strong>PUT</strong> คืออัปโหลด ต้องมีสิทธิ์เขียน ส่วน{" "}
            <strong>COPY</strong> คือทำสำเนาของ object ที่มีอยู่แล้ว
          </p>
          <Note title="ประเมินค่าใช้จ่ายด้วย 4 คำถาม">
            ใช้ class ไหน เก็บกี่ GB ถูกเรียกกี่ครั้ง และส่งออกกี่ GB
          </Note>
        </>
      ),
    },
  ],
  takeaways: [
    "S3 เก็บข้อมูลเป็น object ใน bucket โดย AWS ดูแลเครื่องให้ทั้งหมด",
    "ชื่อ bucket ต้องไม่ซ้ำกันทั้งโลก เพราะเป็นส่วนหนึ่งของ URL",
    "Durability 11 nines คือโอกาสหายต่ำมาก ส่วน availability คือเปิดได้ทันทีแค่ไหน",
    "เลือก storage class ตามความถี่ที่ใช้และเวลาที่รอได้",
    "จ่ายค่าเก็บ ค่า request และค่าข้อมูลขาออก ส่วนขาเข้าไม่คิดเงิน",
  ],
  selfCheck: [
    {
      question: "รูปย่อที่สร้างใหม่จากรูปต้นฉบับได้ และนาน ๆ มีคนเปิดที ควรใช้ class ไหน",
      answer: "One Zone-IA เพราะถูกกว่า และถึงข้อมูลหายก็สร้างใหม่ได้",
    },
    {
      question: "ไฟล์สำรองเปิดใช้ปีละครั้ง แต่เมื่อต้องใช้ต้องได้ทันที ทำไมไม่ควรเก็บใน Deep Archive",
      answer: "เพราะ Deep Archive ต้องรอเป็นชั่วโมง ควรใช้ Standard-IA หรือ Glacier Instant Retrieval",
    },
    {
      question: "ข้อมูลใน S3 ยังอยู่ครบแต่เปิดไม่ได้อยู่ 5 นาที กระทบ durability หรือ availability",
      answer: "Availability เพราะข้อมูลไม่หาย แค่เข้าถึงไม่ได้ชั่วคราว",
    },
    {
      question: "ตั้งชื่อ bucket ว่า test แล้วสร้างไม่ได้ เพราะอะไร",
      answer: "ชื่อนี้มีคนใช้ไปแล้ว ชื่อ bucket ต้องไม่ซ้ำกับของทุกบัญชี",
    },
  ],
};
