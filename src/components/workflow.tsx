"use client";

import { useState } from "react";
import type { Content } from "@/content/en";

export function Workflow({
  work,
  label,
}: {
  work: Pick<Content["work"], "steps" | "stepDetails" | "button" | "reset">;
  label: string;
}) {
  const [step, setStep] = useState(0);
  return (
    <div className="workflow" data-section-motion>
      <div className="workflow-meta">
        <span>{label}</span>
        <span>
          {String(step + 1).padStart(2, "0")} /{" "}
          {String(work.steps.length).padStart(2, "0")}
        </span>
      </div>
      <ol className="workflow-steps">
        {work.steps.map((title, index) => (
          <li key={title}>
            <button
              type="button"
              onClick={() => setStep(index)}
              aria-current={index === step ? "step" : undefined}
            >
              <span className="step-number" aria-hidden="true">
                {index + 1}
              </span>
              <span>{title}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="workflow-detail" aria-live="polite" aria-atomic="true">
        <h3>{work.steps[step]}</h3>
        <p>{work.stepDetails[step]}</p>
      </div>
      <div className="workflow-control">
        <button
          type="button"
          className="button"
          onClick={() => setStep((step + 1) % work.steps.length)}
        >
          {step === work.steps.length - 1 ? work.reset : work.button}
        </button>
      </div>
    </div>
  );
}
