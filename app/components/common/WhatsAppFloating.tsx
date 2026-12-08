import WhatsAppIcon from "./WhatsAppIcon";

export default function WhatsAppFloating() {
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/905825517897"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Araz on WhatsApp"
    >
      <WhatsAppIcon size={23} />
      <span>WhatsApp me</span>
      <span className="whatsapp-online" aria-hidden="true" />
    </a>
  );
}
