export default function MenuIcon() {
  function handleClick() {
    const aside = document.querySelector("aside");
    if (aside) {
      aside.classList.toggle("hidden");
    }
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="md:hidden h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      onClick={handleClick}
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}
