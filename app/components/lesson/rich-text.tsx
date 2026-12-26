/** ข้อความธรรมดาที่ครอบคำสั่งด้วย backtick ได้ เช่น "ใช้ `ls -l` ดูสิทธิ์" */
export function RichText({ text }: { text: string }) {
  return text
    .split("`")
    .map((part, index) => (index % 2 ? <code key={index}>{part}</code> : part));
}
