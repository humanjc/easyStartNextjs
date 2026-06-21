import Link from "next/link";

export default async function Name({ params }: { params: { name: string } }) {
  const resolvedParams = await params;

  return (
    <main>
      <h1 className="title">Name page</h1>
      <p className="msg">당신은 &apos;{resolvedParams.name}&apos;님이군요.</p>
      <div>
        <Link href="/">go back!!</Link>
      </div>
    </main>
  );
}
