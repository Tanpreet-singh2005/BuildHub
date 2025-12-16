export default function Home() {
  return (
    <section className="text-center mt-20">
      <h1 className="text-5xl font-bold mb-6">
        Build. Learn. Collaborate — Safely.
      </h1>
      <p className="text-gray-600 max-w-2xl mx-auto mb-8">
        BuildHub is a purpose-driven digital platform for students to work
        on real-world projects, discover opportunities, and grow together
        without addictive scrolling.
      </p>

      <div className="flex justify-center gap-6">
        <a
          href="/projects"
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Explore Projects
        </a>
        <a
          href="/dashboard"
          className="border border-blue-600 text-blue-600 px-6 py-3 rounded"
        >
          View Dashboard
        </a>
      </div>
    </section>
  );
}
