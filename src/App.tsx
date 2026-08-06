import { Navbar } from './components/Navbar';
import { Inventory } from './components/Inventory';

function App() {
  return (
    <>
      <Navbar />
      <main className="container pb-5">
        <Inventory />
      </main>
    </>
  );
}

export default App;