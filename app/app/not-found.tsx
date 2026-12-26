import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-28 text-center">
      <h1 className="text-3xl font-bold">ไม่พบหน้านี้</h1>
      <p className="mt-3 text-muted">
        ลิงก์อาจพิมพ์ผิด หรือบทเรียนนี้ยังไม่มีสรุป
      </p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-full bg-accent px-6 py-3 font-semibold text-on-accent"
      >
        ดูบทเรียนทั้งหมด
      </Link>
    </div>
  );
}
