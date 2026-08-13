interface ArrowIconProps {
  diagonal?: boolean;
}

export default function ArrowIcon({ diagonal = false }: ArrowIconProps) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      {diagonal ? (
        <path d="M5 15 15 5m-8 0h8v8" />
      ) : (
        <path d="M3 10h14m-5-5 5 5-5 5" />
      )}
    </svg>
  );
}
