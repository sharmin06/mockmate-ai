export default function InterviewPreview() {
  return (
    <section className="flex justify-center px-6 mb-24">

      <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 w-full max-w-3xl shadow-2xl">

        <h2 className="text-2xl font-bold mb-6">
          Interview Analysis
        </h2>

        <div className="space-y-4">

          <div>
            <p>Communication</p>
            <div className="bg-gray-700 rounded-full h-3">
              <div className="bg-blue-500 h-3 rounded-full w-[85%]"></div>
            </div>
          </div>

          <div>
            <p>Technical Knowledge</p>
            <div className="bg-gray-700 rounded-full h-3">
              <div className="bg-purple-500 h-3 rounded-full w-[75%]"></div>
            </div>
          </div>

          <div>
            <p>Confidence</p>
            <div className="bg-gray-700 rounded-full h-3">
              <div className="bg-green-500 h-3 rounded-full w-[90%]"></div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}