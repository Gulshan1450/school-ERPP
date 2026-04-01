import { Link } from "react-router-dom";

export default function HeroActionButton({ to, variant = "primary", children }) {
  const base =
    "inline-flex w-full md:w-auto items-center justify-center px-6 py-3 rounded-lg font-semibold transition-all duration-200 ease-out hover:-translate-y-0.5";

  const styles =
    variant === "secondary"
      ? "border border-black bg-transparent text-black hover:bg-gray-100 hover:text-black"
      : "bg-[#F3877F] text-white border border-[#F3877F] hover:bg-black hover:text-white hover:border-black";

  return (
    <Link to={to} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
