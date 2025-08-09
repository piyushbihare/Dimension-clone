import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-white dark:bg-black text-black dark:text-white">
      <Navbar />

      <main className="flex flex-col gap-8 items-center justify-center text-center py-20 px-6">
        <h2 className="text-4xl font-bold">Welcome to Dimension Clone 🌌</h2>
        <p className="text-lg max-w-xl text-gray-600 dark:text-gray-400">
          This is the starting point of your Dimension.dev UI clone built using Next.js,
          TypeScript, and Tailwind CSS.
        </p>
        <a
          href="#"
          className="mt-4 px-6 py-3 bg-black dark:bg-white text-white dark:text-black rounded-lg font-semibold hover:scale-105 transition-transform"
        >
          Get Started
        </a>
      </main>
    </div>
  );
}
