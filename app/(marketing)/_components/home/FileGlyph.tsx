const DETAIL = {
  PDF: "M6 11.5h8v4H6zM6 19h8",
  DOCX: "M6 11.5h8M6 15h8M6 18.5h5",
  CSV: "M6 11h8v8H6zM6 15h8M10 11v8",
  MD: "M8.75 11l-1 8M12.25 11l-1 8M6 13.5h8M6 16.5h8",
};

export function FileGlyph({ type }: { type: keyof typeof DETAIL }) {
  return (
    <svg
      viewBox="0 0 20 24"
      fill="none"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[20px] w-auto shrink-0"
    >
      <path d="M3 1.75h9l5 5v15.5H3zM12 1.75v5h5" className="stroke-black" />
      <path d={DETAIL[type]} className="stroke-black" />
    </svg>
  );
}
