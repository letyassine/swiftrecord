import Link from "next/link";

const footerProducts = [
  { lable: "Soon", href: "/" },
  { lable: "Soon.", href: "/" },
  { lable: "Soon..", href: "/" },
  { lable: "Soon...", href: "/" },
  { lable: "Soon....", href: "/" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-100 pt-20 sm:pb-40 px-3">
      <div className="max-w-7xl mx-auto grid md:grid-cols-5 grid-cols-2 grid-rows-3 sm:grid-rows-1 gap-20">
        <nav>
          <h3 className="font-semibold">ComingSoon</h3>
          <ul className="space-y-3 mt-6">
            {footerProducts.map((link) => (
              <li key={link.lable}>
                <Link href={link.href}>{link.lable}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav>
          <h3 className="font-semibold">ComingSoon</h3>
          <ul className="space-y-3 mt-6">
            {footerProducts.map((link) => (
              <li key={link.lable}>
                <Link href={link.href}>{link.lable}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav>
          <h3 className="font-semibold">ComingSoon</h3>
          <ul className="space-y-3 mt-6">
            {footerProducts.map((link) => (
              <li key={link.lable}>
                <Link href={link.href}>{link.lable}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav>
          <h3 className="font-semibold">ComingSoon</h3>
          <ul className="space-y-3 mt-6">
            {footerProducts.map((link) => (
              <li key={link.lable}>
                <Link href={link.href}>{link.lable}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <h1 className="font-bold text-2xl h-fit w-fit">SwiftRecord</h1>
      </div>
    </footer>
  );
}
