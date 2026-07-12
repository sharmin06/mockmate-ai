export default function InterviewPreview() {
  return (
    <div className="p-10 rounded-2xl bg-[#181118] border border-white/10 backdrop-blur-xl">

      <h2 className="text-3xl font-bold text-white">
        Real-Time AI Interview Feedback Engine
      </h2>


      <p className="text-gray-400 mt-3">
        Watch how AI evaluates, scores, and adapts to your answers in real-time.
      </p>


      <div className="mt-8 grid md:grid-cols-2 gap-8">


        <div className="space-y-4">

          <div className="p-4 rounded-xl bg-black/30 border border-white/10 text-gray-200">
            Frontend Developer Interview Session
          </div>


          <div className="text-gray-300 text-sm">
            Question: Explain how React handles reconciliation.
          </div>


          <div className="text-emerald-400 text-sm">
            AI Feedback: Strong answer with minor gaps in diffing logic.
          </div>


        </div>



        <div className="space-y-4">

          <Progress label="Communication" value={85} />
          <Progress label="Technical Depth" value={78} />
          <Progress label="Confidence" value={92} />


          <div className="text-sm text-gray-400 mt-4">
            Overall Score:{" "}
            <span className="text-pink-400 font-semibold">
              85%
            </span>
          </div>


        </div>


      </div>

    </div>
  );
}



function Progress({ label, value }) {
  return (
    <div>

      <div className="flex justify-between text-sm text-gray-400">
        <span>{label}</span>
        <span>{value}%</span>
      </div>


      <div className="w-full h-2 bg-black/40 rounded-full mt-2">

        <div
          className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full"
          style={{ width: `${value}%` }}
        />

      </div>

    </div>
  );
}