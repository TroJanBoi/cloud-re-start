import { RichText } from "@/components/lesson/rich-text";

const box = "rounded-lg border-2 border-accent bg-surface p-3";

const subnets = [
  {
    name: "Public subnet",
    range: "10.0.1.0/24",
    route: "`0.0.0.0/0` ไปที่ internet gateway",
    resources: [
      { name: "Web server", detail: "มี public IP อยู่ใน security group" },
      { name: "NAT gateway", detail: "มี Elastic IP" },
    ],
  },
  {
    name: "Private subnet",
    range: "10.0.2.0/24",
    route: "`0.0.0.0/0` ไปที่ NAT gateway",
    resources: [{ name: "Database server", detail: "มีแค่ private IP อยู่ใน security group" }],
  },
];

/** VPC หนึ่งวงพร้อม public และ private subnet */
export function VpcFigure() {
  return (
    <figure className="rounded-2xl bg-sky p-4 sm:p-5">
      <p className="mx-auto w-40 rounded-lg border-2 border-line bg-surface p-3 text-center font-semibold">
        Internet
      </p>
      <div aria-hidden className="mx-auto h-5 w-0.5 bg-accent" />
      <p className={`mx-auto w-52 text-center font-semibold ${box}`}>Internet gateway</p>
      <div aria-hidden className="mx-auto h-5 w-0.5 bg-accent" />
      <div className="rounded-xl border-2 border-line p-3 sm:p-4">
        <p className="font-bold">VPC 10.0.0.0/16</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {subnets.map(({ name, range, route, resources }) => (
            <div key={name} className="rounded-lg border-2 border-dashed border-accent p-3">
              <p className="font-semibold">{name}</p>
              <p className="text-sm text-muted">{range}</p>
              <p className="mt-2 text-sm">
                Route table: <RichText text={route} />
              </p>
              <div className="mt-3 space-y-2">
                {resources.map((resource) => (
                  <div key={resource.name} className={box}>
                    <p className="font-semibold">{resource.name}</p>
                    <p className="text-sm text-muted">{resource.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-muted">
        เส้นประคือขอบของ subnet ซึ่งมี network ACL คุมอยู่ ผังนี้มี AZ เดียวเพื่อให้ดูง่าย
        ระบบจริงควรมีอย่างน้อยสอง AZ
      </figcaption>
    </figure>
  );
}
