"use client";

import "./kit/iso.css";
import { TestRigFigure } from "./examples/test-rig/figure";

export function TestRigObject() {
  return (
    <div className="test-rig-object iso" data-theme="light" aria-label="Anatomy interactive test rig: press and pull the glass button to see spring and dial response">
      <TestRigFigure />
    </div>
  );
}
