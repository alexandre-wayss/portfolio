import React from "react";

/** The title bar every stack window shares: striped bar, close box, title plate, zoom box. */
export function TitleBar({ title, zoom = true, children }: { title: React.ReactNode; zoom?: boolean; children?: React.ReactNode }) {
  return (
    <div className="tb">
      <span className="tb-box tb-close" aria-hidden="true" />
      <span className="tb-title">{title}</span>
      {children}
      {zoom && <span className="tb-box tb-zoom" aria-hidden="true" />}
    </div>
  );
}
