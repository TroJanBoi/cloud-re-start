# สรุปบทเรียน AWS re/Start

เว็บสรุปบทเรียนภาษาไทย สร้างด้วย Next.js (App Router) และ Tailwind CSS v4

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## โครงสร้าง

- `content/modules.ts` รายการ module เรียงตามลำดับใน Canvas
- `content/<module>/` เนื้อหาของ module ไฟล์ละหนึ่งบท
- `app/[module]/` หน้ารวมบทเรียนของ module
- `app/[module]/[lesson]/` หน้าบทเรียน ใช้ร่วมกันทุกบท
- `components/lesson/` ส่วนประกอบของหน้าบทเรียน เช่น ตาราง สารบัญ คำถามทบทวน
- `components/diagrams/` ไดอะแกรม
- `components/module/` รายการบทเรียนในหน้า module
- `components/home/`, `components/layout/` หน้าแรก และ header/footer
- `app/globals.css` สีของโหมดกลางวันและกลางคืน

## เพิ่มบทเรียน

1. สร้างไฟล์ใน `content/<module>/` ที่ export `Lesson` (ดู type ใน `content/types.ts`)
2. เพิ่มลงใน `lessons` ของ `content/<module>/index.ts`

## เริ่ม module ใหม่

1. สร้าง `content/<module>/index.ts` ที่ export `CourseModule` (ดูตัวอย่างจาก `cloud-foundations`)
2. ใน `content/modules.ts` เปลี่ยน `planned(...)` ของ module นั้นเป็นตัวที่ export มา

หน้าแรก หน้า module สารบัญ และปุ่มบทถัดไปจะอัปเดตเอง
