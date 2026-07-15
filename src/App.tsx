import { Navbar } from "./components/layout/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-zinc-950 text-zinc-50">
        <h1 className="pt-32 text-center text-6xl font-bold">
          Portfolio v2
        </h1>
      </main>
    </>
  );
}

export default App;