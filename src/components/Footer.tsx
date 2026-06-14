import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1e1b4b] border-t-4 border-[#1e1b4b] mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-4">Peachy Bloom</h2>
            <p className="text-white/80">
              Koleksi press on nails cantik &amp; trendy untuk kamu! ✨
            </p>
          </div>

          <div className="flex justify-center gap-6">
            <Link
              href="https://instagram.com/peachybloom1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 bg-[#ec4899] rounded-2xl border-4 border-white shadow-[4px_4px_0px_white] flex items-center justify-center group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-[2px_2px_0px_white] transition-all">
                <svg
                  className="w-7 h-7 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3z" />
                </svg>
              </div>
              <span className="text-white font-semibold text-sm">Instagram</span>
            </Link>

            <Link
              href="https://tiktok.com/@peachybloom1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 bg-[#ec4899] rounded-2xl border-4 border-white shadow-[4px_4px_0px_white] flex items-center justify-center group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-[2px_2px_0px_white] transition-all">
                <svg
                  className="w-7 h-7 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M16.6 5.8s.2-.4.7-.7c.4-.3 1-.3 1.6-.3h.1V.7s-.5.1-1.2.3c-1 .3-1.8 1-2.2 2-.4 1.2-.4 3.1-.3 4.7v.4c-.7-.6-1.5-1-2.5-1.3-1.3-.4-2.9-.3-4.2.4C7.2 8 6.3 9.7 6.3 11.6s.9 3.7 2.5 4.9c1.5 1.2 3.4 1.3 5 .5.8-.4 1.4-1 1.8-1.7v-3.3c.8.7 1.8 1.3 3 1.5.8.1 1.5.1 2.2 0v-2.3c-.5.1-.9.1-1.3 0-1.1-.2-2-.8-2.7-1.7V5.8h1.3M11.2 17c-.9 0-1.7-.3-2.3-.9-.6-.6-.9-1.4-.9-2.3s.3-1.7.9-2.3c.6-.6 1.4-.9 2.3-.9.7 0 1.3.2 1.9.6v3.3c-.6.5-1.2.8-1.9.8Z" />
                </svg>
              </div>
              <span className="text-white font-semibold text-sm">TikTok</span>
            </Link>
          </div>

          <div className="text-center md:text-right">
            <p className="text-white/60 text-sm">
              © 2024 Peachy Bloom. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
