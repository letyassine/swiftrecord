import Link from "next/link";

const links = [
  { lable: "About", href: "/" },
  { lable: "Changelog", href: "/" },
  { lable: "Testimonials", href: "/" },
  { lable: "Help", href: "/" },
  { lable: "FAQ", href: "/" },
];

export default function Header() {
  return (
    <header className="flex items-center justify-between max-w-7xl mx-auto py-4 px-3">
      <Link href="/" className="text-2xl font-bold">
        SwiftRecord
      </Link>
      <nav className="hidden sm:block">
        <ul className="flex items-center gap-5 font-medium">
          {links.map((link) => (
            <li key={link.lable}>
              <Link href={link.href}>{link.lable}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <Link
        target="_blank"
        href={"https://www.youtube.com/watch?v=dQw4w9WgXcQ"}
        className="px-6 py-2 text-white font-bold bg-blue-500 rounded-full"
      >
        Download
      </Link>
    </header>
  );
}
