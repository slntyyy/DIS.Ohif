import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

export function Filmstrip({ items, active, select }) {
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [open, setOpen] = useState(true);
  useEffect(() => {
    setHost(document.querySelector<HTMLElement>('.dis-viewer'));
  }, []);
  if (!host || !items.length) {
    return null;
  }
  return createPortal(
    <section
      className="dis-film"
      aria-label="影像序列"
    >
      {open && (
        <div className="dis-track">
          {items.map(item => (
            <button
              type="button"
              key={item.displaySetInstanceUID}
              aria-pressed={active?.includes(item.displaySetInstanceUID)}
              title={item.description || item.modality}
              onClick={() => select(item.displaySetInstanceUID)}
            >
              <span>
                {item.imageSrc ? (
                  <img
                    src={item.imageSrc}
                    alt=""
                  />
                ) : (
                  item.modality
                )}
                <small>{item.numInstances}</small>
              </span>
              <strong>
                {item.seriesNumber} {item.description || item.modality}
              </strong>
            </button>
          ))}
        </div>
      )}
      <footer>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M1 1h7v6H1zm9 0h7v6h-7zM1 9h7v5H1zm9 0h7v5h-7zM4 16h10v1H4z" />
          </svg>
          序列 ({items.length}) {open ? '⌄' : '⌃'}
        </button>
      </footer>
    </section>,
    host
  );
}
