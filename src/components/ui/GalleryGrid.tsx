"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { CakeArt } from "../products/CakeArt";

export type GalleryItem =
  | { kind: "photo"; src: string; alt: string; caption: string; shape: string }
  | { kind: "art"; art: "lemon-sage-cake" | "chocolate-celebration-cake"; alt: string; caption: string; shape: string };

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const go = (d: number) => setIndex((i) => (i + d + items.length) % items.length);
  const current = items[index];

  return (
    <>
      <ul className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {items.map((it, i) => (
          <li key={it.caption} className="mb-6 break-inside-avoid">
            <button type="button" onClick={() => open(i)} className="group block w-full text-left" aria-label={`Open larger view: ${it.caption}`}>
              <span className={`relative block overflow-hidden bg-linen ${it.shape}`}>
                {it.kind === "photo" ? (
                  <Image src={it.src} alt={it.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
                ) : (
                  <span className="absolute inset-0 block">
                    <CakeArt art={it.art} title={it.alt} />
                  </span>
                )}
              </span>
              <span className="mt-2.5 block text-sm text-cocoa-soft">{it.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Gallery viewer"
        className="m-auto max-h-[92dvh] w-[min(980px,94vw)] overflow-hidden rounded-[2rem] bg-cream p-0 backdrop:bg-cocoa-deep/70 backdrop:backdrop-blur-sm"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <div className="relative">
          <div className="relative aspect-[4/3] max-h-[72dvh] w-full bg-linen">
            {current.kind === "photo" ? (
              <Image src={current.src} alt={current.alt} fill sizes="94vw" className="object-contain" />
            ) : (
              <div className="absolute inset-0">
                <CakeArt art={current.art} title={current.alt} />
              </div>
            )}
          </div>
          <div className="flex items-center justify-between gap-3 p-4">
            <button type="button" onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-cocoa/20" aria-label="Previous image">
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <p className="text-center text-sm" aria-live="polite">
              {current.caption} <span className="text-cocoa-soft">({index + 1} / {items.length})</span>
            </p>
            <button type="button" onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full border border-cocoa/20" aria-label="Next image">
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <button type="button" onClick={() => dialog.current?.close()} className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-cream/90" aria-label="Close viewer">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </dialog>
    </>
  );
}
