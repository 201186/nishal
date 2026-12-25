
import Header from "./Header";
import Footer from "./Footer";

interface Props {
  children: React.ReactNode;
}

export default function MainLayout({ children }: Props) {
  return (
    <div className="min-h-screen overflow-hidden bg-[#F8FBFF]">
      <Header />

      <main className="relative">
        {children}
      </main>

      <Footer />
    </div>
  );
}
