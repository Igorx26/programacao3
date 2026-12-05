export default function Navbar() {
  return (
    <nav className="flex gap-5 md:absolute md:left-1/2 md:-translate-x-1/2">
      <a href="/" className="hover:underline">
        Home
      </a>
      <a href="/sobre" className="hover:underline">
        Sobre
      </a>
      <a href="/contato" className="hover:underline">
        Contato
      </a>
    </nav>
  );
}
