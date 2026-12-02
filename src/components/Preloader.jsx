import { useEffect, useMemo, useRef, useState } from "react";
import "./Preloader.css";
import logo from "../assets/logo.webp";

const SIZE = 240;
const DOTS = 28;
const SHOW_ONCE_PER_SESSION = false;

export default function Preloader({ onDone }) {
  const seen =
    SHOW_ONCE_PER_SESSION && sessionStorage.getItem("cw_seen") === "1";
  const [exit, setExit] = useState(false);
  const doneCalled = useRef(false);

  const dots = useMemo(
    () =>
      Array.from({ length: DOTS }, (_, i) => {
        const a = (i / DOTS) * Math.PI * 2;
        const start = 260 + Math.random() * 160;
        const r = SIZE / 2;
        return {
          "--sx": `${Math.cos(a) * start}px`,
          "--sy": `${Math.sin(a) * start}px`,
          "--fx": `${Math.cos(a) * r}px`,
          "--fy": `${Math.sin(a) * r}px`,
          "--d": `${(Math.random() * 0.5).toFixed(2)}s`,
        };
      }),
    []
  );

  const finish = () => {
    if (doneCalled.current) return;
    doneCalled.current = true;
    sessionStorage.setItem("cw_seen", "1");
    document.body.style.overflow = "";
    onDone?.();
  };

  useEffect(() => {
    if (seen) {
      finish();
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";
    const t1 = setTimeout(() => setExit(true), reduce ? 400 : 3200);
    const t2 = setTimeout(finish, reduce ? 800 : 3800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "";
    };
  }, []);

  if (seen) return null;

  const skip = () => {
    setExit(true);
    setTimeout(finish, 500);
  };

  return (
    <div
      className={`cw-pre ${exit ? "exit" : ""}`}
      role="status"
      aria-label="Loading Car Winz Car Care"
    >
      <button type="button" className="cw-skip" onClick={skip}>
        Skip
      </button>
      <div className="cw-stage" style={{ "--S": `${SIZE}px` }}>
        {dots.map((s, i) => (
          <span key={i} className="cw-dot" style={s} />
        ))}
        <div className="cw-ring" />
        <div className="cw-logo">
          <img src={logo} alt="Car Winz Car Care" />
        </div>
      </div>
    </div>
  );
}
