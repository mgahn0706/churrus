import Link from "next/link";
import { CruisePrologue } from "@/fixtures/cruise/prologue";

export default function Cruise() {
  return (
    <main>
      <h1>크루즈 살인사건</h1>
      <p><CruisePrologue /></p>
      <Link href="/scenarios">시나리오 목록으로 돌아가기</Link>
    </main>
  );
}
