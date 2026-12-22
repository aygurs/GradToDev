export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 56"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 18 32 5l29 13-29 12L3 18Z" />
      <path d="M11 22v16m42-16v16M24 36l-8 8 8 8m16-16 8 8-8 8M35 34l-6 20" />
    </svg>
  );
}

export function Brand() {
  return (
    <a className="brand" href="#/">
      <BrandMark />
      <span>GradToDev</span>
    </a>
  );
}

export function BookStack() {
  return (
    <img
      className="book-stack"
      src={`${import.meta.env.BASE_URL}book-stack.svg`}
      width={280}
      height={205}
      alt=""
    />
  );
}
