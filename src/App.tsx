import { Configurator } from "./components/Configurator";
import { Contact } from "./components/Contact";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Process } from "./components/Process";
import { Services } from "./components/Services";
import { Work } from "./components/Work";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Configurator />
        <Work />
        <Process />
        <Contact />
      </main>
      <footer className="bg-ink py-10 text-sm text-paper/70">
        <div className="wrap flex flex-col justify-between gap-3 sm:flex-row">
          <p>© {new Date().getFullYear()} Shree Profile &amp; Glass</p>
          <p>Aluminium profiles and glass, Ahmedabad and Pune</p>
          <a href="#top" className="hover:text-paper">Back to top</a>
        </div>
      </footer>
    </>
  );
}
