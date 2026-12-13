import Paper from "./components/Paper";
import Header from "./components/Header";
import Introduction from "./components/Introduction";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Quote from "./components/Quote";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <Paper>
      <Header />
      <main id="content" tabIndex={-1}>
        <Introduction />
        <Experience />
        <Projects />
      </main>
      <Quote />
      <Footer />
    </Paper>
  );
}
