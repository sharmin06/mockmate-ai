export default function Stats() {
  return (
    <section className="py-20">

      <div className="max-w-5xl mx-auto grid md:grid-cols-3 text-center">

        <div>
          <h2 className="text-5xl font-bold text-blue-400">
            10K+
          </h2>
          <p className="text-gray-400 mt-2">
            Interviews Practiced
          </p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-purple-400">
            95%
          </h2>
          <p className="text-gray-400 mt-2">
            User Satisfaction
          </p>
        </div>

        <div>
          <h2 className="text-5xl font-bold text-green-400">
            24/7
          </h2>
          <p className="text-gray-400 mt-2">
            AI Availability
          </p>
        </div>

      </div>

    </section>
  );
}