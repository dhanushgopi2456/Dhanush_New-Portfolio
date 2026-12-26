import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send, Bot, User, RefreshCw } from 'lucide-react';
import { RESUME_DATA } from '../data/resumeData';
import { ButtonGlare } from './ui/button-glare';

interface AiAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  sender: 'ai' | 'user';
  text: string;
}

export const AiAssistantDrawer: React.FC<AiAssistantDrawerProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: "Ask me about Dhanush's Think41 bootcamp internship, Codec Technologies experience, tech stack, projects (Veda AI Grader, Team Task Manager, FreshMart, HOS Route Planner), or education."
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const quickPrompts = [
    "Tell me about Think41 internship",
    "What is his tech stack?",
    "Summarize his featured projects",
    "List his 6 certifications"
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    // Append user message
    const updatedMessages: Message[] = [...messages, { sender: 'user', text: query }];
    setMessages(updatedMessages);
    if (!textToSend) setInputQuery('');
    setLoading(true);

    setTimeout(() => {
      let reply = "";
      const q = query.toLowerCase();

      if (q.includes('think41') || q.includes('bootcamp') || q.includes('rag') || q.includes('agent')) {
        reply = `At Think41 in Bengaluru (Nov 2026 – Dec 2026, On-site), Dhanush worked as a Full Stack Engineer (Bootcamp Internship). He built AI-powered full-stack web apps with modular React.js frontends and Python REST APIs, implemented RAG pipelines and autonomous AI Agents in Python, and enforced strict REST API schema contracts, low-latency streaming, and daily on-site code reviews.`;
      } else if (q.includes('skill') || q.includes('stack') || q.includes('tech')) {
        reply = RESUME_DATA.skillGroups.map((g) => `${g.title}: ${g.items.join(', ')}`).join('\n');
      } else if (q.includes('cgpa') || q.includes('college') || q.includes('education') || q.includes('marks')) {
        reply = `Dhanush graduated with a B.Tech in Computer Science & Engineering from Sri Vasavi Engineering College (Tadepalligudem) with a CGPA of 9.04/10 (82.88%). He also scored 96% in Intermediate and 99% in Secondary Education.`;
      } else if (q.includes('mern') || q.includes('codec') || q.includes('experience') || q.includes('work')) {
        reply = `1. Think41 — Full Stack Engineer (Bootcamp Internship), Bengaluru On-site (Nov 2026 – Dec 2026): Full-stack React + Python APIs, RAG pipelines, AI Agents, schema contracts.\n2. Codec Technologies Pvt. Ltd. — MERN Stack Developer, Remote (Jan 2026 – Mar 2026): React, Node.js, Express.js, MongoDB, JWT Auth.\n3. Sri Vasavi Engineering College — Class Representative & Operations Coordinator (Jan 2023 – Jan 2026).`;
      } else if (q.includes('yolo') || q.includes('paper') || q.includes('research') || q.includes('ai') || q.includes('vision')) {
        reply = `Dhanush published a research paper titled "Object Detection using YOLOv9" at the International Conference on Artificial Intelligence and Data Science (AIDE-2024). He built a full computer vision pipeline with PyTorch & OpenCV, deployed as a high-performance Flask web application.`;
      } else if (q.includes('cert') || q.includes('servicenow') || q.includes('azure') || q.includes('oracle') || q.includes('salesforce')) {
        reply = `Dhanush holds 6 key certifications:\n1. Salesforce Agentforce Specialist (Dec 2025)\n2. ServiceNow Certified System Administrator (CSA) (Sep 2025)\n3. ServiceNow Certified Application Developer (CAD) (Oct 2025)\n4. Oracle Cloud Infrastructure 2025 DevOps Professional (July 2025)\n5. Microsoft Azure AI Fundamentals (AI-900) (May 2024)\n6. NPTEL Data Structures & Algorithms using Java (Oct 2024)`;
      } else if (q.includes('veda') || q.includes('grader')) {
        reply = `VedaAI is Dhanush's AI-powered answer sheet evaluation platform built with Next.js, TypeScript, and Google Gemini Vision. It extracts questions from exam papers, maps handwritten answers with bounding boxes, and generates structured marks and constructive feedback.\nLive Demo: https://veda-ai-grader.vercel.app\nRepo: https://github.com/dhanushgopi2456/veda-ai-grader`;
      } else if (q.includes('freshmart') || q.includes('grocery')) {
        reply = `FreshMart is a full-stack MERN grocery e-commerce app featuring JWT authentication, dynamic cart management, and an admin inventory panel.\nLive Demo: https://fresh-mart-v2.vercel.app\nRepo: https://github.com/dhanushgopi2456/FreshMart-v2`;
      } else if (q.includes('hos') || q.includes('route') || q.includes('eld') || q.includes('truck') || q.includes('logistics')) {
        reply = `HOS Route Planner is Dhanush's commercial logistics web application built with React 19, TypeScript, Leaflet, and Node.js. It features FMCSA 11/14/30/70-hour compliance scheduling, automated rest/fuel stops, and 24-hour electronic driver log (ELD) generation.\nLive Demo: https://hos-route-planner-ruddy.vercel.app\nRepo: https://github.com/dhanushgopi2456/hos-route-planner`;
      } else if (q.includes('task') || q.includes('kanban')) {
        reply = `Team Task Manager is a collaborative Kanban workspace with Role-Based Access Controls (RBAC), real-time status updates, and custom Mongoose schemas.\nLive Demo: https://client-psi-three-59.vercel.app\nRepo: https://github.com/dhanushgopi2456/team-task-manager-v2`;
      } else if (q.includes('project')) {
        reply = `Dhanush built 5 production software & AI projects:\n1. Team Task Manager (Live: https://client-psi-three-59.vercel.app)\n2. VedaAI Grader (Live: https://veda-ai-grader.vercel.app)\n3. FreshMart (Live: https://fresh-mart-v2.vercel.app)\n4. HOS Route Planner (Live: https://hos-route-planner-ruddy.vercel.app)\n5. Object Detection YOLOv9 (AIDE-2024 Research Paper)`;
      } else {
        reply = `Dhanush Gopi Kavala is a Computer Science Engineer specializing in Full Stack MERN development, Java/Python DSA, REST API design, and Computer Vision. You can reach him at ${RESUME_DATA.personal.email} or ${RESUME_DATA.personal.phone}!`;
      }

      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
      setLoading(false);
    }, 550);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-2xl">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 26, stiffness: 220 }}
        className="w-full max-w-md bg-slate-900/95 border-l border-white/10 h-full flex flex-col shadow-2xl relative backdrop-blur-2xl"
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-purple-600/20 text-purple-400 border border-purple-500/30 shadow-lg shadow-purple-600/20">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-extrabold text-white text-base">Dhanush's AI Assistant</h3>
              <p className="text-xs font-mono text-purple-300">Resume & Credentials AI</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="relative overflow-hidden group p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <ButtonGlare radius={12} intensity={0.3} />
            <span className="relative z-10">
              <X className="w-5 h-5" />
            </span>
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'ai' && (
                <div className="w-8 h-8 rounded-full bg-purple-600/20 text-purple-400 border border-purple-500/30 flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-[82%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-none shadow-md shadow-blue-600/25'
                    : 'bg-slate-950/90 border border-white/10 text-slate-200 rounded-tl-none whitespace-pre-line shadow-lg'
                }`}
              >
                {m.text}
              </div>

              {m.sender === 'user' && (
                <div className="w-8 h-8 rounded-full bg-blue-600/20 text-cyan-400 border border-blue-500/30 flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-purple-400 font-mono italic">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Analyzing resume database...</span>
            </div>
          )}
        </div>

        {/* Quick Prompts */}
        <div className="p-3 border-t border-white/10 bg-slate-950/70 flex flex-wrap gap-1.5">
          {quickPrompts.map((prompt, pIdx) => (
            <button
              key={pIdx}
              onClick={() => handleSend(prompt)}
              className="relative overflow-hidden group px-2.5 py-1 rounded-xl bg-slate-800/80 hover:bg-purple-600/20 border border-slate-700/80 text-slate-300 text-[11px] transition-colors text-left"
            >
              <ButtonGlare radius={12} intensity={0.25} frontColor={{ r: 0.7, g: 0.3, b: 0.9, a: 1 }} />
              <span className="relative z-10">{prompt}</span>
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-white/10 bg-slate-950/90">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about MERN, YOLOv9, CGPA, projects..."
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500 font-mono"
            />
            <button
              type="submit"
              className="relative overflow-hidden group p-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-500 hover:to-indigo-500 transition-all shadow-md"
            >
              <ButtonGlare radius={12} intensity={0.5} frontColor={{ r: 0.7, g: 0.3, b: 0.9, a: 1 }} />
              <span className="relative z-10">
                <Send className="w-4 h-4" />
              </span>
            </button>
          </form>
        </div>

      </motion.div>
    </div>
  );
};
