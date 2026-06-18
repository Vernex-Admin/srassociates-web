import { ArrowDown, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function ScrollControl() {
  const [nearBottom, setNearBottom] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setShown(window.scrollY > 240);
      setNearBottom(window.scrollY > scrollable - 360);
    };

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({
      top: nearBottom ? 0 : document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  if (!shown) return null;

  return (
    <button
      type="button"
      onClick={handleClick}
      className="focus-ring fixed bottom-[82px] right-[18px] z-40 grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-brand-deep shadow-soft transition hover:-translate-y-0.5 md:bottom-24 md:right-5"
      aria-label={nearBottom ? "Scroll to top" : "Scroll to bottom"}
    >
      {nearBottom ? <ArrowUp size={20} /> : <ArrowDown size={20} />}
    </button>
  );
}
