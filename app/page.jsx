import Paper from "./components/Paper";
import Header from "./components/Header";
import Introduction from "./components/Introduction";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Quote from "./components/Quote";
import Footer from "./components/Footer";
import { homeMetadata, profileGraph } from "./data/seo";

export const metadata = homeMetadata;

export default function Page() {
  return (
    <Paper>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileGraph).replace(/</g, "\\u003c") }}
      />
      <Header />
      <main id="content" tabIndex={-1}>
        <Introduction />
        <Experience />
        <Projects />
      </main>
      <div data-nosnippet="">
        <Quote />
      </div>
      <Footer />
    </Paper>
  );
}
