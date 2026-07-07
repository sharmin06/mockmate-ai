"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation"; 

export default function InterviewPage() {

const router = useRouter();

const roles = [
    "Software Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Java Developer",
  "Python Developer",
  "Data Analyst",
  "AI/ML Engineer",
  "JavaScript Developer",
  "DevOps Engineer",
  "Node.js Developer",
  "React Developer",
  "Cloud Engineer",
  "Mobile App Developer",
  "Database Administrator",
  "Cybersecurity Specialist",
  "UI/UX Designer",
];

const [screen,setScreen]=useState("setup");

const [role,setRole]=useState("Frontend Developer");

const [difficulty,setDifficulty]=useState("Medium");

const [currentQuestion,setCurrentQuestion]=useState(0);

const [answer,setAnswer]=useState("");

const [answers,setAnswers]=useState([]);

const [seconds,setSeconds]=useState(0);

const [feedback, setFeedback] = useState(null);

const [question, setQuestion] = useState("");

const [loadingQuestion, setLoadingQuestion] = useState(false);

const [evaluating, setEvaluating] = useState(false);

const [questions, setQuestions] = useState([]);

useEffect(()=>{

if(screen!=="interview") return;

const timer=setInterval(()=>{
setSeconds(prev=>prev+1);
},1000);

return ()=>clearInterval(timer);

},[screen]);

const generateQuestion = async (questionNo, previousAnswers = []) => {
  try {
    setLoadingQuestion(true);
    const token = localStorage.getItem("mockmate_token");
    const res = await fetch("/api/generate-question", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({
        role,
        difficulty,
        questionNumber: questionNo,
        previousAnswers,
      }),
    });

    const data = await res.json();

    if (data.success) {
      setQuestion(data.question);
    }

  } catch (err) {
    console.log(err);
  } finally {
    setLoadingQuestion(false);
  }
};

const generateInterview = async () => {
  try {

    setLoadingQuestion(true);

    const token = localStorage.getItem("mockmate_token");

    const res = await fetch("/api/generate-interview", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({
        role,
        difficulty,
      }),
    });


    const data = await res.json();
    console.log("Generate interview response:", data);


    if(data.success){

      setQuestions(data.questions);

      setCurrentQuestion(0);

    }


  } catch(err){

    console.log(err);

  } finally {

    setLoadingQuestion(false);

  }
};

const formatTime=()=>{

const mins=String(Math.floor(seconds/60)).padStart(2,"0");

const secs=String(seconds%60).padStart(2,"0");

return `${mins}:${secs}`;

};


const handleNext = async () => {

  if (answer.trim() === "") return;

  const updatedAnswers = [
    ...answers,
    {
       question: questions[currentQuestion].question,
      answer,
    },
  ];

  setAnswers(updatedAnswers);

  setAnswer("");

  // Finished all 10 questions
  if (currentQuestion === questions.length - 1) {

    try {

      const user = JSON.parse(localStorage.getItem("mockmate_user"));

      setEvaluating(true);

      const res = await fetch("/api/evaluate", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({

          userId: user.id,

          role,

          difficulty,

          answers: updatedAnswers,

        }),

      });

      const data = await res.json();

      if (data.success) {

  // Save AI feedback for Results page
  localStorage.setItem(
    "mockmate_result",
    JSON.stringify(data.result)
  );

  // Open Results page
  router.push("/interview/result");
  return;

} 
    }
     catch (err) {

  setEvaluating(false);

  console.log(err);

}
  }
  // Next question
  setCurrentQuestion((prev) => prev + 1);
};

if(screen==="setup"){

return(

<main className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-indigo-950 text-white flex items-center justify-center px-6">

<div className="w-full max-w-xl bg-white/5 border border-white/10 rounded-3xl p-10">

<h1 className="text-4xl font-bold text-center mb-10">
MockMate AI Interview
</h1>

<div className="space-y-6">

<div>

<p className="mb-2">
Select Role
</p>

<select
value={role}
onChange={(e)=>setRole(e.target.value)}
className="w-full bg-black/30 border border-white/10 rounded-xl p-4"
>

{roles.map((r)=>(

<option
key={r}
value={r}
className="text-black"
>

{r}

</option>

))}

</select>

</div>

<div>

<p className="mb-2">
Difficulty
</p>

<select
value={difficulty}
onChange={(e)=>setDifficulty(e.target.value)}
className="w-full bg-black/30 border border-white/10 rounded-xl p-4"
>

<option className="text-black">
Easy
</option>

<option className="text-black">
Medium
</option>

<option className="text-black">
Hard
</option>

</select>

</div>

<button
onClick={async () => {

  setScreen("interview");

  setCurrentQuestion(0);

  setAnswers([]);

  setAnswer("");
  await generateInterview();

}}
className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-500"
>
Start Interview
</button>

</div>

</div>

</main>

)

}

if (evaluating) {

  return (

    <main className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-indigo-950 flex items-center justify-center">

      <div className="text-center">

        <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-blue-500 mx-auto"></div>

        <h1 className="text-3xl font-bold text-white mt-8">
          🤖 AI is Evaluating Your Interview...
        </h1>

        <p className="text-gray-400 mt-4">
          Please wait while Gemini analyzes your responses.
        </p>

      </div>

    </main>

  );

}

if(screen==="interview"){

return(

<main className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-indigo-950 text-white">

{/* HEADER */}

<div className="border-b border-white/10 bg-white/5">

<div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

<div>

<h1 className="text-2xl font-bold">
MockMate AI Interview
</h1>

<p className="text-gray-400 text-sm mt-1">
{role}
</p>

</div>

<div className="flex gap-5 items-center">

<div>

<p className="text-sm text-gray-400">
Elapsed Time
</p>

<h2 className="font-bold text-xl">
{formatTime()}
</h2>

</div>

<button
onClick={()=>router.push("/dashboard")}
className="px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500"
>

Exit

</button>

</div>

</div>

</div>


<div className="max-w-7xl mx-auto p-8 grid lg:grid-cols-4 gap-8">

{/* LEFT PANEL */}

<div className="bg-white/5 border border-white/10 rounded-3xl p-6">

<h2 className="text-xl font-semibold mb-6">
Progress
</h2>

<div className="space-y-4">

{Array.from({ length: 10 }).map((_, index) => (

<div
key={index}
className={`p-3 rounded-xl font-medium

${
index < currentQuestion
? "bg-green-600"
: index === currentQuestion
? "bg-blue-600"
: "bg-white/5"
}
`}
>

{index < currentQuestion ? "✓ " : ""}

Question {index + 1}

</div>

))}

</div>

</div>


{/* CENTER */}

<div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8">

<div className="flex justify-between mb-8">

<h2 className="text-3xl font-bold">
Question {currentQuestion+1}
</h2>

<span className="text-gray-400">
{currentQuestion + 1} / 10
</span>

</div>


<div className="bg-black/30 border border-white/10 rounded-3xl p-8 mb-8">

<p className="text-xl leading-relaxed text-gray-200">

{loadingQuestion
  ? "Generating interview..."
  : questions.length > 0
    ? questions[currentQuestion].question
    : "No question loaded"}

</p>

</div>


<textarea

rows={10}

value={answer}

onChange={(e)=>setAnswer(e.target.value)}

placeholder="Write your answer here..."

className="w-full bg-black/30 border border-white/10 rounded-3xl p-6 outline-none resize-none"

/>


<div className="flex justify-between mt-8">

<button
disabled
className="px-6 py-3 rounded-xl bg-white/5 text-gray-500 cursor-not-allowed"
>
Previous
</button>

<button
onClick={handleNext}
disabled={loadingQuestion}
className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500"
>

{loadingQuestion ? "Loading..." : "Submit Answer"}

</button>

</div>

</div>


{/* RIGHT PANEL */}

<div className="bg-white/5 border border-white/10 rounded-3xl p-6">

<h2 className="text-xl font-semibold mb-6">
Interview Status
</h2>

<div className="space-y-5">

<div>

<p className="text-sm text-gray-400">
Role
</p>

<h3>
{role}
</h3>

</div>

<div>

<p className="text-sm text-gray-400">
Difficulty
</p>

<h3>
{difficulty}
</h3>

</div>

<div>

<p className="text-sm text-gray-400">
Questions
</p>

<h3>
10
</h3>

</div>

<div>

<p className="text-sm text-gray-400">
Answered
</p>

<h3>
{currentQuestion}
</h3>

</div>

<div>

<p className="text-sm text-gray-400">
Remaining
</p>

<h3>
{10 - currentQuestion}
</h3>

</div>

<div>

<p className="text-sm text-gray-400">
Status
</p>

<h3 className="text-green-400">
In Progress
</h3>

</div>

</div>

</div>

</div>

</main>

)

}
}