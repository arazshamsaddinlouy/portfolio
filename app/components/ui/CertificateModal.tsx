"use client";

import Image, { StaticImageData } from "next/image";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

interface CertificateModalProps {
  isOpen: boolean;
  image: string | StaticImageData;
  title: string;
  onClose: () => void;
}

const ANIMATION_DURATION = 250;

export default function CertificateModal({
  isOpen,
  image,
  title,
  onClose,
}: CertificateModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const frame = requestAnimationFrame(() => {
      setIsVisible(true);
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsVisible(false);

    window.setTimeout(() => {
      onClose();
    }, ANIMATION_DURATION);
  };

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  const imageUrl = typeof image === "string" ? image : image.src;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close certificate modal"
        onClick={handleClose}
        className={`
          absolute inset-0
          bg-slate-950/85
          backdrop-blur-md
          transition-opacity
          duration-[250ms]
          ${isVisible ? "opacity-100" : "opacity-0"}
        `}
      />

      {/* Modal */}
      <div
        className={`
          relative z-10
          flex
          max-h-[calc(100dvh-1.5rem)]
          w-full
          max-w-6xl
          flex-col
          overflow-hidden
          rounded-2xl
          border
          border-white/10
          bg-slate-900
          shadow-2xl
          shadow-black/60
          transition-all
          duration-[250ms]
          ${
            isVisible
              ? "translate-y-0 scale-100 opacity-100"
              : "translate-y-6 scale-95 opacity-0"
          }
        `}
      >
        {/* Header */}
        <header
          className="
            flex
            items-center
            justify-between
            gap-4
            border-b
            border-white/10
            bg-slate-900/95
            px-4
            py-3
            backdrop-blur-xl
          "
        >
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-widest text-teal-400">
              Certificate
            </p>

            <h2
              id="certificate-modal-title"
              className="truncate text-base font-semibold text-slate-100"
            >
              {title}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={imageUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Download ${title}`}
              className="
                hidden
                items-center
                gap-2
                rounded-xl
                border
                border-slate-700
                bg-slate-800
                px-4
                py-2
                text-sm
                font-medium
                text-slate-300
                transition
                hover:border-teal-400/40
                hover:bg-slate-700
                hover:text-teal-300
                sm:flex
              "
            >
              <Download className="h-4 w-4" />
              Download
            </a>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                border
                border-slate-700
                bg-slate-800
                text-slate-300
                transition
                hover:border-red-400/40
                hover:bg-red-400/10
                hover:text-red-300
                focus:outline-none
                focus-visible:ring-2
                focus-visible:ring-teal-400
              "
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* Image */}
        <div
          className="
            flex-1
            overflow-auto
            bg-slate-950
            p-3
            sm:p-5
          "
        >
          <div
            className="
              relative
              mx-auto
              min-h-[300px]
              w-full
              rounded-xl
              border
              border-white/5
              bg-slate-900
              sm:min-h-[650px]
            "
          >
            <Image
              src={image}
              alt={title}
              fill
              priority
              sizes="90vw"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
