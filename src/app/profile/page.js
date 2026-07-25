"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


export default function ProfilePage(){

const router = useRouter();

const [user,setUser]=useState(null);
const [interviews,setInterviews]=useState([]);
const [loading,setLoading]=useState(true);



useEffect(()=>{

  async function loadProfile(){

    try{

      const res = await fetch("/api/profile");

      const data = await res.json();


      if(!data.success){

        router.push("/login");
        return;

      }


      setUser(data.user);

      fetchInterviews();


    }
    catch(error){

      console.error("Profile error:",error);

      router.push("/login");

    }

  }


  loadProfile();


},[]);





const fetchInterviews = async()=>{

try{


const res = await fetch("/api/interviews");


const data = await res.json();



const parsed=(data.interviews || []).map(item=>{


let feedback={};


try{

feedback=JSON.parse(item.feedback);

}
catch{

feedback={};

}



return{

...item,

overallScore:
feedback.overallScore ?? item.score ?? 0,

technicalScore:
feedback.technicalScore ?? 0,

communicationScore:
feedback.communicationScore ?? 0,

confidenceScore:
feedback.confidenceScore ?? 0

};


});



setInterviews(parsed);


}
catch(error){

console.error("Interview fetch error:",error);

}
finally{

setLoading(false);

}

};






if(loading){

return(

<div className="min-h-screen flex items-center justify-center bg-[#0F0A0D] text-white">

Loading Profile...

</div>

)

}





const total = interviews.length;



const average =
total
?
Math.round(
interviews.reduce(
(sum,i)=>sum+i.overallScore,
0
)/total
)
:
0;




const best =
total
?
Math.max(...interviews.map(i=>i.overallScore))
:
0;




const roles={};


interviews.forEach(item=>{

const role=item.role || "Unknown";

roles[role]=(roles[role]||0)+1;

});



const mainRole =
Object.keys(roles).length
?
Object.keys(roles).sort(
(a,b)=>roles[b]-roles[a]
)[0]
:
"No practice yet";






return(

<main className="min-h-screen bg-[#0F0A0D] text-white relative overflow-hidden">


<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-pink-600/20 blur-[180px]" />



<div className="relative max-w-6xl mx-auto px-6 py-10">



<div className="flex justify-between items-center mb-8">


<div>

<h1 className="text-4xl font-bold">
Profile
</h1>

<p className="text-gray-400 mt-2">
Your interview growth journey
</p>

</div>



<button

onClick={()=>router.push("/dashboard")}

className="px-5 py-2 rounded-xl bg-pink-500/10 border border-pink-500/40 text-pink-300 hover:bg-pink-500/20 transition font-medium"

>

Dashboard

</button>


</div>






<div className="p-8 rounded-3xl bg-[#181118] border border-white/10">


<div className="flex flex-col md:flex-row items-center gap-6">



<div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-500 to-rose-400 flex items-center justify-center text-4xl font-bold">

{user?.name?.charAt(0).toUpperCase()}

</div>



<div>

<h2 className="text-3xl font-bold">
{user?.name}
</h2>


<p className="text-gray-400">
{user?.email}
</p>


<p className="text-pink-400 mt-2">
AI Interview Candidate
</p>


</div>


</div>


</div>





<div className="grid md:grid-cols-3 gap-6 mt-8">


<Card title="Interviews Completed" value={total}/>


<Card title="Average Score" value={`${average}%`}/>


<Card title="Best Performance" value={`${best}%`}/>


</div>





<div className="mt-8 p-6 rounded-3xl bg-[#181118] border border-white/10">


<h2 className="text-xl font-semibold mb-5">
Interview Readiness
</h2>


<Progress
label="Overall Performance"
value={average}
/>


<Progress
label="Best Achievement"
value={best}
/>


</div>






<div className="mt-8 p-6 rounded-3xl bg-[#181118] border border-white/10">


<h2 className="text-xl font-semibold mb-5">
Achievements
</h2>



<div className="flex flex-wrap gap-3">


{
total>=1 &&
<Badge text="First Interview Completed"/>
}


{
total>=5 &&
<Badge text="Consistent Learner"/>
}


{
average>=80 &&
<Badge text="Interview Ready"/>
}



{
total===0 &&
<p className="text-gray-400">
Complete interviews to unlock badges.
</p>
}



</div>


</div>







<div className="mt-8 p-6 rounded-3xl bg-[#181118] border border-white/10">


<h2 className="text-xl font-semibold">
Primary Focus
</h2>


<p className="text-pink-400 text-2xl font-bold mt-3">

{mainRole}

</p>


</div>






<div className="mt-8">


<h2 className="text-xl font-semibold mb-5">
Recent Interviews
</h2>



<div className="space-y-4">


{
interviews.slice(0,3).map((item,index)=>(


<div

key={index}

className="p-5 rounded-2xl bg-[#181118] border border-white/10 flex justify-between"

>


<div>

<p className="font-semibold">
{item.role}
</p>


<p className="text-gray-400 text-sm">
Completed Practice Session
</p>


</div>


<p className="text-pink-400 font-bold">

{item.overallScore}%

</p>


</div>


))
}


</div>


</div>





</div>


</main>

)


}






function Card({title,value}){

return(

<div className="p-6 rounded-2xl bg-[#181118] border border-white/10">

<p className="text-gray-400 text-sm">
{title}
</p>

<h3 className="text-3xl font-bold mt-3">
{value}
</h3>

</div>

)

}





function Progress({label,value}){

return(

<div className="mb-5">

<div className="flex justify-between text-sm text-gray-400">

<span>{label}</span>

<span>{value}%</span>

</div>


<div className="h-2 bg-black/40 rounded-full mt-2">

<div

className="h-full bg-gradient-to-r from-pink-500 to-rose-400 rounded-full"

style={{width:`${Math.min(value,100)}%`}}

/>

</div>


</div>

)

}





function Badge({text}){

return(

<div className="px-4 py-2 rounded-xl bg-pink-500/10 border border-pink-500/30 text-pink-300 text-sm">

{text}

</div>

)

}