"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function Other() {
  const params = useSearchParams();
  return (
    <main>
      <h1 className="title">Other page</h1>
      <p className="msg">폼이 전송됐습니다. 아래 데이터를 가져왔습니다.</p>
      <ol>
        <li className="msg">Name: {params.get("name")}</li>
        <li className="msg">Mail: {params.get("mail")}</li>
        <li className="msg">Age: {params.get("age")}</li>
      </ol>
      <div>
        <Link href="/">go back!!</Link>
      </div>
    </main>
  );
}
