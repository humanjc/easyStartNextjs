"use server";
import { redirect } from "next/navigation";

const url = "http://localhost:3000/sample.json";

export async function serverAction(form) {
  const num = form.get("input");
  const resp = await fetch(url, { cache: "no-store" });
  const result = await resp.json();
  let data = result.data[num];
  if (data == null) {
    data = { name: "-", mail: "-", age: 0 };
  }
  // 가져온 data 처리
  const query = "name=" + data.name + "&mail=" + data.mail + "&age=" + data.age;
  const searchParams = new URLSearchParams(query);
  redirect("/other?" + searchParams.toString());
}
