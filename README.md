# cloud-re-start

เว็บสรุปบทเรียน AWS re/Start เป็นภาษาไทย ไว้อ่านทบทวน มีไดอะแกรมที่กดดูทีละส่วนได้ และคำถามท้ายบทพร้อมเฉลย

- สรุปแยกตาม module และบท เรียงลำดับเดียวกับในคอร์ส
- มีโหมดกลางวันและกลางคืน ครั้งแรกใช้ตามค่าของเครื่อง กดสลับแล้วจะจำไว้
- อ่านได้ทั้งบนคอมพิวเตอร์และมือถือ

## เนื้อหาที่มีแล้ว

| Module | บท |
|---|---|
| Cloud Foundations | Introduction to Computing |
| | Basic Computing Concepts |
| | Development Team Roles |
| | What Is Cloud Computing? |
| | Advantages of Cloud Computing |
| | What Is AWS? |
| | AWS Pricing |
| | AWS Infrastructure Overview |
| | AWS Services and Categories |
| | AWS Shared Responsibility Model |
| | AWS S3 |
| | AWS S3 Demonstration |
| | AWS Elastic Compute |
| | AWS EC2 Demonstration |
| Linux | Introduction to Linux |
| | Linux Command Line |
| | Linux Users and Groups |
| | Editing Files in Linux |
| | Working with the Linux File System |
| | Working with Files in Linux |
| | Managing Linux File Permissions |
| | Working with Linux Commands |
| | Managing Linux Processes |
| | Managing Linux Services |
| | The Bash Shell |
| | Bash Shell Scripting |
| | Linux Software Management |
| | Managing Linux Log Files |
| Networking | Introduction to Networking |
| | Networking Concepts |
| | Internet Protocol |
| | Networking in the AWS Cloud |
| | IP Subnetting |
| | Additional Networking Protocols |
| | Additional Networking Technologies |
| Security | Introduction to Security |
| | Acceptable Use Policy Example |
| | Security Life Cycle - Prevention |
| | Prevention: Network Hardening |
| | Prevention: System Hardening |
| | Prevention: Data Security |
| | Prevention: Public Key Infrastructure |
| | Amazon Certificate Manager (ACM) Demonstration |
| | Prevention: Identity Management |
| | Prevention: AWS Identity and Access Management (IAM) |
| | Detection |
| | AWS CloudTrail |
| | AWS Config |
| | Response |
| | Analysis |
| | AWS Trusted Advisor |
| | Security Best Practices |
| | AWS Compliance Program |
| | AWS Security Resources |

Module อื่นแสดงชื่อไว้ในหน้าแรก แต่ยังไม่มีสรุป

## เริ่มใช้งาน

ต้องมี [Node.js](https://nodejs.org) 20.9 ขึ้นไป

```bash
git clone https://github.com/TroJanBoi/cloud-re-start.git
cd cloud-re-start/app
npm install
npm run dev
```

แล้วเปิด http://localhost:3000

ถ้าใช้ Windows แล้ว PowerShell ขึ้นว่าไม่รู้จัก `npm` ทั้งที่ลง Node ผ่าน fnm ให้รันคำสั่งนี้ก่อน

```powershell
fnm env --shell powershell | Out-String | Invoke-Expression
```

## เทคโนโลยี

Next.js 16 (App Router), React 19, TypeScript และ Tailwind CSS 4

## พัฒนาต่อ

โค้ดทั้งหมดอยู่ใน [`app/`](app) โครงสร้างไฟล์ วิธีเพิ่มบทเรียน และวิธีเริ่ม module ใหม่อยู่ใน [`app/README.md`](app/README.md)

## ที่มาของเนื้อหา

เรียบเรียงใหม่จากบทเรียน AWS re/Start พร้อมคำอธิบายเพิ่มเติม โดยไม่ได้คัดลอกข้อความหรือรูปจากสไลด์ คำถามทบทวนแต่งขึ้นเอง ไม่ใช่ข้อสอบ KC ของคอร์ส

โปรเจกต์นี้ไม่ใช่เอกสารทางการและไม่มีส่วนเกี่ยวข้องกับ Amazon Web Services ลิขสิทธิ์ของบทเรียนต้นฉบับเป็นของ Amazon Web Services, Inc. หรือบริษัทในเครือ
