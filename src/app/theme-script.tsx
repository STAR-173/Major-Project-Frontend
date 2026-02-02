export const TOP_BAR_HEIGHT = 64;

export const ThemeScript = () => {
    const code = `
    (function() {
      try {
        const localTheme = localStorage.getItem('app-theme');
        const supportDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        
        if (localTheme === 'dark' || (!localTheme && supportDarkMode)) {
          document.documentElement.classList.add('dark');
          document.documentElement.setAttribute('data-theme', 'dark');
        } else {
          document.documentElement.classList.remove('dark');
          document.documentElement.setAttribute('data-theme', 'light');
        }
      } catch (e) {
        console.error('Theme initialization failed', e);
      }
    })();
  `;

    return (
        <script
            id="theme-script"
            dangerouslySetInnerHTML={{ __html: code }}
        />
    );
};
