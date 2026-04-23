import { SITE } from "@/lib/site";

const WhatsAppButton = () => (
  <a
    href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
      "Assalam-o-Alaikum! I want to know more about Nazir Book Center."
    )}`}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-5 right-5 z-50 group"
  >
    <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping" />
    <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-warm hover:scale-110 transition-transform">
      <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.0-1.02 2.0-1.85 0-.16-.043-.31-.085-.46-.13-.272-1.49-.81-1.85-.81zm-2.95 7.27c-1.32 0-2.62-.31-3.79-.91l-.27-.16-2.74.71.74-2.62-.18-.28a7.25 7.25 0 0 1-1.13-3.85c0-4 3.27-7.27 7.27-7.27a7.27 7.27 0 0 1 7.27 7.27c0 4-3.27 7.27-7.27 7.27zm6.18-13.45A8.69 8.69 0 0 0 16.16 8.5c-4.78 0-8.68 3.9-8.68 8.68a8.6 8.6 0 0 0 1.16 4.32l-1.23 4.5 4.6-1.21a8.69 8.69 0 0 0 4.15 1.06h.01c4.78 0 8.66-3.9 8.66-8.68a8.62 8.62 0 0 0-2.55-6.16z"/>
      </svg>
    </span>
  </a>
);

export default WhatsAppButton;
