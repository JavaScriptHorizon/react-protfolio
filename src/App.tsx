import Footer from "./components/footer";
import Navbar from "./components/navbar";
import { Home } from "./routes";


function App() {
  return (
    <main className="w-full min-h-dvh relative bg-[url(./pattern2.svg)] bg-center bg-cover overflow-hidden  container max-w-6xl bg-neutral-900 mx-auto border-x">
      <Navbar />
      <Home />
      <Footer />
    </main>
  );
}

export default App;
