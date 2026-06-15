import Link from "next/link";
import { WHATSAPP_URL, INSTAGRAM_URL, TIKTOK_URL } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-[#1e1b4b] border-t-4 border-[#1e1b4b] mt-auto">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 items-center">
          <div className="text-center md:text-left space-y-3">
            <h2 className="text-2xl font-bold text-white font-serif">Peachy Bloom</h2>
            <p className="text-white/75 leading-relaxed max-w-xs mx-auto md:mx-0">
              Press on nails cantik, custom design, dan jasa home service nail art untuk kamu.
            </p>
          </div>

          <div className="flex justify-center gap-5 sm:gap-6">
            <Link
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 bg-[#ec4899] rounded-2xl border-4 border-white shadow-[4px_4px_0px_white] flex items-center justify-center group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-[2px_2px_0px_white] transition-all">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3z" />
                </svg>
              </div>
              <span className="text-white font-semibold text-sm">@peachybloom1</span>
            </Link>

            <Link
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 bg-[#25D366] rounded-2xl border-4 border-white shadow-[4px_4px_0px_white] flex items-center justify-center group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-[2px_2px_0px_white] transition-all">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <span className="text-white font-semibold text-sm">WhatsApp</span>
            </Link>

            <Link
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 bg-[#ec4899] rounded-2xl border-4 border-white shadow-[4px_4px_0px_white] flex items-center justify-center group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-[2px_2px_0px_white] transition-all">
                <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M16.6 5.8s.2-.4.7-.7c.4-.3 1-.3 1.6-.3h.1V.7s-.5.1-1.2.3c-1 .3-1.8 1-2.2 2-.4 1.2-.4 3.1-.3 4.7v.4c-.7-.6-1.5-1-2.5-1.3-1.3-.4-2.9-.3-4.2.4C7.2 8 6.3 9.7 6.3 11.6s.9 3.7 2.5 4.9c1.5 1.2 3.4 1.3 5 .5.8-.4 1.4-1 1.8-1.7v-3.3c.8.7 1.8 1.3 3 1.5.8.1 1.5.1 2.2 0v-2.3c-.5.1-.9.1-1.3 0-1.1-.2-2-.8-2.7-1.7V5.8h1.3M11.2 17c-.9 0-1.7-.3-2.3-.9-.6-.6-.9-1.4-.9-2.3s.3-1.7.9-2.3c.6-.6 1.4-.9 2.3-.9.7 0 1.3.2 1.9.6v3.3c-.6.5-1.2.8-1.9.8Z" />
                </svg>
              </div>
              <span className="text-white font-semibold text-sm">TikTok</span>
            </Link>
          </div>

          <div className="text-center md:text-right">
            <p className="text-white/50 text-sm">
              © {new Date().getFullYear()} Peachy Bloom. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
