"use server";
import { serverAction } from "./server-action";

export default async function Home() {
  return (
    <main>
      <h1 className="title">Index page</h1>
      <p className="msg">※숫자를 입력하세요.</p>
      <div>
        <form className="form" action={serverAction}>
          <input className="input" type="number" name="input" />
          <button className="btn">Click</button>
        </form>
      </div>
    </main>
  );
}
