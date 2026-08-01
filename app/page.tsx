import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Ethos from "./components/Ethos";
import Mesa from "./components/Mesa";
import DayNight from "./components/DayNight";
import Visit from "./components/Visit";
import Footer from "./components/Footer";
import ComalLedger from "./components/ComalLedger";
import { IMG } from "./site";

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero heroImg={IMG.hero} />
      <Ethos />
      <Mesa />
      <DayNight />
      <Visit />
      <Footer />

      {/* Direct pickup ordering: full-screen ledger, sticky pill, mobile bar */}
      <ComalLedger />

    </main>
  );
}
