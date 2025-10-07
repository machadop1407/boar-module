import Link from "next/link";

export default function AboutPage() {
  return (
    <h1>
      {" "}
      This is the about page <Link href="/"> Home </Link>
    </h1>
  );
}
