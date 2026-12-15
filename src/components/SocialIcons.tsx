import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social") as HTMLElement | null;
    if (!social) return;

    const cleanups: Array<() => void> = [];

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement | null;
      if (!link) return;

      let rafId = 0;
      let isHovering = false;
      let mouseX = 25;
      let mouseY = 25;
      let currentX = 25;
      let currentY = 25;

      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.15;
        currentY += (mouseY - currentY) * 0.15;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        if (
          isHovering ||
          Math.abs(mouseX - currentX) > 0.2 ||
          Math.abs(mouseY - currentY) > 0.2
        ) {
          rafId = requestAnimationFrame(updatePosition);
        } else {
          rafId = 0;
        }
      };

      const onMouseMove = (e: MouseEvent) => {
        const rect = elem.getBoundingClientRect();
        mouseX = Math.max(10, Math.min(40, e.clientX - rect.left));
        mouseY = Math.max(5, Math.min(40, e.clientY - rect.top));
        isHovering = true;
        if (!rafId) {
          rafId = requestAnimationFrame(updatePosition);
        }
      };

      const onMouseLeave = () => {
        const rect = elem.getBoundingClientRect();
        mouseX = rect.width / 2;
        mouseY = rect.height / 2;
        isHovering = false;
        if (!rafId) {
          rafId = requestAnimationFrame(updatePosition);
        }
      };

      elem.addEventListener("mousemove", onMouseMove, { passive: true });
      elem.addEventListener("mouseleave", onMouseLeave, { passive: true });

      cleanups.push(() => {
        if (rafId) cancelAnimationFrame(rafId);
        elem.removeEventListener("mousemove", onMouseMove);
        elem.removeEventListener("mouseleave", onMouseLeave);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a
            href="https://github.com/MuhammadAbubakar9"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
        </span>
        <span>
          <a
            href="https://www.linkedin.com/in/abubakar-awan00/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a
            href="https://www.instagram.com/aumifdev/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>
        </span>
        <span>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X Twitter"
          >
            <FaXTwitter />
          </a>
        </span>
      </div>
      <a className="resume-button" href="#">
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
