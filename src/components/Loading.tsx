import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  // Failsafe: never stay stuck on loading screen longer than 5 seconds
  useEffect(() => {
    const failsafe = setTimeout(() => {
      setLoaded(true);
      setIsLoaded(true);
    }, 5000);
    return () => clearTimeout(failsafe);
  }, []);

  useEffect(() => {
    if (percent < 100) return;

    const t1 = setTimeout(() => {
      setLoaded(true);
    }, 200);

    const t2 = setTimeout(() => {
      setIsLoaded(true);
    }, 550);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [percent]);

  useEffect(() => {
    if (!isLoaded) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;

    const finishLoading = (runFX?: () => void) => {
      if (cancelled) return;
      setClicked(true);
      timer = setTimeout(() => {
        try {
          runFX?.();
        } catch (err) {
          console.warn("initialFX error:", err);
          document.body.style.overflowY = "auto";
          document.getElementsByTagName("main")[0]?.classList.add("main-active");
        } finally {
          setIsLoading(false);
        }
      }, 350);
    };

    import("./utils/initialFX")
      .then((module) => finishLoading(module.initialFX))
      .catch((err) => {
        console.warn("Failed to load initialFX:", err);
        finishLoading();
      });

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          MA
        </a>
        <div className={`loaderGame ${clicked && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span> Abubakar's Portfolio</span> <span>Full Stack Developer</span>
            <span> Abubakar's Portfolio</span> <span>Full Stack Developer</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked && "loading-clicked"}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded && "loading-complete"}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent: number = 0;

  let interval = setInterval(() => {
    if (percent <= 50) {
      let rand = Math.round(Math.random() * 12);
      percent = Math.min(91, percent + rand);
      setLoading(percent);
    } else {
      clearInterval(interval);
      interval = setInterval(() => {
        percent = Math.min(91, percent + Math.round(Math.random() * 6));
        setLoading(percent);
        if (percent >= 91) {
          clearInterval(interval);
        }
      }, 40);
    }
  }, 20);

  function clear() {
    clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      interval = setInterval(() => {
        if (percent < 100) {
          percent = Math.min(100, percent + 3);
          setLoading(percent);
        } else {
          resolve(percent);
          clearInterval(interval);
        }
      }, 2);
    });
  }
  return { loaded, percent, clear };
};
