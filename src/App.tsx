import { QueryForm } from './form';
import { Nav } from './nav';

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_15%_10%,#efe8dc_0,transparent_40%),radial-gradient(circle_at_85%_0,#e8efe6_0,transparent_34%),#f7f4ee]">
      <main className="mx-auto max-w-[860px] px-5 py-10">
        <Nav />
        <QueryForm />
      </main>
    </div>
  );
}

export default App;
