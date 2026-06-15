import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Ornaments from "@/components/Ornaments";
import PageTransition from "@/components/PageTransition";

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
}

export default function PageShell({ children, className = "" }: PageShellProps) {
  return (
    <PageTransition>
      <div className="relative min-h-screen flex flex-col">
        <Ornaments />
        <Navbar />
        <main
          className={`relative z-10 pt-32 pb-28 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto w-full flex-grow ${className}`}
        >
          {children}
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
}
