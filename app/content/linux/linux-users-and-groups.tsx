import { LineAnatomy } from "@/components/diagrams/line-anatomy";
import { CodeBlock } from "@/components/lesson/code-block";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import type { Lesson } from "../types";

export const linuxUsersAndGroups: Lesson = {
  slug: "linux-users-and-groups",
  title: "Linux Users and Groups",
  summary: "สร้างบัญชีผู้ใช้ จัดเป็นกลุ่ม และใช้สิทธิ์ผู้ดูแลระบบอย่างปลอดภัยด้วย sudo",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076547",
  sections: [
    {
      id: "users",
      title: "บัญชีผู้ใช้",
      body: (
        <>
          <p>
            หนึ่งคนควรมีหนึ่งบัญชีและไม่ใช้ร่วมกัน
            ไม่อย่างนั้นเวลามีปัญหาจะบอกไม่ได้ว่าใครเป็นคนทำ ข้อมูลบัญชีในเครื่องเก็บใน{" "}
            <code>/etc/passwd</code> บรรทัดละคน คั่นด้วยเครื่องหมาย <code>:</code>
          </p>
          <LineAnatomy
            parts={[
              { text: "mali", label: "ชื่อผู้ใช้" },
              { text: ":" },
              { text: "x", label: "รหัสผ่าน", detail: "ตัวจริงอยู่ใน `/etc/shadow`" },
              { text: ":" },
              { text: "1001", label: "UID", detail: "เลขประจำตัวผู้ใช้ root เป็น 0" },
              { text: ":" },
              { text: "1001", label: "GID", detail: "เลขกลุ่มหลัก" },
              { text: ":" },
              { text: "Mali Dee", label: "Comment", detail: "มักใส่ชื่อเต็ม" },
              { text: ":" },
              { text: "/home/mali", label: "Home directory" },
              { text: ":" },
              { text: "/bin/bash", label: "Login shell" },
            ]}
            caption="ตัวอย่างสมมติหนึ่งบรรทัดใน /etc/passwd"
          />
          <p>
            ในไฟล์นี้มีบัญชีที่ไม่ใช่คนด้วย ระบบและโปรแกรมสร้างไว้ให้ตัวเอง
            มักมี shell เป็น <code>/sbin/nologin</code> เพื่อไม่ให้ใครล็อกอินเข้ามา
          </p>
        </>
      ),
    },
    {
      id: "manage-users",
      title: "สร้าง แก้ และลบผู้ใช้",
      body: (
        <>
          <DataTable
            caption="คำสั่งจัดการผู้ใช้"
            head={["คำสั่ง", "ผล"]}
            rows={[
              ["`useradd mali`", "สร้างบัญชี"],
              ["`passwd mali`", "ตั้งรหัสผ่าน ต้องพิมพ์สองครั้งและไม่แสดงบนจอ"],
              ["`usermod -c \"Mali Dee\" mali`", "แก้บัญชีที่มีอยู่"],
              ["`userdel mali`", "ลบบัญชี แต่เก็บ home ไว้"],
              ["`userdel -r mali`", "ลบบัญชีพร้อม home"],
            ]}
          />
          <DataTable
            caption="ตัวเลือกของ useradd ที่ใช้บ่อย"
            head={["Option", "ใช้กำหนด", "ตัวอย่าง"]}
            rows={[
              ["`-c`", "Comment", "`useradd -c \"new employee\" mali`"],
              ["`-e`", "วันหมดอายุของบัญชี", "`useradd -e 2027-01-01 mali`"],
              ["`-d`", "ที่ตั้งของ home", "`useradd -d /users/mali mali`"],
            ]}
          />
          <CodeBlock
            label="สร้างผู้ใช้แล้วตรวจผล"
            code={`sudo useradd mali
sudo passwd mali
grep mali /etc/passwd    # มีบรรทัดของ mali หรือยัง
id mali                  # ดู UID และกลุ่ม`}
          />
          <Note title="บน Ubuntu และ Debian">
            <code>useradd</code> อาจไม่สร้าง home ให้ ต้องเพิ่ม <code>-m</code> หรือใช้{" "}
            <code>adduser</code> ซึ่งถามทีละขั้น ส่วน Amazon Linux สร้างให้เอง
          </Note>
        </>
      ),
    },
    {
      id: "groups",
      title: "กลุ่ม",
      body: (
        <>
          <p>
            ถ้าสี่คนต้องเข้าโฟลเดอร์เดียวกัน การให้สิทธิ์กับกลุ่มครั้งเดียวง่ายกว่าให้ทีละคน
            พอมีคนเข้าหรือออกจากทีม ก็แก้แค่สมาชิกในกลุ่ม ข้อมูลกลุ่มอยู่ใน{" "}
            <code>/etc/group</code>
          </p>
          <DataTable
            caption="คำสั่งจัดการกลุ่ม"
            head={["คำสั่ง", "ผล"]}
            rows={[
              ["`groupadd devs`", "สร้างกลุ่ม"],
              ["`groupmod -n developers devs`", "เปลี่ยนชื่อ devs เป็น developers"],
              ["`groupdel devs`", "ลบกลุ่ม"],
              ["`usermod -aG hr,marketing mali`", "เพิ่ม mali เข้าสองกลุ่ม"],
              ["`gpasswd -a mali devs`", "เพิ่ม mali เข้า devs"],
              ["`gpasswd -d mali devs`", "เอา mali ออกจาก devs"],
              ["`gpasswd -M mali,somchai devs`", "กำหนดสมาชิกใหม่ทั้งชุด คนที่ไม่อยู่ในรายการจะหลุด"],
            ]}
          />
          <Note title="อย่าลืม -a">
            <code>usermod -G hr mali</code> โดยไม่มี <code>-a</code>{" "}
            จะ<strong>แทนที่</strong>กลุ่มเสริมทั้งหมด mali จะหลุดจากกลุ่มอื่น
            ถ้ากลุ่มนั้นเป็นกลุ่มที่ให้สิทธิ์ sudo ก็หมดสิทธิ์ทันที
          </Note>
          <p>เพิ่มกลุ่มแล้วผู้ใช้ต้องออกแล้วล็อกอินใหม่ สิทธิ์ใหม่จึงจะมีผล</p>
        </>
      ),
    },
    {
      id: "root",
      title: "Root กับผู้ใช้ทั่วไป",
      body: (
        <>
          <DefinitionGrid
            items={[
              {
                term: "Root",
                description: "ทำได้ทุกอย่าง ทั้งแก้ไฟล์ใดก็ได้ จัดการบัญชี และติดตั้งโปรแกรม prompt ลงท้ายด้วย `#`",
              },
              {
                term: "ผู้ใช้ทั่วไป",
                description: "แก้ได้เฉพาะไฟล์ของตัวเองหรือที่ได้รับสิทธิ์ prompt ลงท้ายด้วย `$`",
              },
            ]}
          />
          <p>
            Root พิมพ์ผิดครั้งเดียวก็ทำทั้งระบบพังได้โดยไม่มีคำถามยืนยัน
            จึงควรล็อกอินเป็นผู้ใช้ทั่วไป แล้วขอสิทธิ์เพิ่มเฉพาะตอนที่ต้องใช้
          </p>
        </>
      ),
    },
    {
      id: "su-sudo",
      title: "su กับ sudo",
      body: (
        <>
          <DataTable
            caption="เทียบ su กับ sudo"
            head={["", "su", "sudo"]}
            rows={[
              ["ทำอะไร", "สลับไปเป็นผู้ใช้อื่น", "รันคำสั่งเดียวด้วยสิทธิ์ของคนอื่น ปกติคือ root"],
              ["ใส่รหัสของใคร", "ของบัญชีปลายทาง", "ของตัวเอง"],
              ["สิทธิ์ที่ได้", "ทั้งหมดของบัญชีนั้น จนกว่าจะ exit", "เฉพาะคำสั่งที่ได้รับอนุญาต"],
              ["เหมาะกับ", "งานที่ต้องเป็น root ยาว ๆ", "งานส่วนใหญ่"],
            ]}
          />
          <p>
            <code>sudo</code> ปลอดภัยกว่า เพราะไม่ต้องแจกรหัส root ให้ใคร
            ถอนสิทธิ์ทีละคนได้ และมีบันทึกว่าใครรันอะไร บนสาย Red Hat ดูได้ที่{" "}
            <code>/var/log/secure</code>
          </p>
          <CodeBlock
            label="ตัวอย่าง su และ sudo"
            code={`su somchai              # เป็น somchai แต่ยังใช้ environment เดิม
su - somchai            # เป็น somchai พร้อม environment ของเขา
sudo useradd user20     # รันคำสั่งเดียวด้วยสิทธิ์ root
sudo -l                 # ดูว่าเราใช้ sudo ทำอะไรได้บ้าง`}
          />
        </>
      ),
    },
    {
      id: "sudoers",
      title: "ใครใช้ sudo ได้บ้าง",
      body: (
        <>
          <p>
            กำหนดใน <code>/etc/sudoers</code> อ่านเป็นประโยคว่า ใคร จากเครื่องไหน
            ในนามใคร ทำอะไรได้
          </p>
          <LineAnatomy
            parts={[
              { text: "%devs", label: "ใคร", detail: "มี `%` แปลว่าเป็นกลุ่ม" },
              { text: " " },
              { text: "ALL", label: "จากเครื่องไหน" },
              { text: "=" },
              { text: "(ALL)", label: "ในนามใคร" },
              { text: " " },
              { text: "NOPASSWD:", label: "ตัวเลือก", detail: "ไม่ต้องใส่รหัสผ่าน" },
              { text: " " },
              { text: "ALL", label: "คำสั่งที่ใช้ได้" },
            ]}
            caption="กลุ่ม devs รันได้ทุกคำสั่งโดยไม่ถามรหัสผ่าน สะดวกแต่เสี่ยง ควรให้เฉพาะคำสั่งที่จำเป็น"
          />
          <Note title="แก้ด้วย visudo เท่านั้น">
            <code>visudo</code> ตรวจรูปแบบก่อนบันทึก ถ้าแก้ไฟล์ตรง ๆ แล้วพิมพ์ผิด
            sudo จะใช้ไม่ได้ทั้งเครื่อง และอาจไม่มีทางกลับเข้าไปแก้
          </Note>
        </>
      ),
    },
    {
      id: "iam",
      title: "แล้ว IAM เกี่ยวอย่างไร",
      body: (
        <>
          <p>
            AWS Identity and Access Management (IAM) ใช้แนวคิดเดียวกัน
            แต่คุมทรัพยากรบน AWS แทนไฟล์ในเครื่อง
          </p>
          <DataTable
            caption="เทียบบัญชี Linux กับ IAM"
            head={["", "Linux", "IAM"]}
            rows={[
              ["คุมอะไร", "ไฟล์และคำสั่งในเครื่องเดียว", "บริการและทรัพยากรในบัญชี AWS"],
              ["ตัวตน", "User และ group", "User, group และ role"],
              ["กำหนดสิทธิ์ด้วย", "Permission ของไฟล์และ sudoers", "Policy"],
              ["บัญชีที่ทำได้ทุกอย่าง", "root", "Root user ของบัญชี AWS"],
            ]}
          />
          <p>
            สองระบบนี้แยกจากกัน มีสิทธิ์เปิด EC2 ใน IAM ไม่ได้แปลว่าล็อกอินเข้า Linux
            ในเครื่องนั้นได้ และกลับกันก็เช่นกัน
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "บัญชีอยู่ใน `/etc/passwd` กลุ่มอยู่ใน `/etc/group` รหัสผ่านอยู่ใน `/etc/shadow`",
    "ให้สิทธิ์กับกลุ่ม แล้วจัดการแค่สมาชิก",
    "เพิ่มผู้ใช้เข้ากลุ่มด้วย `usermod -aG` ห้ามลืม `-a`",
    "`su` ใช้รหัสของบัญชีปลายทาง `sudo` ใช้รหัสของตัวเอง",
    "แก้ `/etc/sudoers` ผ่าน `visudo` เสมอ",
  ],
  selfCheck: [
    {
      question: "พนักงานลาออก แต่ยังต้องเก็บไฟล์งานไว้ ควรใช้คำสั่งไหน",
      answer: "`userdel` โดยไม่ใส่ `-r` บัญชีจะหายไปแต่ home ยังอยู่",
    },
    {
      question: "ทำไม sudo ถึงดีกว่าการแจกรหัส root ให้ทีม",
      answer: "ทุกคนใช้รหัสของตัวเอง จำกัดคำสั่งเป็นรายคนได้ มีบันทึกว่าใครทำอะไร และถอนสิทธิ์ได้โดยไม่ต้องเปลี่ยนรหัส root",
    },
    {
      question: "เพิ่ม mali เข้ากลุ่ม devs แล้ว แต่ยังเปิดโฟลเดอร์ของกลุ่มไม่ได้ ควรลองอะไร",
      answer: "ให้ mali ออกแล้วล็อกอินใหม่ แล้วใช้ `id` ตรวจว่ามี devs ในรายการหรือยัง",
    },
  ],
};
