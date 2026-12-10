import { ExperienceFunnel } from './components/ExperienceFunnel';
import { UniqueResearchVenn } from './components/UniqueResearchVenn';

export default function App() {
  return (
    <main className="min-h-screen w-full bg-[#12182B] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <ExperienceFunnel />
        <UniqueResearchVenn />
      </div>
    </main>
  );
}