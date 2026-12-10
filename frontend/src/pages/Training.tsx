import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/apiBase";
import { useAuth } from "../lib/auth";
import { notify } from "../lib/notify";
import { ArrowLeft, BookOpen, Award, CheckCircle, Loader2, ChevronRight, Lock, Trophy, X } from "lucide-react";

interface Module {
  id: string;
  key: string;
  title: string;
  description: string;
  icon: string;
  level: string;
  order: number;
  _count?: { lessons: number; completions: number };
}

interface Lesson {
  id: string;
  title: string;
  content: string;
  order: number;
  questions: Question[];
}

interface Question {
  id: string;
  question: string;
  options: string[];
  order: number;
}

interface Completion {
  id: string;
  moduleId: string;
  score: number;
  total: number;
  passed: boolean;
  certificateCode?: string;
  completedAt: string;
  module: { key: string; title: string };
}

// ============ MODULE LIST ============
export default function Training() {
  const navigate = useNavigate();
  const { token } = useAuth() as any;
  const [modules, setModules] = useState<Module[]>([]);
  const [completions, setCompletions] = useState<Completion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(function() {
    Promise.all([
      fetch(api("/training/modules")).then(function(r) { return r.ok ? r.json() : { modules: [] }; }),
      token ? fetch(api("/training/my-progress"), { headers: { Authorization: "Bearer " + token } }).then(function(r) { return r.ok ? r.json() : { completions: [] }; }).catch(function() { return { completions: [] }; }) : Promise.resolve({ completions: [] }),
    ]).then(function(results) {
      setModules(results[0].modules || []);
      setCompletions(results[1].completions || []);
    }).finally(function() { setLoading(false); });
  }, [token]);

  function getCompletion(moduleKey: string) {
    return completions.find(function(c) { return c.module.key === moduleKey; });
  }

  const completedCount = completions.filter(function(c) { return c.passed; }).length;
  const totalCount = modules.length;

  return (
    <div className="max-w-2xl mx-auto space-y-4 pb-8">
      <div className="flex items-center justify-between">
        <button onClick={function() { navigate("/dashboard"); }} className="flex items-center gap-2 text-ink-600">
          <ArrowLeft className="w-5 h-5" /> Back
        </button>
        <h1 className="text-lg font-bold text-ink-900">Training Center</h1>
        <div className="w-8" />
      </div>

      <div className="card p-5 bg-gradient-to-br from-ink-900 to-ink-800 text-white">
        <div className="flex items-center gap-3 mb-3">
          <BookOpen className="w-8 h-8 text-plu-yellow" />
          <div>
            <h2 className="font-bold">Party Training Center</h2>
            <p className="text-xs text-white/60">Complete all modules to earn your certified cadre badge</p>
          </div>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-white/70">Progress</span>
          <span className="font-bold text-plu-yellow">{completedCount} / {totalCount} modules</span>
        </div>
        <div className="w-full bg-white/10 rounded-full h-2 mt-2">
          <div className="bg-plu-yellow h-2 rounded-full transition-all" style={{ width: (totalCount > 0 ? (completedCount / totalCount * 100) : 0) + "%" }} />
        </div>
      </div>

      {loading && (
        <div className="card p-12 text-center text-ink-500 flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin" /> Loading modules...
        </div>
      )}

      {!loading && modules.length === 0 && (
        <div className="card p-12 text-center text-ink-400">
          <BookOpen className="w-10 h-10 mx-auto mb-2 text-ink-300" />
          <p className="font-bold text-ink-700">No modules available</p>
          <p className="text-sm mt-1">Check back soon.</p>
        </div>
      )}

      {!loading && modules.length > 0 && (
        <div className="space-y-2">
          {modules.map(function(m) {
            const c = getCompletion(m.key);
            const done = c?.passed;
            return (
              <button
                key={m.id}
                onClick={function() { navigate("/training/" + m.key); }}
                className="card p-4 w-full text-left hover:ring-2 hover:ring-plu-yellow transition"
              >
                <div className="flex items-start gap-3">
                  <div className="text-3xl flex-shrink-0">{m.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-ink-900">{m.title}</h3>
                      {done && <CheckCircle className="w-4 h-4 text-emerald-600" />}
                      {!done && c && c.score > 0 && <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded">{c.score}%</span>}
                    </div>
                    <p className="text-xs text-ink-500 mt-1 line-clamp-2">{m.description}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-ink-400">
                      <span>{m._count?.lessons || 0} lessons</span>
                      <span>·</span>
                      <span className="capitalize">{m.level}</span>
                      {done && c?.certificateCode && (
                        <>
                          <span>·</span>
                          <span className="text-emerald-600 font-bold">Certificate earned</span>
                        </>
                      )}
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-ink-400 flex-shrink-0" />
                </div>
              </button>
            );
          })}
        </div>
      )}

      {completedCount > 0 && (
        <div className="card p-4 bg-emerald-50 border border-emerald-200">
          <div className="flex items-center gap-2 text-emerald-700">
            <Award className="w-5 h-5" />
            <p className="font-bold">Your Certificates</p>
          </div>
          <p className="text-xs text-emerald-600 mt-1">
            You've earned {completedCount} certificate{completedCount > 1 ? "s" : ""}. Tap a module to view or download.
          </p>
        </div>
      )}
    </div>
  );
}

// ============ MODULE DETAIL + QUIZ ============
export function TrainingModulePage() {
  const { key } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth() as any;
  const [module, setModule] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState<"lessons" | "quiz" | "result">("lessons");
  const [currentLessonIdx, setCurrentLessonIdx] = useState(0);
  const [answers, setAnswers] = useState<{ [qid: string]: number }>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);

  useEffect(function() {
    if (!key) return;
    fetch(api("/training/modules/" + key))
      .then(function(r) { return r.ok ? r.json() : null; })
      .then(function(d) { setModule(d?.module || null); })
      .catch(function() {})
      .finally(function() { setLoading(false); });
  }, [key]);

  if (loading) {
    return (
      <div className="p-8 text-center text-ink-500 flex items-center justify-center gap-2">
        <Loader2 className="w-5 h-5 animate-spin" /> Loading module...
      </div>
    );
  }

  if (!module) {
    return (
      <div className="p-8 text-center text-ink-500">
        Module not found.
        <button onClick={function() { navigate("/training"); }} className="block mx-auto mt-3 px-4 py-2 bg-plu-yellow text-ink-900 font-bold rounded-lg">
          Back to Training
        </button>
      </div>
    );
  }

  const lessons = module.lessons || [];
  const allQuestions: Question[] = [];
  for (const l of lessons) {
    for (const q of (l.questions || [])) {
      allQuestions.push({ ...q, options: q.options });
    }
  }

  async function submitQuiz() {
    setSubmitting(true);
    try {
      const r = await fetch(api("/training/quiz/" + key), {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      if (!r.ok) throw new Error();
      const d = await r.json();
      setResult(d);
      setStep("result");
      if (d.passed) notify.success("Passed! Certificate: " + d.certificateCode);
      else notify.error("Score: " + d.score + "%. Need 70% to pass.");
    } catch {
      notify.error("Quiz submission failed");
    } finally {
      setSubmitting(false);
    }
  }

  // Lessons view
  if (step === "lessons") {
    const lesson = lessons[currentLessonIdx];
    if (!lesson) {
      setStep("quiz");
      return null;
    }
    return (
      <div className="max-w-2xl mx-auto space-y-4 pb-8">
        <div className="flex items-center justify-between">
          <button onClick={function() { if (currentLessonIdx > 0) setCurrentLessonIdx(currentLessonIdx - 1); else navigate("/training"); }} className="flex items-center gap-2 text-ink-600">
            <ArrowLeft className="w-5 h-5" /> {currentLessonIdx > 0 ? "Previous" : "Back"}
          </button>
          <span className="text-xs font-bold text-ink-500">
            Lesson {currentLessonIdx + 1} of {lessons.length}
          </span>
          <div className="w-8" />
        </div>

        <div className="card p-5">
          <div className="text-3xl mb-2">{module.icon}</div>
          <h1 className="text-lg font-black text-ink-900 mb-1">{module.title}</h1>
          <p className="text-xs text-ink-500 mb-4">Lesson {currentLessonIdx + 1}: {lesson.title}</p>
          <div className="prose prose-sm max-w-none text-ink-700 leading-relaxed whitespace-pre-wrap">
            {lesson.content}
          </div>
        </div>

        <button
          onClick={function() {
            if (currentLessonIdx < lessons.length - 1) {
              setCurrentLessonIdx(currentLessonIdx + 1);
            } else {
              setStep("quiz");
            }
          }}
          className="w-full py-3 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 flex items-center justify-center gap-2"
        >
          {currentLessonIdx < lessons.length - 1 ? "Next Lesson" : "Take Quiz"}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    );
  }

  // Quiz view
  if (step === "quiz") {
    return (
      <div className="max-w-2xl mx-auto space-y-4 pb-8">
        <div className="flex items-center justify-between">
          <button onClick={function() { setStep("lessons"); setCurrentLessonIdx(lessons.length - 1); }} className="flex items-center gap-2 text-ink-600">
            <ArrowLeft className="w-5 h-5" /> Back
          </button>
          <h1 className="text-lg font-bold text-ink-900">Quiz</h1>
          <div className="w-8" />
        </div>

        <div className="card p-4 bg-blue-50 border border-blue-200">
          <p className="text-sm text-blue-800">Answer all {allQuestions.length} questions. You need 70% to pass.</p>
        </div>

        {allQuestions.map(function(q, idx) {
          const opts = Array.isArray(q.options) ? q.options : [];
          return (
            <div key={q.id} className="card p-4">
              <p className="font-bold text-ink-900 text-sm mb-3">{idx + 1}. {q.question}</p>
              <div className="space-y-2">
                {opts.map(function(opt, i) {
                  const chosen = answers[q.id] === i;
                  return (
                    <button
                      key={i}
                      onClick={function() { setAnswers({ ...answers, [q.id]: i }); }}
                      className={"w-full text-left p-3 rounded-lg border text-sm transition " + (chosen ? "border-plu-yellow bg-plu-yellow/10 font-bold" : "border-ink-200 hover:bg-ink-50")}
                    >
                      {String.fromCharCode(65 + i)}. {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        <button
          onClick={submitQuiz}
          disabled={submitting || Object.keys(answers).length < allQuestions.length}
          className="w-full py-3 bg-plu-yellow text-ink-900 font-bold rounded-xl hover:bg-yellow-300 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
          {submitting ? "Grading..." : "Submit Quiz"}
        </button>
      </div>
    );
  }

  // Result view
  return (
    <div className="max-w-2xl mx-auto space-y-4 pb-8">
      <div className={"card p-6 text-center space-y-4 " + (result?.passed ? "bg-emerald-50 border-2 border-emerald-300" : "bg-rose-50 border-2 border-rose-300")}>
        {result?.passed ? (
          <>
            <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto" />
            <h2 className="text-2xl font-black text-ink-900">Congratulations!</h2>
            <p className="text-ink-600">You passed with <strong>{result.score}%</strong></p>
            <div className="bg-white rounded-xl p-4 border border-emerald-200">
              <p className="text-xs font-bold text-ink-500 uppercase mb-1">Certificate Code</p>
              <p className="font-mono text-lg font-bold text-ink-900">{result.certificateCode}</p>
            </div>
            <p className="text-xs text-ink-500">
              Verify at /training/certificate/{result.certificateCode}
            </p>
          </>
        ) : (
          <>
            <X className="w-16 h-16 text-rose-600 mx-auto" />
            <h2 className="text-2xl font-black text-ink-900">Not quite</h2>
            <p className="text-ink-600">You scored <strong>{result?.score}%</strong>. Need 70% to pass.</p>
          </>
        )}
      </div>

      <button
        onClick={function() { navigate("/training"); }}
        className="w-full py-3 bg-ink-900 text-white font-bold rounded-xl hover:bg-ink-800"
      >
        Back to Training Center
      </button>
    </div>
  );
}