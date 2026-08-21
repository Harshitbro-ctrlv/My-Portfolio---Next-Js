"use client";

import { Reveal } from "@/components/ui/motion";
import { ReactNode } from "react";
import { useDeviceCapabilities } from "@/hooks/use-device-capabilities";

// Tech Icons Component with accurate SVG paths
function TechIcon({ name }: { name: string }): ReactNode {
  switch (name) {
    case "React":
    case "React.js":
      return (
        <svg className="h-5 w-5 text-[#61DAFB]" viewBox="0 0 115 100" fill="currentColor">
          <ellipse cx="57.5" cy="50" rx="11" ry="25" transform="rotate(30 57.5 50)" fill="none" stroke="currentColor" strokeWidth="6" />
          <ellipse cx="57.5" cy="50" rx="11" ry="25" transform="rotate(90 57.5 50)" fill="none" stroke="currentColor" strokeWidth="6" />
          <ellipse cx="57.5" cy="50" rx="11" ry="25" transform="rotate(150 57.5 50)" fill="none" stroke="currentColor" strokeWidth="6" />
          <circle cx="57.5" cy="50" r="7" fill="currentColor" />
        </svg>
      );

    case "Next.js":
      return (
        <svg className="h-5 w-5 text-foreground" viewBox="0 0 180 180" fill="none">
          <mask id="next-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180" style={{ maskType: "alpha" }}>
            <circle cx="90" cy="90" r="90" fill="black" />
          </mask>
          <g mask="url(#next-mask)">
            <circle cx="90" cy="90" r="90" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="6" />
            <path d="M149.508 157.52L69.142 54H54V125.97H66.2991V69.3831L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z" fill="currentColor" />
            <rect x="115" y="54" width="12" height="72" fill="currentColor" />
          </g>
        </svg>
      );

    case "TypeScript":
      return (
        <svg className="h-5 w-5 text-[#3178C6]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21A1.5 1.5 0 0 1 24 1.5v21a1.5 1.5 0 0 1-1.5 1.5h-21A1.5 1.5 0 0 1 0 22.5v-21A1.5 1.5 0 0 1 1.5 0zm10.74 13.568h2.094c.32 0 .584.09.79.27.207.177.31.428.31.752 0 .285-.084.51-.253.673a1.096 1.096 0 0 1-.68.27h-2.26v-1.965zm-2.094-1.636H7.132v7.716H4.766v-7.716H1.75v-1.89h8.396v1.89zm4.188 0h3.818c.84 0 1.53.25 2.07.752.544.501.816 1.157.816 1.968 0 .848-.28 1.53-.84 2.046-.558.514-1.28.77-2.166.77h-1.332v2.18h-2.366v-7.716z" />
        </svg>
      );

    case "JavaScript":
    case "JavaScript (ES6+)":
      return (
        <svg className="h-5 w-5 text-[#F7DF1E]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.63-1.47-.932-2.58-.932-1.814 0-3.045 1.05-3.045 2.744 0 1.11.586 1.95 1.935 2.49 1.02.45 1.725.66 1.95 1.23.165.48.03.96-.51 1.155-.706.24-1.68.105-2.234-.54-.255-.3-.39-.63-.51-1.125l-1.876.885c.18 1.02.72 1.83 1.546 2.37 1.02.66 2.476.795 3.616.48 1.575-.42 2.37-1.575 2.304-2.565zm-8.895-6.72v6.645c0 1.14-.075 1.575-.45 1.92-.45.42-1.08.48-1.785.42-.81-.075-1.44-.45-1.8-1.02-.195-.33-.285-.72-.345-1.305l1.83-.435c.045.36.105.615.225.795.12.18.33.27.57.255.33-.03.495-.24.525-.66.015-.15.015-.495.015-1.185v-5.43h1.215z" />
        </svg>
      );

    case "HTML":
    case "HTML5":
      return (
        <svg className="h-5 w-5 text-[#E34F26]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.235-2.719H5.565l.698 8.153h9.02l-.372 4.148-2.934.79-2.946-.803-.187-2.11H6.115l.374 4.545 5.488 1.523 5.504-1.523.754-8.462H8.531z" />
        </svg>
      );

    case "CSS":
    case "CSS3":
      return (
        <svg className="h-5 w-5 text-[#1572B6]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm15.75 4.316H6.75l.235 2.719h10.059l-.232 2.718H8.531l.235 2.719h7.458l-.754 8.462-5.504 1.523-5.488-1.523-.374-4.545h2.729l.187 2.11 2.946.803 2.934-.79.372-4.148H6.263l-.698-8.153h12.133l-.448-3.465z" />
        </svg>
      );

    case "Tailwind CSS":
      return (
        <svg className="h-5 w-5 text-[#06B6D4]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      );

    case "Node.js":
      return (
        <svg className="h-5 w-5 text-[#5FA04E]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L1.5 6v12L12 24l10.5-6V6L12 0zm0 2.22l8.57 4.9v9.76L12 21.78l-8.57-4.9V7.12L12 2.22zM12 4.4L4.85 8.48v7.04L12 19.6l7.15-4.08V8.48L12 4.4z" />
        </svg>
      );

    case "Express":
    case "Express.js":
      return (
        <svg className="h-5 w-5 text-foreground/80" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14.5h-2v-5h2zm0-7h-2V7h2z" />
          <path d="M6 13.5h4v-1H7.5a1.5 1.5 0 0 1-1.5-1.5V9.5A1.5 1.5 0 0 1 7.5 8h4v1.5H8v1h3.5a1.5 1.5 0 0 1 1.5 1.5v1.5a1.5 1.5 0 0 1-1.5 1.5H6z" opacity="0.6" />
        </svg>
      );

    case "REST APIs":
      return (
        <svg className="h-5 w-5 text-[#38BDF8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      );

    case "Authentication":
    case "JWT Auth":
      return (
        <svg className="h-5 w-5 text-[#F59E0B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      );

    case "MongoDB":
      return (
        <svg className="h-5 w-5 text-[#47A248]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.001 0c-.57 0-1.127.189-1.564.536C9.098 1.603 5.485 5.56 5.485 11.884c0 4.887 3.327 9.176 6.516 12.116.326.302.772.483 1.238.483.465 0 .912-.181 1.237-.483 3.19-2.94 6.516-7.229 6.516-12.116 0-6.324-3.613-10.28-4.952-11.348A2.392 2.392 0 0 0 12.001 0zm.014 2.227c.189.155 3.86 3.25 3.86 9.657 0 3.737-2.316 7.42-3.874 9.497V2.227zm-1.028 0v19.497c-1.558-2.077-3.874-5.76-3.874-9.497 0-6.407 3.67-9.502 3.874-9.657z" />
        </svg>
      );

    case "Mongoose":
      return (
        <svg className="h-5 w-5 text-[#E11D48]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c-2.49 0-4.5-2.01-4.5-4.5S10.51 7.5 13 7.5c1.43 0 2.7.67 3.53 1.71l-1.42 1.42C14.65 9.97 13.88 9.5 13 9.5c-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5c1.15 0 2.11-.78 2.4-1.84h-2.4V11.2h4.5v1.07c-.4 2.42-2.48 4.23-4.5 4.23z" />
        </svg>
      );

    case "SQL Server":
    case "Microsoft SQL Server":
      return (
        <svg className="h-5 w-5 text-[#CC292B]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 3.79 2 6v12c0 2.21 4.48 4 10 4s10-1.79 10-4V6c0-2.21-4.48-4-10-4zm0 2c4.42 0 8 1.34 8 2s-3.58 2-8 2-8-1.34-8-2 3.58-2 8-2zm0 16c-4.42 0-8-1.34-8-2v-2.23c1.84 1.13 4.71 1.73 8 1.73s6.16-.6 8-1.73V18c0 .66-3.58 2-8 2zm0-5c-4.42 0-8-1.34-8-2v-2.23c1.84 1.13 4.71 1.73 8 1.73s6.16-.6 8-1.73V13c0 .66-3.58 2-8 2z" />
        </svg>
      );

    case "MySQL":
      return (
        <svg className="h-5 w-5 text-[#4479A1]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3C7.03 3 3 7.03 3 12s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm4.8 13.5c-.8.6-1.9.9-3 .9-2.5 0-4.5-1.8-4.5-4.2 0-2.6 2.2-4.5 4.8-4.5 1.5 0 2.7.6 3.5 1.6l-1.3 1.3c-.6-.7-1.4-1.1-2.2-1.1-1.6 0-2.9 1.2-2.9 2.7 0 1.5 1.2 2.6 2.7 2.6.9 0 1.6-.3 2.1-.7v-1.2h-2.1v-1.7h3.9v4.6z" />
        </svg>
      );

    case "Python":
      return (
        <svg className="h-5 w-5 text-[#3776AB]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M11.914 0C5.558 0 5.926 2.762 5.926 2.762l.006 2.86h6.082v.868H3.59S0 6.096 0 12.476c0 6.38 3.13 6.16 3.13 6.16l1.868-.002v-2.628s-.102-3.13 3.08-3.13h5.278s2.978.048 2.978-2.888V3.08S16.924 0 11.914 0zm-1.738 1.834a1.002 1.002 0 1 1 0 2.004 1.002 1.002 0 0 1 0-2.004z" />
          <path d="M12.086 24c6.356 0 5.988-2.762 5.988-2.762l-.006-2.86H11.986v-.868h8.424S24 17.904 24 11.524c0-6.38-3.13-6.16-3.13-6.16l-1.868.002v2.628s.102 3.13-3.08 3.13H10.644s-2.978-.048-2.978 2.888v6.958S7.076 24 12.086 24zm1.738-1.834a1.002 1.002 0 1 1 0-2.004 1.002 1.002 0 0 1 0 2.004z" fill="#FFD43B" />
        </svg>
      );

    case "C++":
      return (
        <svg className="h-5 w-5 text-[#00599C]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L1.5 6v12L12 24l10.5-6V6L12 0zm-1.8 15.6c-2.4 0-4.2-1.8-4.2-4.2s1.8-4.2 4.2-4.2c1.4 0 2.5.6 3.3 1.5l-1.3 1.3c-.5-.6-1.2-1-2-1-1.3 0-2.4 1-2.4 2.4s1.1 2.4 2.4 2.4c.8 0 1.5-.4 2-1l1.3 1.3c-.8.9-1.9 1.5-3.3 1.5zm5.8-3.4h1.4v-1.4h.8v1.4h1.4v.8h-1.4v1.4h-.8v-1.4H16v-.8zm-2.8 0h1.4v-1.4h.8v1.4h1.4v.8h-1.4v1.4h-.8v-1.4h-1.4v-.8z" />
        </svg>
      );

    case "SQL":
      return (
        <svg className="h-5 w-5 text-[#00758F]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14.93V17h-2v-.07A8 8 0 0 1 4.07 13H5v-2h-.93A8 8 0 0 1 11 4.07V5h2v-.93A8 8 0 0 1 19.93 11H19v2h.93A8 8 0 0 1 13 16.93zM12 7a5 5 0 1 0 5 5 5 5 0 0 0-5-5z" />
        </svg>
      );

    case "Generative AI":
    case "Prompt Engineering":
    case "AI APIs":
      return (
        <svg className="h-5 w-5 text-[#A855F7]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );

    case "Git":
      return (
        <svg className="h-5 w-5 text-[#F05032]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l3.291 3.29c.642-.22 1.385-.077 1.9.438.746.746.746 1.956 0 2.704-.748.748-1.958.748-2.706 0-.54-.54-.672-1.341-.397-1.986l-3.07-3.07v6.62c.19.106.368.25.518.4.747.747.747 1.96 0 2.707-.747.747-1.958.747-2.706 0-.747-.747-.747-1.96 0-2.707.214-.214.47-.36.748-.437v-6.72c-.278-.077-.534-.223-.748-.437-.536-.537-.67-1.33-.404-1.97L5.77 6.07.454 11.386c-.604.604-.604 1.581 0 2.186l10.479 10.48c.605.603 1.582.603 2.187 0l10.426-10.43c.604-.603.604-1.582 0-2.187" />
        </svg>
      );

    case "GitHub":
      return (
        <svg className="h-5 w-5 text-foreground" viewBox="0 0 24 24" fill="currentColor">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );

    case "VS Code":
      return (
        <svg className="h-5 w-5 text-[#007ACC]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.276A1 1 0 0 0 .32 8.715L4.4 12 .32 15.285a1 1 0 0 0 .007 1.439l1.322 1.217a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />
        </svg>
      );

    case "Postman":
      return (
        <svg className="h-5 w-5 text-[#FF6C37]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 0C6.044 0 0 6.044 0 13.5S6.044 27 13.5 27 27 20.956 27 13.5 20.956 0 13.5 0zm6.818 8.045l-4.773 2.727-2.045-2.045 6.818-.682zm-8.864.682l2.045 2.045-4.773 2.727 2.728-4.772zm-4.09 6.818l4.772-2.727 2.045 2.045-6.818.682zm8.863-.682l-2.045-2.045 4.773-2.727-2.728 4.772z" transform="scale(0.88)" />
        </svg>
      );

    case "Linux":
      return (
        <svg className="h-5 w-5 text-[#FCC624]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.003 0c-3.1 0-5.613 2.513-5.613 5.613 0 1.564.64 2.977 1.674 4.004-.378.783-.757 1.656-.998 2.532-.387 1.408-.47 2.802-.47 4.148 0 1.258.468 2.378 1.22 3.238-.28.472-.455.992-.455 1.542 0 1.611 1.488 2.923 3.323 2.923 1.096 0 2.072-.468 2.68-1.2.608.732 1.584 1.2 2.68 1.2 1.835 0 3.323-1.312 3.323-2.923 0-.55-.175-1.07-.455-1.542.752-.86 1.22-1.98 1.22-3.238 0-1.346-.083-2.74-.47-4.148-.24-.876-.62-1.749-.998-2.532 1.034-1.027 1.674-2.44 1.674-4.004C17.616 2.513 15.103 0 12.003 0z" />
        </svg>
      );

    case "DaisyUI":
      return (
        <svg className="h-5 w-5 text-[#1AD1A5]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-1.56 0-3.137.721-4.095 2.122a5 5 0 0 0-.857-.081c-1.353-.006-2.62.565-3.53 1.476C2.415 4.62 1.81 6.241 2.121 7.905.722 8.863 0 10.44 0 12s.721 3.137 2.122 4.095c-.31 1.664.294 3.286 1.395 4.388 1.102 1.101 2.724 1.706 4.388 1.395C8.863 23.278 10.44 24 12 24s3.137-.721 4.095-2.122c1.664.31 3.286-.294 4.388-1.395 1.101-1.102 1.706-2.724 1.395-4.388C23.278 15.137 24 13.56 24 12s-.721-3.137-2.122-4.095c.31-1.664-.294-3.286-1.395-4.388-1.102-1.101-2.724-1.706-4.388-1.395C15.137.722 13.56 0 12 0m0 .962c1.18 0 2.345.471 3.123 1.447a5 5 0 0 0-.64.315 4.97 4.97 0 0 1-4.965 0 5 5 0 0 0-.64-.315C9.654 1.433 10.82.962 12 .962M7.026 2.99q.196 0 .397.023a5 5 0 0 0-.229.67 4.97 4.97 0 0 1-3.511 3.511 5 5 0 0 0-.67.229c-.138-1.238.352-2.393 1.185-3.225.743-.743 1.742-1.214 2.828-1.208m10.011 0c1.062.013 2.037.479 2.765 1.208.833.832 1.323 1.987 1.185 3.225a5 5 0 0 0-.67-.229 4.97 4.97 0 0 1-3.511-3.511 5 5 0 0 0-.229-.67 4 4 0 0 1 .46-.023m-8.667.252q.333.124.668.315a5.94 5.94 0 0 0 5.924 0q.335-.191.668-.315a4.5 4.5 0 0 1 .247.69 5.94 5.94 0 0 0 4.19 4.191q.37.101.691.247a4.5 4.5 0 0 1-.315.668 5.94 5.94 0 0 0 0 5.924q.191.335.315.668a4.5 4.5 0 0 1-.69.247 5.94 5.94 0 0 0-4.191 4.19q-.101.37-.247.691a4.5 4.5 0 0 1-.668-.315 5.94 5.94 0 0 0-5.924 0 4.5 4.5 0 0 1-.668.315 4.5 4.5 0 0 1-.247-.69 5.94 5.94 0 0 0-4.19-4.191 4.5 4.5 0 0 1-.691-.247q.124-.333.315-.668a5.94 5.94 0 0 0 0-5.924 4.5 4.5 0 0 1-.315-.668q.322-.146.69-.247a5.94 5.94 0 0 0 4.191-4.19q.101-.37.247-.691M2.41 8.877q.13.323.314.64a4.97 4.97 0 0 1 0 4.965 5 5 0 0 0-.315.64C1.433 14.346.962 13.18.962 12s.471-2.345 1.447-3.123m19.18 0c.977.778 1.448 1.943 1.448 3.123s-.471 2.345-1.447 3.123a5 5 0 0 0-.315-.64 4.97 4.97 0 0 1 0-4.965q.183-.319.315-.64m-14.907 1.57a.417.417 0 0 0-.296.714l.117.117c-.13.228-.203.492-.203.774 0 .87.7 1.569 1.569 1.569s1.568-.7 1.568-1.569-.7-1.568-1.568-1.568c-.282 0-.546.073-.775.203l-.116-.117a.42.42 0 0 0-.296-.123m10.748 0a.42.42 0 0 0-.295.123l-.12.12a1.57 1.57 0 0 0-.781-.206c-.869 0-1.569.7-1.569 1.568 0 .87.7 1.569 1.569 1.569s1.569-.7 1.569-1.569c0-.279-.073-.54-.2-.767l.123-.123a.417.417 0 0 0-.296-.715m-9.904.237a.627.627 0 0 1 .627.627.627.627 0 0 1-.627.627.627.627 0 0 1-.628-.627.627.627 0 0 1 .628-.627m8.365 0a.627.627 0 0 1 .628.627.627.627 0 0 1-.628.627.627.627 0 0 1-.627-.627.627.627 0 0 1 .627-.627m-7.187 1.17a.314.314 0 0 1 .313.314.314.314 0 0 1-.313.314.314.314 0 0 1-.314-.314.314.314 0 0 1 .314-.314m8.365 0a.314.314 0 0 1 .314.314.314.314 0 0 1-.314.314.314.314 0 0 1-.314-.314.314.314 0 0 1 .314-.314m-8.757.758a.21.21 0 0 1 .21.209.21.21 0 0 1-.21.209.21.21 0 0 1-.21-.21.21.21 0 0 1 .21-.208m8.366 0a.21.21 0 0 1 .209.209.21.21 0 0 1-.21.209.21.21 0 0 1-.209-.21.21.21 0 0 1 .21-.208m-5.551.48a.32.32 0 0 0-.232.082.32.32 0 0 0-.023.453c.296.328.737.524 1.18.524.441 0 .882-.196 1.178-.524a.32.32 0 0 0-.023-.453.32.32 0 0 0-.453.023c-.145.16-.486.312-.703.312s-.558-.152-.703-.312a.32.32 0 0 0-.221-.106m-8.115 3.485q.319.134.67.229a4.97 4.97 0 0 1 3.511 3.511q.095.351.229.67c-1.238.138-2.393-.352-3.225-1.185-.833-.832-1.323-1.987-1.185-3.225m17.974 0c.138 1.238-.352 2.393-1.185 3.225-.832.833-1.987 1.323-3.225 1.185a5 5 0 0 0 .229-.67 4.97 4.97 0 0 1 3.511-3.511 5 5 0 0 0 .67-.229M12 20.612c.857 0 1.714.222 2.482.664q.318.183.64.315c-.777.976-1.942 1.447-3.122 1.447s-2.345-.471-3.123-1.447q.323-.132.64-.315A5 5 0 0 1 12 20.612" />
        </svg>
      );

    default:
      return (
        <svg className="h-5 w-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      );
  }
}

const skillGroups = [
  {
    category: "Frontend",
    items: [
      { name: "React", proficiency: "Advanced" },
      { name: "Next.js", proficiency: "Advanced" },
      { name: "TypeScript", proficiency: "Advanced" },
      { name: "JavaScript", proficiency: "Expert" },
      { name: "Tailwind CSS", proficiency: "Advanced" },
      { name: "DaisyUI", proficiency: "Advanced" },
      { name: "HTML", proficiency: "Expert" },
      { name: "CSS", proficiency: "Advanced" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", proficiency: "Advanced" },
      { name: "Express", proficiency: "Advanced" },
      { name: "REST APIs", proficiency: "Advanced" },
      { name: "Authentication", proficiency: "Intermediate" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB", proficiency: "Advanced" },
      { name: "Mongoose", proficiency: "Advanced" },
      { name: "SQL Server", proficiency: "Intermediate" },
      { name: "MySQL", proficiency: "Intermediate" },
    ],
  },
  {
    category: "Languages",
    items: [
      { name: "JavaScript", proficiency: "Expert" },
      { name: "Python", proficiency: "Intermediate" },
      { name: "C++", proficiency: "Intermediate" },
      { name: "SQL", proficiency: "Advanced" },
    ],
  },
  {
    category: "AI / Tools",
    items: [
      { name: "Generative AI", proficiency: "Intermediate" },
      { name: "Prompt Engineering", proficiency: "Intermediate" },
      { name: "AI APIs", proficiency: "Intermediate" },
    ],
  },
  {
    category: "Developer Tools",
    items: [
      { name: "Git", proficiency: "Advanced" },
      { name: "GitHub", proficiency: "Advanced" },
      { name: "VS Code", proficiency: "Expert" },
      { name: "Postman", proficiency: "Advanced" },
      { name: "Linux", proficiency: "Intermediate" },
    ],
  },
];

export function Skills() {
  const { isLowEnd, prefersReducedMotion } = useDeviceCapabilities();
  const shouldAnimate = !isLowEnd && !prefersReducedMotion;

  return (
    <section id="skills" className="py-20 sm:py-28 content-auto-lg">
      <div className="section-shell">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-accent mb-4">
            Toolkit
          </p>
          <h2 className="text-display-sm font-light tracking-tight text-foreground sm:text-display-md mb-4 text-balance">
            Technologies I work with daily.
          </h2>
          <p className="text-body-md text-muted max-w-xl">
            A practical toolkit built around the MERN stack, extended with TypeScript, modern tooling, and AI-assisted workflows.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 space-y-8">
            {skillGroups.map((group, groupIndex) => (
              <div
                key={group.category}
                className="bg-surface border border-subtle rounded-xl overflow-hidden transition-all duration-200 hover:border-border shadow-sm hover:shadow-md"
              >
                <div className="px-6 py-4 border-b border-subtle bg-subtle/40">
                  <div className="flex items-center justify-between">
                    <h3 className="text-heading-sm font-medium text-foreground">
                      {group.category}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      {group.items.length} technologies
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                    {group.items.map((skill, skillIndex) => (
                      <div
                        key={skill.name}
                        className={`
                          group flex items-center gap-3.5 p-3.5 rounded-lg bg-subtle/30 border border-subtle/50 
                          hover:border-accent/40 hover:bg-subtle/60 transition-all duration-200
                          ${shouldAnimate ? "hover:-translate-y-0.5" : ""}
                        `}
                        style={{
                          animationDelay: `${groupIndex * 0.04 + skillIndex * 0.01}s`,
                        }}
                      >
                        <div className={`
                          flex-shrink-0 grid h-9 w-9 place-items-center rounded-md bg-surface border border-subtle 
                          group-hover:border-accent/30 transition-all duration-200
                          ${shouldAnimate ? "group-hover:scale-105" : ""}
                        `}>
                          <TechIcon name={skill.name} />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <dt className="font-medium text-sm text-foreground truncate">
                            {skill.name}
                          </dt>
                          <dd className="font-mono text-[10px] text-muted">
                            {skill.proficiency}
                          </dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}