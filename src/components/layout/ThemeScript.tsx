/**
 * Runs before paint: applies the saved theme (or the system preference on a first visit)
 * so there is no flash of the wrong theme, and marks JS as available for reveal animations.
 */
const script = `(function(){try{var d=document.documentElement;d.classList.add('js');var s=localStorage.getItem('theme');var t=s==='light'||s==='dark'?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');d.dataset.theme=t;}catch(e){}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
