"use client";

import { TestRigFigure } from "./examples/test-rig/figure";

export function TestRigObject() {
  return (
    <div className="test-rig-object iso" data-theme="light" aria-label="Mô hình thử nghiệm tương tác Anatomy: nhấn và kéo nút kính để quan sát phản ứng của lò xo và đồng hồ đo">
      <TestRigFigure />
    </div>
  );
}
