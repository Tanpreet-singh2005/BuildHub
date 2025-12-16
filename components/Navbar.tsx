import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow">
      <h1 className="text-xl font-bold text-blue-600">BuildHub</h1>
      <div className="space-x-6">
        <Link href="/projects">Projects</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/safety">Safety</Link>
      </div>
    </nav>
  );
}
