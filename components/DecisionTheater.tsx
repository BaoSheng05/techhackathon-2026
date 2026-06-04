"use client";

import { useEffect, useMemo, useState } from "react";
import {
  buildDecisionTheaterStory,
  decisionTheaterScenarios,
  judgeModeStory,
  type TheaterStep,
  type TheaterTone,
} from "@/lib/wow-engagement";

export function DecisionTheater() {
  const [selectedScenarioId, setSelectedScenarioId] = useState(decisionTheaterScenarios[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [judgeModeOpen, setJudgeModeOpen] = useState(false);

  const selectedScenario =
    decisionTheaterScenarios.find((scenario) => scenario.id === selectedScenarioId) ?? decisionTheaterScenarios[0];
  const story = useMemo(() => buildDecisionTheaterStory(selectedScenario), [selectedScenario]);
  const activeStep = story.steps[activeStepIndex] ?? story.steps[0];

  useEffect(() => {
    if (!isRunning) return;

    if (activeStepIndex >= story.steps.length - 1) {
      setIsRunning(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveStepIndex((current) => Math.min(current + 1, story.steps.length - 1));
    }, 1250);

    return () => window.clearTimeout(timer);
  }, [activeStepIndex, isRunning, story.steps.length]);

  function selectScenario(scenarioId: string) {
    setSelectedScenarioId(scenarioId);
    setActiveStepIndex(0);
    setIsRunning(false);
  }

  function runDemo() {
    setActiveStepIndex(0);
    setIsRunning(true);
  }

  function launchJudgeMode() {
    setJudgeModeOpen(true);
    setIsRunning(false);
  }

  return (
    <section className="bg-[#14231b] px-5 py-16 text-white md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-citrine">WOW Factor Demo</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
              ProofPath Live Decision Theater
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/68">
              A judge-ready walkthrough that turns Career DNA, proof, JD risk signals, company trust signals,
              and internship value into one transparent decision story.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={launchJudgeMode}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-citrine px-5 py-3 text-sm font-bold text-ink shadow-[0_10px_32px_rgba(212,167,44,0.25)] transition hover:bg-[#e0b63e] hover:-translate-y-0.5"
              >
                <span>🎬</span>
                Launch Judge Mode
              </button>
              <button
                type="button"
                onClick={runDemo}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/18 bg-white/8 px-5 py-3 text-sm font-bold text-white transition hover:border-white/35 hover:bg-white/14"
              >
                <span>⚡</span>
                Run Signal Cascade
              </button>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <TheaterStat value={story.finalScore.toString()} label="Final score" />
            <TheaterStat value={story.positiveSignalCount.toString()} label="Proof signals" />
            <TheaterStat value={story.riskSignalCount.toString()} label="Risk signals" />
          </div>
        </div>

        <div className="mt-9 grid gap-6 xl:grid-cols-[300px_1fr_360px]">
          <aside className="flex flex-col gap-3">
            {decisionTheaterScenarios.map((scenario) => {
              const isSelected = scenario.id === selectedScenarioId;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => selectScenario(scenario.id)}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-citrine bg-citrine text-ink shadow-[0_8px_30px_rgba(212,167,44,0.22)]"
                      : "border-white/12 bg-white/7 text-white hover:border-white/25 hover:bg-white/12"
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-[0.14em] opacity-65">{scenario.studentName}</p>
                  <h3 className="mt-2 text-lg font-bold leading-6">{scenario.targetRole}</h3>
                  <p className="mt-2 text-sm leading-5 opacity-70">{scenario.companyName}</p>
                </button>
              );
            })}
            <div className="rounded-xl border border-white/12 bg-white/7 p-4 text-xs leading-5 text-white/60">
              All signals in this theater are mock, simulated, and rule-based for the MVP.
            </div>
          </aside>

          <div className="rounded-2xl border border-white/12 bg-white/8 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.24)] md:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-citrine">Signal Cascade</p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight">{selectedScenario.identity}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/62">{selectedScenario.oneLineContext}</p>
              </div>
              <button
                type="button"
                onClick={runDemo}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-citrine/45 bg-citrine/12 px-5 py-3 text-sm font-bold text-citrine transition hover:bg-citrine hover:text-ink hover:-translate-y-0.5"
              >
                <span>{isRunning ? "▶" : "⚡"}</span>
                {isRunning ? "Running" : "Run Live Demo"}
              </button>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-5">
              {story.steps.map((step, index) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => {
                    setActiveStepIndex(index);
                    setIsRunning(false);
                  }}
                  className={`min-h-[112px] rounded-xl border p-3 text-left transition-all ${
                    index === activeStepIndex
                      ? "border-citrine bg-citrine text-ink"
                      : index < activeStepIndex
                        ? "border-fern/50 bg-fern/20 text-white"
                        : "border-white/12 bg-white/7 text-white/65 hover:border-white/25 hover:bg-white/12"
                  }`}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-65">{step.module}</p>
                  <p className="mt-2 text-sm font-bold leading-5">{step.label}</p>
                  <p className={`mt-3 text-xl font-bold ${deltaTextColor(step.delta, index === activeStepIndex)}`}>
                    {formatDelta(step.delta)}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-[220px_1fr]">
              <ScoreStage score={activeStep.scoreAfterStep} label={activeStep.module} />
              <ActiveStepPanel step={activeStep} />
            </div>
          </div>

          <aside className="flex flex-col gap-4">
            <div className={`rounded-2xl border p-5 ${recommendationStyle(selectedScenario.recommendation)}`}>
              <p className="text-xs font-bold uppercase tracking-[0.14em] opacity-65">Recommendation</p>
              <h3 className="mt-3 text-3xl font-bold tracking-tight">{selectedScenario.recommendation}</h3>
              <p className="mt-3 text-sm font-semibold opacity-70">{story.readinessLevel}</p>
              <p className="mt-5 rounded-xl bg-white/70 p-4 text-sm leading-6 text-ink/68">
                {selectedScenario.nextAction}
              </p>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/8 p-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-citrine">Clarify Questions</p>
              <div className="mt-4 flex flex-col gap-2.5">
                {selectedScenario.clarifyQuestions.map((question) => (
                  <p key={question} className="rounded-xl bg-white/10 px-4 py-3 text-sm leading-6 text-white/72">
                    {question}
                  </p>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-4">
          <Guardrail label="Autonomy" detail="No fake scarcity or hidden pressure." />
          <Guardrail label="Competence" detail="Every action shows a score reason." />
          <Guardrail label="Clarity" detail="Risk language stays careful and non-definitive." />
          <Guardrail label="Closure" detail="Each scan ends with a next question." />
        </div>
      </div>
      {judgeModeOpen ? <JudgeModeOverlay onClose={() => setJudgeModeOpen(false)} /> : null}
    </section>
  );
}

function JudgeModeOverlay({ onClose }: { onClose: () => void }) {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const activeScene = judgeModeStory.scenes[activeSceneIndex] ?? judgeModeStory.scenes[0];
  const isFinalScene = activeSceneIndex === judgeModeStory.scenes.length - 1;
  const progress = Math.round(((activeSceneIndex + 1) / judgeModeStory.scenes.length) * 100);

  useEffect(() => {
    if (!isPlaying) return;

    if (isFinalScene) {
      setIsPlaying(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setActiveSceneIndex((current) => Math.min(current + 1, judgeModeStory.scenes.length - 1));
    }, 1800);

    return () => window.clearTimeout(timer);
  }, [activeSceneIndex, isFinalScene, isPlaying]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") {
        setIsPlaying(false);
        setActiveSceneIndex((current) => Math.min(current + 1, judgeModeStory.scenes.length - 1));
      }
      if (event.key === "ArrowLeft") {
        setIsPlaying(false);
        setActiveSceneIndex((current) => Math.max(current - 1, 0));
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function restartShow() {
    setActiveSceneIndex(0);
    setIsPlaying(true);
  }

  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-[#07100c]/96 px-4 py-5 text-white backdrop-blur-xl md:px-8">
      <div className="mx-auto flex min-h-full max-w-7xl flex-col">
        <header className="flex flex-col gap-4 border-b border-white/10 pb-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-citrine">Hackathon Judge Mode</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight md:text-5xl">{judgeModeStory.title}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/58">{judgeModeStory.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((current) => !current)}
              className="rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-sm font-bold text-white transition hover:border-citrine/50 hover:bg-white/14"
            >
              {isPlaying ? "Pause" : "Play"}
            </button>
            <button
              type="button"
              onClick={restartShow}
              className="rounded-xl border border-citrine/40 bg-citrine/10 px-4 py-2.5 text-sm font-bold text-citrine transition hover:bg-citrine hover:text-ink"
            >
              Restart
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/15 bg-white/8 px-4 py-2.5 text-sm font-bold text-white/70 transition hover:border-white/35 hover:text-white"
            >
              Close
            </button>
          </div>
        </header>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-citrine transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>

        <main className="grid flex-1 gap-5 py-6 xl:grid-cols-[260px_1fr_330px]">
          <aside className="grid gap-2 xl:block">
            {judgeModeStory.scenes.map((scene, index) => {
              const isActive = index === activeSceneIndex;
              const isDone = index < activeSceneIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => {
                    setActiveSceneIndex(index);
                    setIsPlaying(false);
                  }}
                  className={`mb-2 w-full rounded-xl border p-3 text-left transition ${
                    isActive
                      ? "border-citrine bg-citrine text-ink"
                      : isDone
                        ? "border-fern/50 bg-fern/20 text-white"
                        : "border-white/10 bg-white/7 text-white/62 hover:border-white/24 hover:bg-white/12"
                  }`}
                >
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] opacity-60">Scene {index + 1}</p>
                  <p className="mt-1.5 text-sm font-bold leading-5">{scene.title}</p>
                  <p className="mt-2 text-xs font-semibold opacity-60">Score {scene.score}</p>
                </button>
              );
            })}
          </aside>

          <section className={`judge-mode-stage rounded-3xl border p-5 md:p-8 ${judgeSceneStyle(activeScene.tone)}`}>
            <div className="grid gap-6 lg:grid-cols-[1fr_230px] lg:items-start">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] opacity-60">{activeScene.title}</p>
                <h3 className="mt-4 text-4xl font-bold tracking-tight md:text-6xl">{activeScene.subtitle}</h3>
                <p className="mt-5 max-w-2xl text-base font-semibold leading-7 opacity-70">{activeScene.judgeLine}</p>
              </div>
              <JudgeScore score={activeScene.score} />
            </div>

            <div className="mt-8 grid gap-3 md:grid-cols-3">
              {activeScene.evidence.map((item) => (
                <div key={item} className="rounded-2xl border border-white/35 bg-white/70 p-4 text-ink shadow-[0_18px_45px_rgba(0,0,0,0.10)]">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/45">Signal</p>
                  <p className="mt-2 text-sm font-bold leading-6">{item}</p>
                </div>
              ))}
            </div>

            {isFinalScene ? (
              <div className="mt-8 rounded-2xl border border-fern/30 bg-[#eef8ef] p-5 text-ink">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-fern">Final Verdict</p>
                <h4 className="mt-2 text-3xl font-bold tracking-tight">{judgeModeStory.finalVerdict}</h4>
                <p className="mt-3 text-sm leading-6 text-ink/62">
                  Demo-safe boundary: every trust signal shown here is simulated, mock, or rule-based for MVP storytelling.
                </p>
              </div>
            ) : null}
          </section>

          <aside className="flex flex-col gap-4">
            <div className="rounded-2xl border border-white/12 bg-white/8 p-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-citrine">Judge Script</p>
              <div className="mt-4 flex flex-col gap-2.5">
                {judgeModeStory.demoScript.map((line, index) => (
                  <p
                    key={line}
                    className={`rounded-xl px-4 py-3 text-sm leading-6 ${
                      index === Math.min(activeSceneIndex, judgeModeStory.demoScript.length - 1)
                        ? "bg-citrine text-ink font-bold"
                        : "bg-white/8 text-white/62"
                    }`}
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/8 p-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-citrine">Why Judges Remember It</p>
              <div className="mt-4 grid gap-2.5">
                <ProofPoint label="Narrative" value="Not a feature tour; a decision movie." />
                <ProofPoint label="Trust" value="Careful risk language, no fake verification claims." />
                <ProofPoint label="Proof" value="Shows why students need evidence, not resume claims." />
                <ProofPoint label="Action" value="Ends with a next step the student can actually take." />
              </div>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}

function JudgeScore({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 58;
  const strokeDash = (score / 100) * circumference;

  return (
    <div className="grid place-items-center rounded-2xl bg-ink p-5 text-white shadow-[0_20px_60px_rgba(0,0,0,0.22)]">
      <div className="relative h-[170px] w-[170px]">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 130 130">
          <circle cx="65" cy="65" r="58" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="12" />
          <circle
            key={score}
            className="theater-score-ring"
            cx="65"
            cy="65"
            r="58"
            fill="none"
            stroke="#d4a72c"
            strokeWidth="12"
            strokeDasharray={`${strokeDash} ${circumference}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-5xl font-bold">{score}</p>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/45">ProofPath</p>
        </div>
      </div>
    </div>
  );
}

function ProofPoint({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/8 p-3">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/35">{label}</p>
      <p className="mt-1.5 text-sm font-semibold leading-5 text-white/72">{value}</p>
    </div>
  );
}

function TheaterStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-white/12 bg-white/8 px-5 py-4">
      <p className="text-3xl font-bold text-citrine">{value}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-white/45">{label}</p>
    </div>
  );
}

function ScoreStage({ score, label }: { score: number; label: string }) {
  const circumference = 2 * Math.PI * 52;
  const strokeDash = (score / 100) * circumference;

  return (
    <div className="grid place-items-center rounded-xl bg-[#0f1b15] p-5">
      <div className="relative h-[150px] w-[150px]">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="12" />
          <circle
            key={`${label}-${score}`}
            className="theater-score-ring"
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="#d4a72c"
            strokeWidth="12"
            strokeDasharray={`${strokeDash} ${circumference}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-4xl font-bold text-white">{score}</p>
          <p className="text-xs font-semibold text-white/45">live score</p>
        </div>
      </div>
      <p className="mt-3 text-center text-xs font-bold uppercase tracking-[0.14em] text-white/50">{label}</p>
    </div>
  );
}

function ActiveStepPanel({ step }: { step: TheaterStep }) {
  return (
    <article className={`rounded-xl border p-5 ${toneStyle(step.tone)}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] opacity-60">{step.module}</p>
          <h3 className="mt-3 text-2xl font-bold tracking-tight">{step.headline}</h3>
        </div>
        <span className="rounded-xl bg-white/70 px-4 py-2 text-lg font-bold text-ink">
          {formatDelta(step.delta)}
        </span>
      </div>
      <p className="mt-4 text-sm leading-6 opacity-70">{step.detail}</p>
    </article>
  );
}

function Guardrail({ label, detail }: { label: string; detail: string }) {
  return (
    <div className="rounded-xl border border-white/12 bg-white/7 p-4">
      <p className="text-sm font-bold text-citrine">{label}</p>
      <p className="mt-2 text-xs leading-5 text-white/58">{detail}</p>
    </div>
  );
}

function formatDelta(delta: number) {
  return `${delta >= 0 ? "+" : ""}${delta}`;
}

function deltaTextColor(delta: number, active: boolean) {
  if (active) return "text-ink";
  return delta >= 0 ? "text-citrine" : "text-[#ffb49b]";
}

function toneStyle(tone: TheaterTone) {
  if (tone === "risk") return "border-clay/35 bg-[#fff0ed] text-clay";
  if (tone === "trust") return "border-fern/35 bg-[#eef8ef] text-ink";
  if (tone === "decision") return "border-citrine/45 bg-[#fffaf0] text-ink";
  return "border-fern/35 bg-[#eef8ef] text-ink";
}

function recommendationStyle(recommendation: string) {
  if (recommendation === "Apply Now") return "border-fern/35 bg-[#eef8ef] text-ink";
  if (recommendation === "Avoid For Now") return "border-clay/35 bg-[#fff0ed] text-clay";
  return "border-citrine/45 bg-[#fffaf0] text-ink";
}

function judgeSceneStyle(tone: TheaterTone) {
  if (tone === "risk") return "border-clay/45 bg-[#fff0ed] text-clay";
  if (tone === "trust") return "border-fern/45 bg-[#eef8ef] text-ink";
  if (tone === "decision") return "border-citrine/50 bg-[#fffaf0] text-ink";
  return "border-fern/45 bg-[#eef8ef] text-ink";
}
