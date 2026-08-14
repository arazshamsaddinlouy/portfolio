export default function AmbientElements() {
  return (
    <div className="ambient-elements" aria-hidden="true">
      <span
        className="ambient-ring ambient-ring-one"
        data-parallax-speed="0.018"
      />
      <span
        className="ambient-ring ambient-ring-two"
        data-parallax-speed="-0.012"
      />
      <span
        className="ambient-dot ambient-dot-one"
        data-parallax-speed="0.024"
      />
      <span
        className="ambient-dot ambient-dot-two"
        data-parallax-speed="-0.016"
      />
      <span className="scroll-progress-rail">
        <i data-scroll-progress />
      </span>
    </div>
  );
}
