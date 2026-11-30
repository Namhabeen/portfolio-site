import { useEffect, useMemo, useState } from 'react';
import { usePortfolioData } from './api/usePortfolioData.js';
import About from './components/About.jsx';
import EducationExperience from './components/EducationExperience.jsx';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import LoadingBar from './components/LoadingBar.jsx';
import ProjectDetailModal from './components/ProjectDetailModal.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import { getTheme } from './theme.js';

/**
 * Root component of the portfolio site.
 *
 * Owns the UI-level state (dark mode, language, mobile menu, and the
 * currently open project modal) and delegates data fetching to
 * `usePortfolioData`, which talks to the Apps Script backend described in
 * `apps-script/Code.gs`.
 *
 * @returns {JSX.Element}
 */
export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [lang, setLang] = useState('ko');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const { projects, positioning, resumeUrl, careerUrl, badgeText, pageTitle, portfolioUrl, heroCopy, featuredIds, mainColor, profileHidden, loading, error } = usePortfolioData();
  const theme = getTheme(dark, mainColor);

  const mainProjects = useMemo(() => projects.filter((p) => p.section !== '기타경험'), [projects]);
  const otherExperienceProjects = useMemo(() => projects.filter((p) => p.section === '기타경험'), [projects]);

  useEffect(() => {
    if (!pageTitle) return;
    document.title = pageTitle;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);
  }, [pageTitle]);

  // Lock page scroll until the initial portfolio data fetch resolves, so
  // visitors can't scroll past the still-loading (skeleton) Hero/Projects
  // sections before real content is in. `scrollbar-gutter: stable` on
  // `html` (see index.css) keeps the scrollbar's gutter reserved the whole
  // time, so toggling `overflow: hidden` here doesn't change the viewport
  // width and nothing shifts sideways when this unlocks.
  useEffect(() => {
    if (!loading) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [loading]);

  return (
    <div
      className={`${theme.bg} ${theme.text} min-h-screen transition-colors duration-300`}
      style={{
        fontFamily: "'Pretendard', -apple-system, BlinkMacSystemFont, sans-serif",
        ...(theme.brand && {
          '--brand': theme.brand.brand,
          '--brand-hover': theme.brand.brandHover,
          '--brand-light': theme.brand.brandLight,
          '--brand-dark': theme.brand.brandDark,
          '--brand-tint-dark': theme.brand.brandTintDark,
          '--brand-text-on': theme.brand.brandTextOn,
        }),
      }}
    >
      <LoadingBar loading={loading} theme={theme} />

      <Header
        dark={dark}
        setDark={setDark}
        lang={lang}
        setLang={setLang}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        loading={loading}
        theme={theme}
      />

      <Hero lang={lang} heroCopy={heroCopy} badgeText={badgeText} profileHidden={profileHidden} loading={loading} theme={theme} />
      <About lang={lang} positioning={positioning} resumeUrl={resumeUrl} careerUrl={careerUrl} portfolioUrl={portfolioUrl} theme={theme} />
      <Skills lang={lang} theme={theme} />
      <Projects
        lang={lang}
        projects={mainProjects}
        featuredIds={featuredIds}
        loading={loading}
        error={error}
        onSelectProject={setActiveProject}
        theme={theme}
      />
      {!loading && !error && otherExperienceProjects.length > 0 && (
        <EducationExperience
          lang={lang}
          projects={otherExperienceProjects}
          onSelectProject={setActiveProject}
          theme={theme}
        />
      )}
      <Footer lang={lang} theme={theme} />

      {activeProject && (
        <ProjectDetailModal
          project={activeProject}
          lang={lang}
          onClose={() => setActiveProject(null)}
          theme={theme}
        />
      )}
    </div>
  );
}
