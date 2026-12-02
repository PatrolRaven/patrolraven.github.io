import { createRoot } from 'react-dom/client';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import projects from './projects.json';
import { profile } from './profile';
import './style.css';

type Project = (typeof projects)[number];

const base = import.meta.env.BASE_URL;
const url = (path = '') => base + path;
const caseUrl = (project: Project) => url(`projects/${project.slug}/`);
const media = (project: Project, file: string) => url(`media/${project.slug}/${file}`);
const navigation = [
  ['Главная', ''], ['Проекты', 'projects/'], ['Услуги', '#services'],
  ['Обо мне', '#about'], ['Контакты', '#contact'],
];
const services = [
  ['Веб-разработка', 'Сайты и интерфейсы, в которых легко найти нужное и сделать следующий шаг.'],
  ['Full-stack приложения', 'Каталоги, личные кабинеты и инструменты для работы с данными.'],
  ['Интерактивные проекты', 'Симуляции, 3D-сцены и визуализации, которыми можно управлять прямо в браузере.'],
  ['Автоматизация', 'Скрипты и интеграции для повторяемых операций, обработки данных и обновления отчётов.'],
];
const skills: [string, string[]][] = [
  ['Интерфейсы', ['React', 'TypeScript', 'Next.js']],
  ['Данные и API', ['PostgreSQL', 'IndexedDB', 'REST API']],
  ['Графика', ['Three.js', 'WebGL 2', 'Canvas 2D']],
];
const brief = 'Задача: \nДля кого: \nЧто уже есть: \nЖелаемые сроки: ';

function Mark() {
  return <img className="mark" src={url('raven.svg')} alt="" width="28" height="28" />;
}

function Header({ page }: { page: string }) {
  return <header className="header">
    <div className="wrap header-inner">
      <a className="brand" href={url()} aria-label="PatrolRaven, главная"><Mark />PatrolRaven</a>
      <nav aria-label="Основная навигация">
        {navigation.map(([label, path]) => <a key={label} href={url(path)}
          aria-current={path === 'projects/' && page.startsWith('projects/') ? 'location' : path === page ? 'page' : undefined}>{label}</a>)}
      </nav>
      <a className="button compact" href={url('#contact')}>Обсудить задачу</a>
    </div>
  </header>;
}

function External({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}<span className="sr-only"> (новая вкладка)</span></a>;
}

function Tags({ items }: { items: string[] }) {
  return <ul className="tags" aria-label="Технологии">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function ProjectCards() {
  return <div className="project-grid">
    {projects.map(project => <article className="project-card" data-project={project.slug} key={project.slug}>
      <a className="card-media" href={caseUrl(project)} tabIndex={-1} aria-hidden="true">
        <img src={media(project, project.images[0].file)} alt="" loading="lazy" decoding="async" />
      </a>
      <div className="card-content">
        <p className="eyebrow">{project.category}</p>
        <h3><a href={caseUrl(project)}>{project.name}</a></h3>
        <p>{project.summary}</p>
        <Tags items={project.stack.slice(0, 3)} />
        <div className="card-actions">
          <a className="text-link" href={caseUrl(project)}>Смотреть кейс<span className="sr-only"> {project.name}</span></a>
          <External className="text-link muted-link" href={project.demo}>Демо<span className="sr-only"> {project.name}</span></External>
          <External className="text-link muted-link" href={project.repo}>GitHub<span className="sr-only"> {project.name}</span></External>
        </div>
      </div>
    </article>)}
  </div>;
}

function Contact() {
  const [status, setStatus] = useState('');
  const [showBrief, setShowBrief] = useState(false);

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setStatus('Шаблон скопирован.');
    } catch {
      setShowBrief(true);
      setStatus('Шаблон доступен ниже. Его можно выделить и скопировать.');
    }
  }

  return <section className="contact" id="contact" aria-labelledby="contact-title">
    <p className="eyebrow">Контакты</p>
    <h2 id="contact-title">Обсудим вашу задачу?</h2>
    <p>Расскажите, что хотите сделать, что уже есть и к какому сроку нужен результат. Можно начать с вопроса или идеи.</p>
    {profile.contact && <p className="contact-email">Почта: <a href={profile.contact.href}>{profile.contact.email}</a></p>}
    <div className="actions">
      {profile.contact && <a className="button primary" href={profile.contact.href}>{profile.contact.label}</a>}
      <External className={profile.contact ? 'button' : 'button primary'} href={profile.github}>Профиль GitHub</External>
      <button className="button" type="button" onClick={copyBrief}>Скопировать шаблон запроса</button>
    </div>
    <p className="copy-status" aria-live="polite">{status}</p>
    {showBrief && <textarea aria-label="Шаблон запроса" readOnly value={brief} rows={4} />}
  </section>;
}

function Home() {
  return <>
    <section className="hero">
      <img className="hero-backdrop" src={media(projects[1], 'milky-way.webp')} alt="" aria-hidden="true" />
      <div className="hero-layout wrap">
      <div className="hero-copy">
        <p className="eyebrow hero-label">Full-stack разработчик</p>
        <h1>PatrolRaven</h1>
        <p className="hero-tagline">От идеи до работающего продукта.</p>
        <p className="hero-description">Разрабатываю веб-приложения, интерактивные системы и инструменты визуализации. От архитектуры и серверной логики до пользовательского интерфейса.</p>
        <div className="actions">
          <a className="button primary" href="#featured">Смотреть проекты</a>
          <a className="button" href="#contact">Связаться</a>
        </div>
      </div>
        <External className="hero-preview" href={projects[1].demo}>
          <img src={media(projects[1], 'simulation.webp')} alt="Солнечная система в интерактивной модели Universe Lab" width="1280" height="720" fetchPriority="high" />
          <span>Открыть демо Universe Lab</span>
        </External>
      </div>
    </section>
    <section className="section wrap" id="featured" aria-labelledby="featured-title">
      <div className="section-heading"><div><p className="eyebrow">Три проекта: атлас, архив и эксперимент</p><h2 id="featured-title">Избранные проекты</h2></div><a href={url('projects/')} className="text-link">Все проекты</a></div>
      <ProjectCards />
    </section>
    <section className="section wrap" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">Навыки</h2>
      <div className="skill-grid">{skills.map(([label, stack]) => <article key={label}><h3>{label}</h3><Tags items={stack} /></article>)}</div>
    </section>
    <section className="section wrap" id="services" aria-labelledby="services-title">
      <h2 id="services-title">Услуги</h2>
      <div className="service-grid">{services.map(([title, body]) => <article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
    </section>
    <section className="section wrap about" id="about" aria-labelledby="about-title">
      <h2 id="about-title">Обо мне</h2>
      <div><p>Я работаю под именем PatrolRaven. Занимаюсь веб-разработкой, от интерфейса и хранения данных до интерактивной графики.</p><p>Начинаю с того, что человеку нужно сделать на сайте. Затем выбираю архитектуру и инструменты, на которых проект будет удобно развивать.</p></div>
    </section>
    <div className="wrap"><Contact /></div>
  </>;
}

function ProjectIndex() {
  return <div className="wrap inner-page">
    <div className="page-intro"><p className="eyebrow">Портфолио</p><h1>Проекты</h1><p>Три приложения, которые можно открыть и попробовать прямо в браузере.</p></div>
    <ProjectCards />
  </div>;
}

function Gallery({ project }: { project: Project }) {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const image = project.images[selected];

  return <>
    <div className="gallery">
      {project.images.map(({ file, alt }, index) => <button className="gallery-image" key={file} type="button" aria-label={`Увеличить: ${alt}`} onClick={() => {
        setSelected(index);
        dialog.current?.showModal();
      }}>
        <img src={media(project, file)} alt={alt} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
      </button>)}
    </div>
    <dialog ref={dialog} aria-label="Увеличенный скриншот" onClick={event => {
      if (event.target === event.currentTarget) dialog.current?.close();
    }}>
      <div className="lightbox">
        <form method="dialog"><button className="button compact" type="submit" autoFocus>Закрыть</button></form>
        <img src={media(project, image.file)} alt={image.alt} />
      </div>
    </dialog>
  </>;
}

function CasePage({ project }: { project: Project }) {
  return <article className="wrap inner-page">
    <a className="text-link back" href={url('projects/')}>Все проекты</a>
    <div className="page-intro">
      <p className="eyebrow">{project.category}</p>
      <h1>{project.name}</h1><p>{project.summary}</p>
      <div className="actions">
        <External className="button primary" href={project.demo}>Открыть демо</External>
        <External className="button" href={project.repo}>Код на GitHub</External>
      </div>
    </div>
    <section className="case-section" aria-labelledby="gallery-title"><h2 id="gallery-title">Скриншоты</h2><Gallery project={project} /></section>
    <div className="case-columns">
      <section className="case-section"><h2>Возможности</h2><ul className="features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section>
      <section className="case-section"><h2>Технологии</h2><Tags items={project.stack} /></section>
    </div>
    <section className="case-section"><h2>Технические решения</h2><div className="service-grid case-decisions">{project.decisions.map(({ title, body }) => <div key={title}><h3>{title}</h3><p>{body}</p></div>)}</div></section>
    <section className="contact demo-callout"><h2>Что попробовать в демо</h2><p>{project.tryIt}</p><External className="button primary" href={project.demo}>Запустить {project.name}</External></section>
  </article>;
}

function App() {
  const path = window.location.pathname;
  const relativePath = path.startsWith(base) ? path.slice(base.length) : path;
  const page = relativePath.replace(/(?:^|\/)index\.html$/, '/').replace(/^\/|\/$/g, '');
  const project = projects.find(item => page === `projects/${item.slug}`);

  useEffect(() => {
    const anchor = window.location.hash.slice(1);
    if (anchor) document.getElementById(anchor)?.scrollIntoView();
  }, []);

  if (project) document.title = `${project.name} — PatrolRaven`;
  else if (page === 'projects') document.title = 'Проекты — PatrolRaven';
  else if (page) document.title = 'Страница не найдена — PatrolRaven';

  let content: ReactNode;
  if (!page) content = <Home />;
  else if (page === 'projects') content = <ProjectIndex />;
  else if (project) content = <CasePage project={project} />;
  else content = <div className="wrap inner-page page-intro"><h1>Страница не найдена</h1><a className="button primary" href={url()}>На главную</a></div>;

  return <>
    <a className="skip" href="#main">К содержанию</a>
    <Header page={page && `${page}/`} />
    <main id="main" tabIndex={-1}>{content}</main>
    <footer className="wrap footer"><a className="brand" href={url()}><Mark />PatrolRaven</a><External href={profile.github}>GitHub</External><a href={url('#contact')}>Контакты</a><small>Фон галактики: <External href="https://www.eso.org/public/images/eso0932a/">ESO / S. Brunier</External>, CC BY 4.0</small></footer>
  </>;
}

createRoot(document.getElementById('root')!).render(<App />);
