export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-24 px-6">

      <h1 className="text-5xl font-bold leading-tight">
        Hydris AI
      </h1>

      <p className="mt-4 text-xl text-gray-600 max-w-2xl">
        AI-powered drought prediction and water management platform
        helping farmers make smarter irrigation decisions.
      </p>

      <div className="mt-10 flex gap-4">

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl">
          Get Started
        </button>

        <button className="border px-6 py-3 rounded-xl hover:bg-gray-100">
          Learn More
        </button>

      </div>

    </section>
  );
}