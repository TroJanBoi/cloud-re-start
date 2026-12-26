import { ConnectivityChecker } from "@/components/diagrams/connectivity-checker";
import { SequenceExplorer } from "@/components/diagrams/sequence-explorer";
import { VpcFigure } from "@/components/diagrams/vpc-figure";
import { DataTable } from "@/components/lesson/data-table";
import { DefinitionGrid } from "@/components/lesson/definition-grid";
import { Note } from "@/components/lesson/note";
import { StepList } from "@/components/lesson/step-list";
import type { Lesson } from "../types";

export const networkingInTheAwsCloud: Lesson = {
  slug: "networking-in-the-aws-cloud",
  title: "Networking in the AWS Cloud",
  summary: "สร้างเครือข่ายของตัวเองด้วย Amazon VPC ตั้งแต่ subnet, route table, gateway ไปจนถึง firewall สองชั้น",
  sourceUrl: "https://awsrestart.instructure.com/courses/4839/modules/items/3076592",
  sections: [
    {
      id: "vpc",
      title: "Amazon VPC คืออะไร",
      body: (
        <>
          <p>
            VPC คือเครือข่ายส่วนตัวของเราใน AWS เลือกช่วง IP เอง แบ่ง subnet เอง
            และกำหนดว่าใครเข้าออกได้ เหมือนมี data center ของตัวเองแต่สร้างเสร็จในไม่กี่นาที
          </p>
          <DataTable
            caption="เทียบ data center กับ AWS"
            head={["Data center", "บน AWS"]}
            rows={[
              ["ทั้ง data center", "Amazon VPC"],
              ["Router", "Route table"],
              ["Switch ที่แบ่งวง", "Subnet"],
              ["Firewall", "Security group และ network ACL"],
              ["Server", "EC2 instance"],
              ["Modem ที่ต่อ internet", "Internet gateway"],
            ]}
          />
          <p>ขอบเขตที่ต้องจำ</p>
          <DefinitionGrid
            items={[
              { term: "VPC", description: "อยู่ใน Region เดียว แต่ครอบได้หลาย AZ" },
              { term: "Subnet", description: "อยู่ใน AZ เดียว แต่ AZ หนึ่งมีได้หลาย subnet" },
              { term: "แยกจากกัน", description: "VPC แต่ละวงคุยกันไม่ได้ จนกว่าเราจะเชื่อมให้" },
            ]}
          />
        </>
      ),
    },
    {
      id: "architecture",
      title: "ภาพรวมของ VPC",
      body: (
        <>
          <VpcFigure />
          <p>
            หลักการคือวางเฉพาะสิ่งที่คนนอกต้องเรียกไว้ใน public subnet ส่วน database และระบบภายในอยู่ใน
            private subnet
          </p>
        </>
      ),
    },
    {
      id: "addressing",
      title: "เลือกช่วง IP",
      body: (
        <>
          <p>
            ตอนสร้าง VPC ต้องกำหนด CIDR block เช่น <code>10.0.0.0/16</code> ใหญ่สุด /16 ได้ 65,536
            address เล็กสุด /28 ได้ 16 address เลขหลัง / ยิ่งมาก วงยิ่งเล็ก
          </p>
          <ul className="list-disc space-y-2 pl-5 marker:text-accent">
            <li>ใช้ช่วง private ตาม RFC 1918</li>
            <li>อย่าให้ทับกับเครือข่ายอื่นที่จะเชื่อมด้วย เช่น สำนักงานหรือ VPC อื่น</li>
            <li>CIDR หลักเปลี่ยนไม่ได้หลังสร้าง แต่เพิ่ม CIDR รองได้</li>
            <li>CIDR ของ subnet ใน VPC เดียวกันต้องไม่ทับกัน</li>
          </ul>
          <p>
            AWS กันไว้ 5 address ใน<strong>ทุก subnet</strong> ตัวอย่างใน 10.0.0.0/24
          </p>
          <DataTable
            caption="Address ที่ AWS กันไว้"
            head={["Address", "ใช้ทำอะไร"]}
            rows={[
              ["`10.0.0.0`", "Network address"],
              ["`10.0.0.1`", "VPC router"],
              ["`10.0.0.2`", "DNS server"],
              ["`10.0.0.3`", "เก็บไว้ใช้ในอนาคต"],
              ["`10.0.0.255`", "Broadcast ซึ่ง VPC ไม่รองรับ แต่ยังกันไว้"],
            ]}
          />
          <p>Subnet /24 มี 256 address จึงใช้ได้จริง 251 ส่วน /28 เหลือแค่ 11</p>
        </>
      ),
    },
    {
      id: "route-table",
      title: "Route table",
      body: (
        <>
          <p>
            Route table บอกว่าข้อมูลที่จะไปปลายทางไหน (destination) ให้ส่งผ่านอะไร (target)
          </p>
          <DataTable
            caption="Route table ของ public subnet"
            head={["Destination", "Target", "ความหมาย"]}
            rows={[
              ["`10.0.0.0/16`", "`local`", "ปลายทางใน VPC ส่งกันเอง มีมาให้เสมอ"],
              ["`0.0.0.0/0`", "`igw-id`", "ที่เหลือทั้งหมดออก internet gateway"],
            ]}
          />
          <p>
            ถ้าตรงหลายบรรทัด AWS เลือกบรรทัดที่<strong>เจาะจงที่สุด</strong> 10.0.2.15 ตรงทั้งสองบรรทัด
            แต่ใช้ local เพราะ /16 แคบกว่า /0
          </p>
          <Note title="ความสัมพันธ์">
            Subnet หนึ่งใช้ route table ได้ตัวเดียว แต่ route table ตัวหนึ่งใช้กับหลาย subnet ได้
            subnet ที่เราไม่ได้ผูกเองจะใช้ main route table ของ VPC
          </Note>
        </>
      ),
    },
    {
      id: "gateways",
      title: "Internet gateway กับ NAT gateway",
      body: (
        <>
          <p>
            Public กับ private ไม่ใช่ตัวเลือกตอนสร้าง subnet ความต่างอยู่ที่ route table ถ้ามีทางไป
            internet gateway คือ public ถ้าไม่มีคือ private
          </p>
          <DataTable
            caption="เทียบสอง gateway"
            head={["", "Internet gateway", "NAT gateway"]}
            rows={[
              ["ให้ใครใช้", "Public subnet", "Private subnet"],
              ["ทิศทาง", "เข้าและออก", "เริ่มจากข้างในออกไปเท่านั้น"],
              ["วางไว้ที่", "ผูกกับ VPC", "ใน public subnet"],
              ["Instance ต้องมี public IP", "ต้องมี", "ไม่ต้อง NAT ใช้ Elastic IP ของตัวเองแทน"],
              ["ใช้ทำอะไร", "เปิดเว็บให้คนทั่วไปเข้า", "ให้ database โหลด update โดยไม่มีใครเรียกเข้ามาได้"],
              ["ค่าใช้จ่าย", "ไม่คิดค่าตัว gateway", "คิดรายชั่วโมงและตามปริมาณข้อมูล"],
            ]}
          />
          <p>ลองเอาเครื่องหมายออกทีละข้อ แล้วดูว่าทำไมถึงเชื่อมต่อไม่ได้</p>
          <ConnectivityChecker
            scenarios={[
              {
                name: "คนนอกเข้าเว็บใน public subnet",
                success: "คำขอเข้ามาทาง internet gateway ถึง web server และคำตอบกลับออกทางเดิม",
                requirements: [
                  { name: "Internet gateway ผูกกับ VPC แล้ว", whenMissing: "VPC ไม่มีประตูไป internet สร้างแล้วต้อง attach ด้วย" },
                  { name: "Route `0.0.0.0/0` ไป internet gateway", whenMissing: "Subnet ไม่รู้ทางออก คำตอบกลับไปหาผู้ใช้ไม่ได้" },
                  { name: "Instance มี public IP", whenMissing: "คนนอกไม่มี address ให้เรียก private IP ใช้จาก internet ไม่ได้" },
                  { name: "Security group เปิด port 443 ขาเข้า", whenMissing: "Security group ไม่มีกฎที่อนุญาต จึงทิ้งคำขอ ผู้ใช้มักเห็นว่า timeout" },
                  { name: "Network ACL เปิดทั้งขาเข้าและขาออก", whenMissing: "Network ACL ไม่จำการเชื่อมต่อ ต้องเปิด 443 ขาเข้า และ ephemeral port ขาออกให้คำตอบ" },
                ],
              },
              {
                name: "Private subnet โหลด update",
                success: "คำขอออกผ่าน NAT gateway ไป internet gateway คำตอบกลับทางเดิม แต่คนนอกเริ่มเรียกเข้ามาไม่ได้",
                requirements: [
                  { name: "NAT gateway อยู่ใน public subnet", whenMissing: "NAT gateway เองก็ต้องออก internet ถ้าวางใน private subnet มันจะไม่มีทางออก" },
                  { name: "NAT gateway มี Elastic IP", whenMissing: "ไม่มี public IP ให้ใช้แทน private IP ของ instance" },
                  { name: "Private subnet มี route `0.0.0.0/0` ไป NAT gateway", whenMissing: "Instance ไม่รู้ว่าต้องส่งไปทาง NAT" },
                  { name: "Public subnet มี route ไป internet gateway", whenMissing: "ข้อมูลไปถึง NAT แล้วแต่ออกจาก VPC ไม่ได้" },
                  { name: "Security group และ network ACL อนุญาต", whenMissing: "Firewall ชั้นใดชั้นหนึ่งกั้นไว้ ตรวจขาออก และขากลับของ network ACL ทั้งสอง subnet" },
                ],
              },
            ]}
          />
          <Note title="ของใหม่หลังสไลด์">
            NAT gateway แบบที่เรียนเรียกว่า zonal อยู่ใน AZ เดียว ถ้าต้องการทนต่อ AZ ล่มต้องสร้างแยกในแต่ละ AZ
            ตอนนี้มีแบบ regional ที่ขยายข้าม AZ ให้เองและไม่ต้องมี public subnet รองรับ ค่าเริ่มต้นใน CLI ยังเป็น
            zonal และ KC น่าจะถามตามแบบเดิม
          </Note>
        </>
      ),
    },
    {
      id: "firewalls",
      title: "Security group กับ network ACL",
      body: (
        <>
          <DataTable
            caption="เทียบ firewall สองชั้น"
            head={["", "Security group", "Network ACL"]}
            rows={[
              ["คุมที่ระดับ", "Instance", "Subnet"],
              ["จำการเชื่อมต่อไหม", "จำ (stateful) ขาไปผ่าน ขากลับผ่านเอง", "ไม่จำ (stateless) ต้องเปิดทั้งสองขา"],
              ["ชนิดของกฎ", "Allow อย่างเดียว", "Allow และ deny"],
              ["ลำดับ", "ดูทุกกฎรวมกัน", "ไล่จากเลขน้อยไปมาก เจอที่ตรงแล้วหยุด"],
              ["ที่สร้างใหม่", "ปิดขาเข้า เปิดขาออกทั้งหมด", "ปิดทั้งสองขา"],
              ["ที่มากับ VPC", "รับเฉพาะจากสมาชิกในกลุ่มเดียวกัน", "เปิดทั้งสองขา"],
            ]}
          />
          <p>คำขอเดียวกัน ผ่าน firewall สองแบบต่างกันอย่างไร</p>
          <SequenceExplorer
            left="ผู้ใช้"
            right="Web server"
            scenarios={[
              {
                name: "Security group",
                messages: [
                  { from: "left", label: "ไป port 443", detail: "มีกฎขาเข้าที่อนุญาต 443 จึงผ่าน และ security group จำไว้" },
                  { from: "right", label: "ตอบไป port 51000", detail: "ผ่านเลยเพราะเป็นคำตอบของคำขอเดิม ไม่ดูกฎขาออก" },
                ],
              },
              {
                name: "Network ACL",
                messages: [
                  { from: "left", label: "ไป port 443", detail: "กฎขาเข้าอนุญาต 443 จึงผ่าน แต่ network ACL ไม่จำอะไรไว้" },
                  { from: "right", label: "ตอบไป port 51000", detail: "ตรวจใหม่ทั้งหมด ต้องมีกฎขาออกที่อนุญาต ephemeral port เช่น `1024-65535` ไม่อย่างนั้นคำตอบโดนทิ้ง" },
                ],
              },
            ]}
          />
          <p>
            กฎของ network ACL มักเว้นเลขทีละ 10 หรือ 100 เพื่อแทรกกฎใหม่ได้
            เช่นกฎ 90 ที่ห้าม IP หนึ่ง จะชนะกฎ 100 ที่อนุญาตทุกคน
          </p>
          <p>
            งานทั่วไปคุมด้วย security group เป็นหลัก ใช้ network ACL เป็นชั้นเสริม
            หรือเมื่อต้องการห้าม IP บางช่วง ซึ่ง security group ทำไม่ได้เพราะไม่มี deny
          </p>
          <Note title="จุดที่ต้องอ่านสไลด์ดี ๆ">
            สไลด์บอกว่า security group ปิดทุกอย่างเป็นค่าเริ่มต้น ที่ถูกคือปิดเฉพาะขาเข้า ขาออกเปิดไว้
            และช่วง port สูงสุดคือ 65535 ไม่ใช่ 65,555
          </Note>
        </>
      ),
    },
    {
      id: "build",
      title: "ลำดับการสร้าง",
      body: (
        <>
          <StepList
            steps={[
              { title: "สร้าง VPC", detail: "เลือก Region และ CIDR เช่น `10.0.0.0/16`" },
              { title: "สร้าง subnet", detail: "อย่างน้อยหนึ่ง public หนึ่ง private ระบบจริงทำซ้ำใน AZ ที่สอง" },
              { title: "สร้าง internet gateway แล้ว attach", detail: "สร้างอย่างเดียวยังใช้ไม่ได้ ต้องผูกกับ VPC" },
              { title: "สร้าง NAT gateway ใน public subnet", detail: "ให้ Elastic IP กับมันด้วย ข้ามได้ถ้า private subnet ไม่ต้องออก internet" },
              { title: "ทำ route table สองตัว", detail: "Public ชี้ไป internet gateway ส่วน private ชี้ไป NAT gateway แล้วผูกกับ subnet ให้ถูกตัว" },
              { title: "ตั้ง security group", detail: "เปิดเท่าที่ใช้ เช่น 443 จากทุกที่ แต่ 22 จาก IP ของเราเท่านั้น" },
              { title: "เปิด instance แล้วทดสอบ", detail: "ถ้าใช้ `ping` ต้องอนุญาต ICMP ใน security group ก่อน" },
            ]}
          />
          <Note title="ทำเสร็จแล้วอย่าลืมลบ">
            NAT gateway และ Elastic IP คิดเงินตลอดเวลาที่มีอยู่ แม้ไม่ได้ใช้งาน
          </Note>
        </>
      ),
    },
    {
      id: "services",
      title: "ใช้ร่วมกับบริการอื่น",
      body: (
        <>
          <DataTable
            caption="บริการที่ใช้กับ VPC"
            head={["บริการ", "เกี่ยวกับ VPC อย่างไร"]}
            rows={[
              ["EC2 และ RDS", "ทำงานอยู่ใน subnet ที่เราเลือก"],
              ["Elastic Load Balancing", "รับคำขอแล้วกระจายไปหลายเครื่องในหลาย AZ ส่งให้เฉพาะเครื่องที่ยังปกติ"],
              ["EC2 Auto Scaling", "เพิ่มหรือลดจำนวน instance ตามโหลด"],
              ["S3 และ DynamoDB", "อยู่นอก VPC เรียกผ่าน internet หรือ VPC endpoint"],
            ]}
          />
          <p>
            <strong>VPC endpoint</strong> คือทางส่วนตัวจาก VPC ไปบริการของ AWS โดยไม่ผ่าน internet
            ทำให้ private subnet เรียก S3 ได้แม้ไม่มี NAT gateway
          </p>
        </>
      ),
    },
  ],
  takeaways: [
    "VPC อยู่ใน Region เดียวและครอบหลาย AZ ส่วน subnet อยู่ใน AZ เดียว",
    "CIDR ของ VPC ได้ตั้งแต่ /16 ถึง /28 และ AWS กัน 5 address ในทุก subnet",
    "Public subnet คือ subnet ที่ route table มีทางไป internet gateway",
    "NAT gateway วางใน public subnet เพื่อให้ private subnet ออก internet ได้ทางเดียว",
    "Security group คุม instance และ stateful ส่วน network ACL คุม subnet และ stateless",
  ],
  selfCheck: [
    {
      question: "Instance มี public IP และ security group เปิดแล้ว แต่ยังเข้าไม่ได้จาก internet ควรดูอะไรต่อ",
      answer: "ดูว่า internet gateway ผูกกับ VPC ไหม route table ของ subnet มี `0.0.0.0/0` ไป internet gateway ไหม และ network ACL เปิดทั้งสองขาหรือยัง",
    },
    {
      question: "ต้องการห้าม IP หนึ่งเข้ามาทั้ง subnet ใช้อะไร",
      answer: "Network ACL ใส่กฎ deny ด้วยเลขที่น้อยกว่ากฎ allow ส่วน security group ไม่มีกฎ deny",
    },
    {
      question: "Subnet /28 เปิด EC2 ได้มากสุดกี่เครื่อง ถ้าใช้เครื่องละหนึ่ง IP",
      answer: "11 เครื่อง เพราะมี 16 address และ AWS กันไว้ 5",
    },
    {
      question: "ย้าย NAT gateway ไปไว้ใน private subnet จะเกิดอะไรขึ้น",
      answer: "NAT gateway แบบ zonal จะไม่มีทางไป internet gateway เครื่องใน private subnet จึงออก internet ไม่ได้",
    },
    {
      question: "ทำไม database ไม่ควรอยู่ใน public subnet",
      answer: "คนนอกไม่จำเป็นต้องเรียก database ตรง ๆ วางใน private subnet ทำให้ไม่มีเส้นทางจาก internet มาถึง แม้ตั้ง security group ผิดก็ยังมีชั้นป้องกันอีกชั้น",
    },
  ],
};
