const box = "rounded-lg border-2 border-accent bg-surface p-3";

export function ArchitectureFigure() {
  return (
    <figure className="rounded-2xl bg-sky p-5">
      <div className="mx-auto max-w-xl text-center">
        <p className={`mx-auto w-40 font-semibold ${box}`}>ผู้ใช้</p>
        <div aria-hidden className="mx-auto h-6 w-0.5 bg-accent" />
        <div className="rounded-xl border-2 border-line p-4">
          <p className="mb-3 font-bold">AWS Cloud</p>
          <div className="rounded-lg border-2 border-dashed border-accent p-3">
            <p className="mb-2 text-sm text-muted">VPC เครือข่ายส่วนตัวของเรา</p>
            <div className={`mx-auto max-w-60 ${box}`}>
              <p className="font-semibold">Amazon EC2</p>
              <p className="text-sm text-muted">รัน web application</p>
            </div>
          </div>
          <div aria-hidden className="mx-auto h-6 w-0.5 bg-accent" />
          <div className="grid gap-3 sm:grid-cols-2">
            <div className={box}>
              <p className="font-semibold">Amazon S3</p>
              <p className="text-sm text-muted">เก็บรูปและไฟล์</p>
            </div>
            <div className={box}>
              <p className="font-semibold">Amazon DynamoDB</p>
              <p className="text-sm text-muted">เก็บข้อมูลเป็นรายการ</p>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-sm text-muted">
        S3 และ DynamoDB เป็นบริการระดับ Region ที่อยู่นอก VPC โดย application
        เรียกใช้ผ่าน API
      </figcaption>
    </figure>
  );
}
