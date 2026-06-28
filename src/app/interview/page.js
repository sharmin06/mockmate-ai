"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const QUESTION_BANK = {
  "Frontend Developer": [
    "Explain how React's Virtual DOM works.",
    "Difference between useEffect and useLayoutEffect?",
    "Explain React reconciliation.",
    "What are controlled components?",
    "Explain closures.",
    "What is event delegation?",
    "Difference between let var and const?",
    "What is memoization?",
    "Explain React hooks.",
    "How does React optimize performance?"
  ],

  "Backend Developer": [
    "What is REST API?",
    "Explain middleware.",
    "Difference between SQL and NoSQL?",
    "Explain JWT.",
    "What is indexing?",
    "What is caching?",
    "PUT vs PATCH?",
    "Explain rate limiting.",
    "What are microservices?",
    "Explain Node event loop."
  ],

  "Full Stack Developer": [
    "Explain MERN architecture.",
    "How does frontend communicate with backend?",
    "What is authentication?",
    "What is CORS?",
    "REST vs GraphQL?",
    "Session vs JWT?",
    "Explain CRUD.",
    "What is state management?",
    "What is MVC?",
    "How do you deploy apps?"
  ],

  "React Developer": [
    "Explain hooks.",
    "What is useMemo?",
    "What is useCallback?",
    "Context API?",
    "Difference between state and props?",
    "Explain Suspense.",
    "What is lazy loading?",
    "Controlled components?",
    "What is StrictMode?",
    "Explain reconciliation."
  ],

  "Node.js Developer": [
    "Explain event loop.",
    "What are promises?",
    "Async await?",
    "Middleware?",
    "What is Express?",
    "What are streams?",
    "JWT?",
    "Error handling?",
    "Clustering?",
    "Sync vs async?"
  ],

  "JavaScript Developer": [
    "Explain closures.",
    "Hoisting?",
    "Difference between == and ===?",
    "What are promises?",
    "Explain debounce.",
    "Explain throttle.",
    "Event bubbling?",
    "Event delegation?",
    "Async await?",
    "Callback functions?"
  ],

  "Python Developer": [
    "Difference between list and tuple?",
    "What are decorators?",
    "Generators?",
    "Lambda functions?",
    "Modules?",
    "PEP8?",
    "Dictionaries?",
    "Exception handling?",
    "Deep copy vs shallow copy?",
    "Explain OOP."
  ],

  "Java Developer": [
    "What is JVM?",
    "Interface vs abstract class?",
    "Polymorphism?",
    "Inheritance?",
    "Collections?",
    "Multithreading?",
    "Encapsulation?",
    "Overloading?",
    "Overriding?",
    "Exception handling?"
  ],

  "AI/ML Engineer": [
    "What is overfitting?",
    "Supervised vs unsupervised learning?",
    "Gradient descent?",
    "Linear regression?",
    "Bias vs variance?",
    "Neural networks?",
    "Feature engineering?",
    "Classification?",
    "Clustering?",
    "Cross validation?"
  ],

  "Data Analyst": [
    "What is data cleaning?",
    "Correlation vs causation?",
    "Normalization?",
    "SQL joins?",
    "Aggregation?",
    "EDA?",
    "Power BI?",
    "Pivot tables?",
    "Data visualization?",
    "Excel functions?"
  ],

  "DevOps Engineer": [
    "What is CI/CD?",
    "Docker vs Kubernetes?",
    "Terraform?",
    "Infrastructure as code?",
    "Containers?",
    "Jenkins?",
    "Load balancing?",
    "Monitoring?",
    "Scaling?",
    "Deployment pipelines?"
  ]
};

export default function InterviewPage() {

const router = useRouter();

const roles = Object.keys(QUESTION_BANK);

const [screen,setScreen]=useState("setup");

const [role,setRole]=useState("Frontend Developer");

const [difficulty,setDifficulty]=useState("Medium");

const [currentQuestion,setCurrentQuestion]=useState(0);

const [answer,setAnswer]=useState("");

const [answers,setAnswers]=useState([]);

const [seconds,setSeconds]=useState(0);

const [feedback, setFeedback] = useState(null);

useEffect(()=>{

if(screen!=="interview") return;

const timer=setInterval(()=>{
setSeconds(prev=>prev+1);
},1000);

return ()=>clearInterval(timer);

},[screen]);


const formatTime=()=>{

const mins=String(Math.floor(seconds/60)).padStart(2,"0");

const secs=String(seconds%60).padStart(2,"0");

return `${mins}:${secs}`;

};


const handleNext=()=>{

if(answer.trim()==="") return;

const updatedAnswers=[
...answers,
{
question:QUESTION_BANK[role][currentQuestion],
answer
}
];

setAnswers(updatedAnswers);

setAnswer("");

if (currentQuestion === QUESTION_BANK[role].length - 1) {

 const user = JSON.parse(localStorage.getItem("mockmate_user"));

fetch("/api/evaluate", {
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
})

    .then((res) => res.json())
    .then((data) => {
      console.log("Gemini Response:", data);

      setFeedback(data);

      setScreen("completed");
    })
    .catch((err) => {
      console.error(err);
      alert("Failed to evaluate interview.");
    });

  return;
}

setCurrentQuestion(prev=>prev+1);

};


const handlePrevious=()=>{

if(currentQuestion===0) return;

setCurrentQuestion(prev=>prev-1);

setAnswer("");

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
onClick={()=>setScreen("interview")}
className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-500"
>

Start Interview

</button>

</div>

</div>

</main>

)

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

{QUESTION_BANK[role].map((_,index)=>(

<div
key={index}
className={`p-3 rounded-xl font-medium

${index<currentQuestion
?"bg-green-600"
:index===currentQuestion
?"bg-blue-600"
:"bg-white/5"
}

`}
>

{index<currentQuestion?"✓ ":""}

Question {index+1}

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
{currentQuestion+1} / {QUESTION_BANK[role].length}
</span>

</div>


<div className="bg-black/30 border border-white/10 rounded-3xl p-8 mb-8">

<p className="text-xl leading-relaxed text-gray-200">

{QUESTION_BANK[role][currentQuestion]}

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

onClick={handlePrevious}

className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20"

>

Previous

</button>

<button

onClick={handleNext}

className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500"

>

Submit Answer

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
{QUESTION_BANK[role].length}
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
{QUESTION_BANK[role].length-currentQuestion}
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

if(screen==="completed"){

return(

<main className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-indigo-950 text-white flex items-center justify-center">

<div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center max-w-xl">

<h1 className="text-5xl font-bold mb-6">
Interview Completed 🎉
</h1>

<p className="text-gray-400 mb-4">
Role: {role}
</p>

<p className="text-gray-400 mb-4">
Difficulty: {difficulty}
</p>

<p className="text-gray-400 mb-4">
Questions Answered: {QUESTION_BANK[role].length}
</p>

<p className="text-gray-400 mb-10">
Time Taken: {formatTime()}
</p>

<div className="flex gap-5 justify-center">

<button
onClick={()=>window.location.reload()}
className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500"
>

Restart

</button>

<button
onClick={()=>router.push("/dashboard")}
className="px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20"
>

Dashboard

</button>

</div>

</div>

</main>

)

}

}