"use client";

import { useState } from "react";
import type { products } from "../content/platform";
import { Icon } from "./icons";

type Product = (typeof products)[number];
const symbols = {
  crm: "factory", "rail-maintenance": "tool", transload: "train",
  tms: "truck", "industrial-switching": "switch", flagging: "pin",
};

export function ProductExample({ slug, record, steps }: Pick<Product, "slug" | "record" | "steps">) {
  const [index, setIndex] = useState(0);
  const [stage, heading, description, fields] = steps[index];
  const next = (index + 1) % steps.length;
  return <div className="example">
    <div className="example-nav" role="group" aria-label="Choose a step">
      {steps.map(([label], i) => <button key={label} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
        <span>{i + 1}</span>{label}
      </button>)}
    </div>
    <div className="example-copy" aria-live="polite">
      <h3>{heading}</h3>
      <p>{description}</p>
      <button type="button" className="text-link" onClick={() => setIndex(next)}>
        {next ? `Next step · ${steps[next][0]}` : "Start again"} <Icon name="arrow" size={16} />
      </button>
    </div>
    <figure className="sample-record">
      <div className="record-sheet">
        <div className="record-heading"><Icon name={symbols[slug]} size={20} /><strong>{record}</strong></div>
        <div className="record-stage">{stage}<span>Step {index + 1} of {steps.length}</span></div>
        <dl>{fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
      <figcaption>This mockup uses fictional data to illustrate the work.</figcaption>
    </figure>
  </div>;
}
