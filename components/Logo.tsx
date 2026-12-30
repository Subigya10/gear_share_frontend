import Link from "next/link";

export default function Logo() {
  return (
    < Link href="/" className="text-2xl font-bold">
      Gear<span className="text-blue-500">Share</span>
    </ Link>
  );
}