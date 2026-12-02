"use client";

import "./kit/iso.css";
import { TestRigFigure } from "./examples/test-rig/figure";

export function TestRigObject() {
  return (
    <div className="test-rig-object iso" data-theme="light">
      <TestRigFigure />
    </div>
  );
}
