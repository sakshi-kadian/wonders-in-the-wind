import Header from "../components/Header";
import About from "../components/About";
import WondersSection from "../components/WondersSection";
import Footer from "../components/Footer";

export default function MainSite() {
  return (
    <div className="font-['Quicksand']">
      <Header />
      <About />
      <WondersSection />
      <Footer />
    </div>
  );
}
