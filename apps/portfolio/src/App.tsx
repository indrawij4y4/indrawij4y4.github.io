import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { SocialMedia } from './components/SocialMedia';
import { About } from './components/About';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-300 relative overflow-hidden selection:bg-gray-900 selection:text-white dark:selection:bg-white dark:selection:text-gray-900 font-sans">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[40%] h-[40%] bg-purple-200/20 dark:bg-purple-900/10 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[30%] h-[30%] bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-3xl opacity-60"></div>
      </div>

      <Header />
      <Hero />
      <Products />
      <SocialMedia />
      <About />
      <Footer />
    </div>
  );
}

export default App;
