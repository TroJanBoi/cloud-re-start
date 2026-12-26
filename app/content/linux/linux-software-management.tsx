import { FlowFigure } from "@/components/diagrams/flow-figure";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const linuxSoftwareManagement: Lesson = {
  slug: "linux-software-management",
  title: "Linux Software Management",
  summary: "ติดตั้ง อัปเดต และถอนโปรแกรมด้วย package manager และดาวน์โหลดไฟล์ด้วย curl กับ wget",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076577",
  sections: [
    {
      id: "package-manager",
      title: "Package manager",
      body: (
        <>
          <p>
            บน Linux เราแทบไม่ต้องเข้าเว็บไปโหลดตัวติดตั้ง แต่สั่ง{" "}
            <strong>package manager</strong> ให้ไปหยิบมาจากคลังกลาง คล้าย app store ที่สั่งด้วยคำสั่ง
          </p>
          <DefinitionGrid
            items={[
              { term: "Package", description: "ไฟล์เดียวที่รวมโปรแกรม เอกสาร และวิธีติดตั้ง" },
              { term: "Repository", description: "คลังที่เก็บ package อาจอยู่บนอินเทอร์เน็ต ในองค์กร หรือในเครื่อง" },
              { term: "Package manager", description: "ตัวติดตั้ง อัปเดต ถอน และจดว่าเครื่องมีอะไรอยู่" },
            ]}
          />
          <FlowFigure
            nodes={[
              { name: "สั่งติดตั้ง", detail: "`yum install httpd`" },
              { name: "ค้นใน repository", detail: "หารุ่นที่เข้ากับเครื่อง" },
              { name: "หาตัวที่ต้องใช้ร่วม", detail: "เรียกว่า dependency" },
              { name: "ติดตั้ง", detail: "ครบในครั้งเดียว" },
            ]}
            caption="ข้อดีใหญ่ที่สุดคือจัดการ dependency ให้"
          />
        </>
      ),
    },
    {
      id: "families",
      title: "สาย Red Hat กับสาย Debian",
      body: (
        <>
          <DataTable
            caption="เครื่องมือของแต่ละสาย"
            head={["", "Red Hat", "Debian"]}
            rows={[
              ["Distro", "RHEL, CentOS, Amazon Linux", "Debian, Ubuntu"],
              ["นามสกุล package", ".rpm", ".deb"],
              ["ตัวจัดการระดับล่าง", "`rpm`", "`dpkg`"],
              ["ตัวที่ใช้จริงทุกวัน", "`yum` หรือ `dnf`", "`apt`"],
            ]}
          />
          <p>
            <code>rpm</code> และ <code>dpkg</code> ติดตั้งไฟล์ที่มีอยู่แล้วและไม่หา
            dependency ให้ จึงมักใช้ผ่าน <code>yum</code> หรือ <code>apt</code> มากกว่า
          </p>
          <Note title="yum หรือ dnf">
            Amazon Linux 2 ในบทเรียนใช้ <code>yum</code> ส่วน Amazon Linux 2023 เปลี่ยนไปใช้{" "}
            <code>dnf</code> ซึ่งใช้คำสั่งย่อยเหมือนกันเกือบหมด และพิมพ์ <code>yum</code>{" "}
            ก็ยังได้เพราะชี้ไปที่ dnf
          </Note>
        </>
      ),
    },
    {
      id: "yum",
      title: "คำสั่ง yum",
      body: (
        <>
          <DataTable
            caption="คำสั่งของ yum เทียบกับ apt"
            head={["อยากทำ", "yum", "apt"]}
            rows={[
              ["ค้นหา", "`yum search nginx`", "`apt search nginx`"],
              ["ติดตั้ง", "`sudo yum install -y zsh`", "`sudo apt install -y zsh`"],
              ["อัปเดตตัวเดียว", "`sudo yum update zsh`", "`sudo apt install --only-upgrade zsh`"],
              ["อัปเดตทั้งหมด", "`sudo yum update`", "`sudo apt update && sudo apt upgrade`"],
              ["ดูที่ติดตั้งแล้ว", "`yum list installed`", "`apt list --installed`"],
              ["ถอน", "`sudo yum remove zsh`", "`sudo apt remove zsh`"],
            ]}
          />
          <p>
            <code>-y</code> ตอบตกลงแทนเรา จำเป็นในสคริปต์ แต่ตอนพิมพ์เองควรเว้นไว้
            จะได้อ่านรายการก่อนว่าจะติดตั้งหรือถอนอะไรบ้าง โดยเฉพาะตอน remove
          </p>
          <CodeBlock
            label="หาเฉพาะ package ที่เกี่ยวกับ SSH"
            code={`yum list installed | grep ssh`}
          />
          <p>
            รายการ repository ของ yum กำหนดใน <code>/etc/yum.conf</code> และไฟล์ใน{" "}
            <code>/etc/yum.repos.d/</code> ดูที่เปิดใช้อยู่ด้วย <code>yum repolist</code>
          </p>
        </>
      ),
    },
    {
      id: "source",
      title: "ติดตั้งจาก source code",
      body: (
        <>
          <p>
            ใช้เมื่อไม่มี package หรือต้องการรุ่นที่ปรับแต่งเอง
            โดยแปลง source code เป็นโปรแกรมด้วย compiler เช่น GCC
          </p>
          <StepList
            steps={[
              { title: "ดาวน์โหลด", detail: "มักเป็นไฟล์ .tar.gz" },
              { title: "แตกไฟล์", detail: "`tar -xzf app-1.0.tar.gz`" },
              { title: "คอมไพล์", detail: "มักเป็น `./configure` แล้ว `make` ดูไฟล์ README หรือ INSTALL ประกอบ" },
              { title: "ติดตั้ง", detail: "`sudo make install`" },
            ]}
          />
          <DataTable
            caption="เทียบ package กับ source"
            head={["", "Package", "Source code"]}
            rows={[
              ["ความเร็ว", "ไม่กี่วินาที", "ต้องรอคอมไพล์"],
              ["Dependency", "จัดการให้", "หาเอง"],
              ["อัปเดตความปลอดภัย", "มากับ `yum update`", "ต้องตามและทำใหม่เอง"],
              ["ปรับแต่ง", "ได้น้อย", "ได้มาก"],
            ]}
          />
          <p>ถ้ามี package ให้ใช้ package ก่อนเสมอ</p>
        </>
      ),
    },
    {
      id: "download",
      title: "curl กับ wget",
      body: (
        <>
          <DataTable
            caption="เทียบ curl กับ wget"
            head={["", "wget", "curl"]}
            rows={[
              ["จุดเด่น", "ดาวน์โหลดไฟล์", "คุยกับเว็บและ API ได้หลายแบบ"],
              ["ผลลัพธ์", "บันทึกเป็นไฟล์", "แสดงบนจอ ต้องใส่ `-O` หรือ `-o` เพื่อบันทึก"],
              ["ดาวน์โหลดทั้งเว็บ", "ได้ ด้วย `-r`", "ไม่ได้"],
              ["เน็ตหลุดกลางทาง", "ลองใหม่และโหลดต่อให้เอง", "ต้องสั่งเพิ่ม เช่น `--retry` หรือ `-C -`"],
              ["Protocol", "HTTP, HTTPS, FTP", "มากกว่า เช่น FTPS และ FILE"],
            ]}
          />
          <CodeBlock
            label="ดาวน์โหลดไฟล์"
            code={`wget https://www.example.com/mySoftware.zip
curl -O https://www.example.com/mySoftware.zip       # ใช้ชื่อเดิม
curl -o app.zip https://www.example.com/mySoftware.zip   # ตั้งชื่อเอง`}
          />
        </>
      ),
    },
    {
      id: "aws-cli",
      title: "ตัวอย่าง: ติดตั้ง AWS CLI",
      body: (
        <>
          <CodeBlock
            label="ติดตั้ง AWS CLI บน Linux แบบ x86_64"
            code={`curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install
aws --version`}
          />
          <p>
            รวมสิ่งที่เรียนมาแล้วทั้งหมด คือดาวน์โหลด แตกไฟล์ แล้วรันตัวติดตั้งด้วย sudo ส่วน
            Amazon Linux มี AWS CLI มาให้แล้ว เครื่องแบบ ARM ให้เปลี่ยน x86_64 เป็น aarch64
          </p>
          <Note title="ดาวน์โหลดจากที่ที่เชื่อถือได้เท่านั้น">
            ตัวติดตั้งที่รันด้วย sudo ทำได้ทุกอย่างกับเครื่อง ใช้ลิงก์จากเว็บทางการ
            และถ้ามี checksum ให้ตรวจก่อนรัน
          </Note>
        </>
      ),
    },
  ],
  takeaways: [
    "Package manager ติดตั้ง อัปเดต ถอน และจัดการ dependency ให้",
    "สาย Red Hat ใช้ `yum` หรือ `dnf` กับไฟล์ .rpm สาย Debian ใช้ `apt` กับไฟล์ .deb",
    "Package เก็บอยู่ใน repository ซึ่งอยู่ที่ไหนก็ได้",
    "ติดตั้งจาก source ได้ แต่ต้องดูแลการอัปเดตเอง",
    "`wget` ถนัดดาวน์โหลดไฟล์ `curl` ถนัดคุยกับเว็บหลายรูปแบบ",
  ],
  selfCheck: [
    {
      question: "ทำไมใช้ yum install ดีกว่าโหลดไฟล์ .rpm มาติดตั้งด้วย rpm",
      answer: "yum หาและติดตั้ง dependency ให้ครบ และอัปเดตต่อได้ในคำสั่งเดียว",
    },
    {
      question: "สคริปต์ user data ค้างที่ `yum install httpd` ขาดอะไรไป",
      answer: "ขาด `-y` yum จึงรอคำตอบยืนยันที่ไม่มีใครพิมพ์ให้",
    },
    {
      question: "`curl https://example.com/app.zip` แล้วมีอักขระแปลก ๆ หรือคำเตือนขึ้นจอ เพราะอะไร",
      answer: "curl ส่งผลออกจอเป็นค่าเริ่มต้น ให้ใส่ `-O` หรือ `-o app.zip` เพื่อบันทึกเป็นไฟล์",
    },
  ],
};
