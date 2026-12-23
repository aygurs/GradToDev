import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Info } from 'lucide-react';

export function InfoTooltip({ label, children }: { label: string; children: string }) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const tooltip = useRef<HTMLSpanElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>();
  const pinned = useRef(false);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ left: 0, top: 0, ready: false });

  function show() {
    clearTimeout(closeTimer.current);
    setOpen(true);
  }

  function close() {
    clearTimeout(closeTimer.current);
    pinned.current = false;
    setOpen(false);
  }

  function leave() {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      if (!pinned.current && document.activeElement !== trigger.current) setOpen(false);
    }, 150);
  }

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const anchor = trigger.current?.getBoundingClientRect();
      const bubble = tooltip.current?.getBoundingClientRect();
      if (!anchor || !bubble) return;
      const left = Math.max(
        12,
        Math.min(
          anchor.left + anchor.width / 2 - bubble.width / 2,
          window.innerWidth - bubble.width - 12,
        ),
      );
      const below = anchor.bottom + 6;
      const top =
        below + bubble.height <= window.innerHeight - 12
          ? below
          : Math.max(12, anchor.top - bubble.height - 6);
      setPosition({ left, top, ready: true });
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !trigger.current?.contains(event.target) &&
        !tooltip.current?.contains(event.target)
      ) {
        pinned.current = false;
        setOpen(false);
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        pinned.current = false;
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="info-trigger"
        aria-label={label}
        aria-describedby={id}
        aria-expanded={open}
        onPointerEnter={(event) => {
          if (event.pointerType !== 'touch') show();
        }}
        onPointerLeave={leave}
        onFocus={show}
        onBlur={close}
        onClick={() => {
          if (pinned.current) close();
          else {
            pinned.current = true;
            show();
          }
        }}
      >
        <Info aria-hidden="true" />
      </button>
      {!open && (
        <span id={id} className="sr-only">
          {children}
        </span>
      )}
      {open &&
        createPortal(
          <span
            ref={tooltip}
            id={id}
            role="tooltip"
            className="info-tooltip"
            style={{
              left: position.left,
              top: position.top,
              visibility: position.ready ? 'visible' : 'hidden',
            }}
            onPointerEnter={show}
            onPointerLeave={leave}
          >
            {children}
          </span>,
          document.body,
        )}
    </>
  );
}
