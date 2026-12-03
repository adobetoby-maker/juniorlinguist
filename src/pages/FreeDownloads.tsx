import WeeklySignup from "../components/WeeklySignup";
import { displayFont, sansFont, PURPLE } from "../constants";

export default function FreeDownloads() {
  return (
    <main style={{ paddingTop: 112 }}>
      <header className="max-w-4xl mx-auto px-6" style={sansFont}>
        <h1 className="text-4xl font-bold mb-5" style={displayFont}>
          Free Spanish study guides
        </h1>
        <p className="text-lg leading-relaxed mb-5">
          Start with family vocabulary or a homeschool lesson on Spanish sounds.
          Choose a printable guide and the matching weekly email series using
          an adult email address.
        </p>
        <a href="/#modules" className="font-semibold" style={{ color: PURPLE }}>
          Browse Junior Linguist topics →
        </a>
      </header>
      <WeeklySignup directDownload />
    </main>
  );
}
