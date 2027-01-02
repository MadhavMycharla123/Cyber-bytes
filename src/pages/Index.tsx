import { useState } from 'react';
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const drills = [
  { topic:'Identity',signal:'12 failed sign-ins, then a success from a new device',detail:'A user usually connects from a managed laptop. The successful login came from an unfamiliar network.',options:['Close the alert because sign-in succeeded','Check MFA events, device history and the user’s activity','Block the entire network immediately'],correct:1,why:'A successful login can follow a compromised password. Correlate the device and MFA records and verify with the user through a trusted channel.'},
  { topic:'Email',signal:'A payroll message asks for urgent verification',detail:'The display name matches HR, but the reply address belongs to an unfamiliar domain.',options:['Report it and preserve the message headers','Follow the link to test the form','Forward it to the whole team'],correct:0,why:'Preserve the original evidence and use the approved reporting channel. Verify the request independently.'},
  { topic:'Endpoint',signal:'Multiple files renamed within a minute',detail:'An endpoint alert reports unusual writes and an unexpected process on a finance laptop.',options:['Delete the logs','Wait for the next daily report','Escalate immediately and follow the containment playbook'],correct:2,why:'Rapid file changes may indicate ongoing harm. Escalate with the host, user, process and timestamps. Follow approved isolation procedures.'}
];
function TriagePractice(){
  const [step,setStep]=useState(0);
  const [answers,setAnswers]=useState<number[]>([]);
  const d=drills[step], picked=answers[step], done=picked!==undefined;
  const score=answers.filter((a,i)=>drills[i]?.correct===a).length;
  return <section aria-label="SOC practice" className="px-4 py-14" id="triage-practice">
    <div className="mx-auto max-w-5xl grid gap-8 md:grid-cols-2 rounded-3xl border border-cyan-300/20 p-6 md:p-10 text-slate-100" style={{background:'linear-gradient(125deg,#0b313d,#0b1222 70%)'}}>
      <div><p className="text-cyan-300 font-mono text-xs tracking-widest">SOC PRACTICE · {step+1} / {drills.length}</p>
      <div className="flex gap-2 my-5" aria-hidden="true">{drills.map((q,i)=><span key={q.topic} className="h-1 flex-1 rounded" style={{background:i<=step?'#5eead4':'#395066'}} />)}</div>
      <p className="text-sm text-slate-300">Simulated alert · {d.topic}</p><h2 className="mt-2 text-2xl font-bold leading-tight">{d.signal}</h2><p className="mt-4 text-slate-300">{d.detail}</p></div>
      <div><h3 className="font-semibold mb-4">What should you do next?</h3>{d.options.map((option,i)=><button key={option} type="button" disabled={done} onClick={()=>setAnswers([...answers,i])} className="block w-full rounded-xl mb-3 p-3 text-left text-sm border hover:bg-white/10" style={{borderColor:done&&i===d.correct?'#5eead4':picked===i?'#fbbf24':'#475569'}}>{String.fromCharCode(65+i)} · {option}</button>)}
      <div role="status">{done&&<p className="text-sm leading-relaxed"><strong>{picked===d.correct?'Correct. ':'Best answer: '+String.fromCharCode(65+d.correct)+'. '}</strong>{d.why} Score: {score}/{answers.length}.</p>}</div>
      {done&&<button className="mt-5 bg-teal-200 text-slate-950 font-semibold rounded-lg px-5 py-3" onClick={()=>{if(step===drills.length-1){setAnswers([]);setStep(0)}else setStep(step+1)}}>{step===drills.length-1?'Practice again':'Next alert →'}</button>}</div>
    </div></section>;
}

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <TriagePractice />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
