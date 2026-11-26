import { useEffect, useRef, useState } from 'react';
import './App.css';

/* ──────────────── CONSTANTS ──────────────── */
const WORK_EXPERIENCE = [
  {
    date: '2025.09 — 현재',
    company: '본아이에프',
    role: 'Store Manager',
    tag: '정규직',
    img: 'images/bon.png',
    bullets: [
      '부산시 8개 구 일대 본죽&비빔밥 가맹점 약 30개 관리, 데이터 기반 매출 컨설팅 수행 (평균 매출 15% 개선)',
      '혈액원 연계 매출 증대 및 광고 기획(LSM) 진행 → 매장 90% 이상 참여, 매장당 추가 매출 1,500만원 달성',
      '본아이에프 AX TF 소속으로 Copilot Studio 기반 사내 AI 에이전트 기획·개발 — SM 가이드북 RAG 에이전트 등 6개 제작, 업무 자동화로 처리시간 1시간 → 30분 단축',
      '본아이에프 DX위원회 소속으로 본부 내 AX컨설팅 지원',
    ],
  },
  {
    date: '2025.02 — 2025.07',
    company: '페이히어',
    role: 'Sales Management',
    tag: 'Internship',
    img: 'images/payhere.png',
    bullets: [
      '프로모션 기획 및 실행',
      '고객 데이터 이관 작업 (moduSign 활용)',
      '영업 파이프라인 CRM 관리 및 코디네이팅',
    ],
  },
  {
    date: '2024.07 — 2024.12',
    company: '인포뱅크 Icomm',
    role: '기획 인턴',
    tag: 'Internship',
    img: 'images/infobank.png',
    bullets: [
      '카카오 예약 챗봇 운영 및 기획',
      '사용자 관점의 홍보 영상 및 팸플릿 제작 참여',
      'B2B 메시징 서비스 페이지 기획으로 고객 맞춤형 솔루션 제공',
    ],
  },
  {
    date: '2022.04 — 2022.12',
    company: '두산베어스',
    role: '대학생 마케터',
    tag: 'Activity',
    img: 'images/doosanbears.png',
    bullets: [
      'SNS 콘텐츠 제작 및 마케팅 보조 — BearstV 릴스 제작 참여',
      '구단 대면 행사 기획으로 현장 운영 경험 및 고객 소통 능력 강화',
      '구단 안내데스크 고객 응대 업무',
    ],
  },
];

const ACTIVITIES = [
  {
    date: '2024.02 — 2025.02',
    company: '구름톤 유니브',
    role: '중앙 운영진',
    tag: 'Community',
    img: 'images/goormthon.png',
    links: [
      { label: '사이트로 이동하기', url: 'https://9oormthon.university/' },
      { label: '인스타그램으로 이동하기', url: 'https://www.instagram.com/9oormthonuniv.official?igsh=NmE5MXZneGR0aDhz' },
    ],
    bullets: [
      'ORIENTATION, DANPUNGTHON, ONBOARDING SEMINAR, 9UAP 등 대형 행사 기획·운영',
      '전국 대학생 개발자·기획자·디자이너 커뮤니티 운영',
      '운영진으로서 행사 전반의 기획 및 진행 총괄',
    ],
  },
  {
    date: '2023.09 — 2024.01',
    company: 'Tave',
    role: 'OTT 리뷰 플랫폼 프론트엔드 개발',
    tag: 'IT 연합동아리',
    img: 'images/tave.png',
    url: 'https://blog.naver.com/t-ave/223341015550',
    bullets: [
      'OTT 리뷰 플랫폼 Ottify 프론트엔드 개발 참여',
    ],
  },
  {
    date: '2023.03 — 2023.06',
    company: '전국경제인연합회 EIC',
    role: '경제·창업 프로그램 참가',
    tag: 'Community',
    img: 'images/eic.png',
    url: 'https://www.instagram.com/green__santa__?igsh=NWE4eG1tYnA0Y2o1&utm_source=qr',
    bullets: [
      '경제 토론대회 참가',
      '소창업 대회 참가',
      '모의투자대회 참가',
    ],
  },
  {
    date: '2022.08 — 2022.12',
    company: '참지마요',
    role: '독서 교육 봉사',
    tag: 'Volunteer',
    img: 'images/daewoong.png',
    url: 'https://www.instagram.com/saypain._.mongmong?igsh=azV6amRqeHlybWQ1',
    bullets: [
      '느린학습자 대상 독서 교육 진행',
      '봉사시간 97.5시간',
    ],
  },
];

const PROJECTS = [
  {
    id: 'bon',
    period: '2025.09 — 현재',
    tags: ['PM', '개발', '기획'],
    title: '본아이에프 SM',
    notionUrl: 'https://app.notion.com/p/2d45e3b6a71c80db9276e8dd8a7d8a5d',
    img: 'images/bon_project.png',
  },
  {
    id: 'ballog',
    period: '2024.06 — 2024.08',
    tags: ['PM'],
    title: 'Ballog (볼로그)',
    notionUrl: 'https://app.notion.com/p/6bf880cdcd2349f1a2d4b293107ae3b1',
    img: 'images/ballog.png',
  },
  {
    id: 'hanga',
    period: '2024.06',
    tags: ['PM'],
    title: 'Hanga Hanga',
    notionUrl: 'https://app.notion.com/p/1075e3b6a71c809ab6e0cf4004ba276e',
    img: 'images/hanga.png',
  },
  {
    id: 'cashtag',
    period: '2024.04 — 2024.05',
    tags: ['마케팅', 'PM'],
    title: 'Cash Tag',
    notionUrl: 'https://app.notion.com/p/0d0dd6768b91403a85703c9f6af79595',
    img: 'images/cashtag.png',
  },
  {
    id: 'studymate',
    period: '2024.03',
    tags: ['기획', '운영', '마케팅'],
    title: '스터디메이트',
    notionUrl: 'https://app.notion.com/p/92da8612621b435aadc92009394e33c9',
    img: 'images/studymate.png',
  },
  {
    id: 'ott',
    period: '2023.11 — 2024.01',
    tags: ['기획', '프론트개발'],
    title: 'OTT 리뷰 플랫폼 Ottify',
    notionUrl: 'https://app.notion.com/p/1795e3b6a71c81a29718f31c3c5fad19',
    img: 'images/ottify.png',
  },
];

const SKILLS = [
  { name: '엑셀', level: 70, emoji: '📊', color: '#e6f4ea' },
  { name: '팀즈', level: 90, emoji: '👥', color: '#ecebfa' },
  { name: '코파일럿', level: 80, emoji: '🤖', color: '#e8f1ff' },
  { name: '피그마', level: 80, emoji: '🎨', color: '#f4ecff' },
  { name: '미리캔버스', level: 50, emoji: '🖼️', color: '#e3fbfa' },
  { name: '노션', level: 100, emoji: '📝', color: '#f0f0f0' },
  { name: '슬랙', level: 90, emoji: '💬', color: '#f6eaf7' },
  { name: '챗GPT', level: 95, emoji: '✦', color: '#e5f8f1' },
  { name: '토익 스피킹(140 IH)', level: 70, emoji: '🇺🇸', color: '#e9f1ff' },
  { name: 'claude', level: 80, emoji: '✳️', color: '#fbece2' },
  { name: '리액트', level: 45, emoji: '⚛️', color: '#e5f7fd' },
];

/* ──────────────── SUB-COMPONENTS ──────────────── */
function FadeIn({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('visible'); observer.unobserve(el); } },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`fade-in ${className}`} style={{ transitionDelay: `${delay}s` }}>
      {children}
    </div>
  );
}

function ExpCard({ item, delay, reverse = false }) {
  const content = (
    <>
      <div className="exp-card-content">
        <div className="exp-card-meta">
          <span className="exp-card-date">{item.date}</span>
          <span className="exp-card-badge">{item.tag}</span>
        </div>
        <div className="exp-card-company">{item.company}</div>
        <div className="exp-card-role">{item.role}</div>
        <ul className="exp-card-bullets">
          {item.bullets.map((b, i) => <li key={i}>{b}</li>)}
        </ul>
        {item.links && (
          <div className="exp-card-links">
            {item.links.map((l, i) => (
              <a key={i} href={l.url} target="_blank" rel="noreferrer" className="exp-card-link-btn">{l.label}</a>
            ))}
          </div>
        )}
      </div>
      <div className="exp-card-image">
        {item.img
          ? <img src={item.img} alt={item.company} loading="lazy" style={{ objectPosition: item.imgPosition || 'center' }} />
          : <div className="exp-card-image-placeholder" style={{ background: item.color || '#002452' }}>
              <span>{item.company.charAt(0)}</span>
            </div>
        }
      </div>
    </>
  );
  return (
    <FadeIn delay={delay} className={`exp-card ${reverse ? 'exp-card--reverse' : ''}`}>
      {item.url
        ? <a href={item.url} target="_blank" rel="noreferrer" className="exp-card-link">{content}</a>
        : content
      }
    </FadeIn>
  );
}

function ProjectCard({ project, delay }) {
  const card = (
    <div className="notion-card">
      <div className="notion-card-thumb">
        {project.img
          ? <img src={project.img} alt={project.title} loading="lazy" />
          : <div className="notion-card-thumb-placeholder" style={{ background: project.color || '#1e293b' }}>
              <span>{project.title.charAt(0)}</span>
            </div>
        }
      </div>
      <div className="notion-card-body">
        <div className="notion-card-title">
          <svg className="notion-card-icon" viewBox="0 0 20 20" fill="currentColor">
            <path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"/>
          </svg>
          {project.title}
        </div>
        <div className="notion-card-tags">
          {project.tags.map(t => <span key={t} className="notion-card-tag">{t}</span>)}
        </div>
        <div className="notion-card-period">{project.period}</div>
      </div>
    </div>
  );

  return (
    <FadeIn delay={delay}>
      {project.notionUrl
        ? <a href={project.notionUrl} target="_blank" rel="noreferrer" className="notion-card-link">{card}</a>
        : card
      }
    </FadeIn>
  );
}

/* ──────────────── MAIN APP ──────────────── */
export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* NAV */}
      <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="nav-logo">진휘웅 · JHW</a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-bg" />
        <div className="hero-inner">
          <div className="hero-text">
            <p className="hero-label">Product Planner · UX Strategist</p>
            <h1 className="hero-name">진휘웅</h1>
            <p className="hero-subtitle">데이터 기반의 사용자 중심 기획자</p>
            <p className="hero-desc">
              사용자 니즈를 분석하고 데이터를 검증하며,<br />
              고객과 기업을 연결하는 사람입니다.
            </p>
            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">Projects 보기</a>
              <a href="#contact" className="btn btn-outline">연락하기</a>
            </div>
          </div>
          <div className="hero-photo-wrap">
            <img src="images/profile.png" alt="진휘웅" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section section--alt" id="about">
        <div className="section-inner">
          <FadeIn><p className="section-label">About me</p></FadeIn>
          <FadeIn delay={0.05}><h2 className="section-title">Expertise</h2></FadeIn>
          <div className="about-grid">
            <FadeIn delay={0.1}>
              <div className="about-card">
                <div className="about-card-title">Education</div>
                <ul className="about-list">
                  <li>
                    <span className="about-date">2019.03 — 2025.02</span>
                    <span className="about-item-title">가천대학교</span>
                    <br />경제학과 전공 · 컴퓨터공학과 전공
                  </li>
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.15}>
              <div className="about-card">
                <div className="about-card-title">Awards</div>
                <ul className="about-list">
                  {[
                    { date: '2024.07', title: '가천대학교 TMI — 우수', url: 'https://app.notion.com/p/1055e3b6a71c80bca0a3c93e2de4cceb?p=fff5e3b6a71c8106a41ded36b15797eb&pm=c' },
                    { date: '2024.06', title: '6th Ne(o)rdinary 해커톤 — 최우수', url: 'https://app.notion.com/p/6th-Ne-o-rdinary-fff5e3b6a71c81c49434f3125385fa8c?source=copy_link' },
                    { date: '2024.05', title: '가천대학교 공모전을 부탁해 — 장려상', url: 'https://app.notion.com/p/1055e3b6a71c80bca0a3c93e2de4cceb?p=fff5e3b6a71c8102b3abc3f9ef5546a8&pm=c' },
                    { date: '2024.05', title: '가천대학교 창업아이디어대회 — 최우수', url: 'https://app.notion.com/p/1055e3b6a71c80bca0a3c93e2de4cceb?p=fff5e3b6a71c815398c3f64191cc7f26&pm=c' },
                    { date: '2024.01', title: '가천대학교 학습공동체 — 우수', url: 'https://app.notion.com/p/1055e3b6a71c80bca0a3c93e2de4cceb?p=fff5e3b6a71c81a1a037fd70c8517723&pm=c' },
                  ].map((a, i) => (
                    <li key={i}>
                      <span className="about-date">{a.date}</span>
                      {a.url ? (
                        <a href={a.url} target="_blank" rel="noreferrer" className="about-item-title about-item-link">{a.title}</a>
                      ) : (
                        <span className="about-item-title">{a.title}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="about-card">
                <div className="about-card-title">Activities</div>
                <ul className="about-list">
                  {[
                    { date: '2024.02 — 2025.02', title: '구름톤 유니브 중앙 운영진', url: 'https://9oormthon.university/' },
                    { date: '2024.03 — 2024.08', title: 'UMC (IT 연합동아리)', url: 'https://www.instagram.com/gachon_makeus_challenge/' },
                    { date: '2023.09 — 2024.02', title: 'Tave (IT 연합동아리)', url: 'https://www.tave-wave.com/project' },
                    { date: '2023.03 — 2023.06', title: '전국경제인연합회 EIC', url: 'http://www.fki-eic.org/' },
                  ].map((a, i) => (
                    <li key={i}>
                      <span className="about-date">{a.date}</span>
                      {a.url
                        ? <a href={a.url} target="_blank" rel="noreferrer" className="about-item-link">{a.title}</a>
                        : a.title
                      }
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.25}>
              <div className="about-card">
                <div className="about-card-title">Language & Certificate</div>
                <ul className="about-list">
                  <li>
                    <span className="about-date">2026.05 취득</span>
                    <span className="about-item-title">토익스피킹 140 (IH)</span>
                  </li>
                  <li>
                    <span className="about-date">2025.03.21 취득</span>
                    <span className="about-item-title">ADsP — 한국데이터산업진흥원</span>
                  </li>
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section" id="experience">
        <div className="section-inner">
          <FadeIn><p className="section-label">Career</p></FadeIn>
          <FadeIn delay={0.05}><h2 className="section-title">Work Experience.</h2></FadeIn>
          <div className="exp-cards">
            {WORK_EXPERIENCE.map((item, i) => (
              <ExpCard key={i} item={item} delay={i * 0.08} reverse={i % 2 !== 0} />
            ))}
          </div>

          <FadeIn delay={0.1}>
            <div className="exp-section-divider">
              <p className="section-label" style={{ marginBottom: '0.6rem' }}>Community</p>
              <h3 className="exp-section-subtitle">Activities.</h3>
            </div>
          </FadeIn>
          <div className="exp-cards">
            {ACTIVITIES.map((item, i) => (
              <ExpCard key={i} item={item} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section section--alt" id="projects">
        <div className="section-inner">
          <FadeIn><p className="section-label">Portfolio</p></FadeIn>
          <FadeIn delay={0.05}><h2 className="section-title">다양한 프로젝트 팀장</h2></FadeIn>
          <div className="notion-grid">
            {PROJECTS.map((p, i) => (
              <ProjectCard key={p.id} project={p} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <div className="section-inner">
          <FadeIn><p className="section-label">Tools</p></FadeIn>
          <FadeIn delay={0.05}><h2 className="section-title">Skill</h2></FadeIn>
          <FadeIn delay={0.1}>
            <div className="skills-grid">
              {SKILLS.map((s, i) => (
                <div key={i} className="skill-card">
                  <div className="skill-card-head">
                    <span className="skill-icon" style={{ background: s.color }}>{s.emoji}</span>
                    <span className="skill-name">{s.name}</span>
                  </div>
                  <div className="skill-level">
                    <span className="skill-level-value">{s.level}%</span>
                    <div className="skill-bar">
                      <div className="skill-bar-fill" style={{ width: `${s.level}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <div className="footer-watermark">Thank You</div>
        <div className="footer-inner">
          <p className="footer-label">Get in touch</p>
          <h2 className="footer-title">
            진휘웅의 포트폴리오를<br />봐주셔서 감사합니다.
          </h2>
          <div className="footer-contacts">
            <div>
              <div className="footer-contact-label">Email</div>
              <div className="footer-contact-value">
                <a href="mailto:matt7695@naver.com">matt7695@naver.com</a>
              </div>
            </div>
            <div>
              <div className="footer-contact-label">Phone</div>
              <div className="footer-contact-value">010-8948-7695</div>
            </div>
            <div>
              <div className="footer-contact-label">Project</div>
              <div className="footer-contact-value">
                <a href="https://github.com/hwi-woong" target="_blank" rel="noreferrer">github.com/hwi-woong</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2025 진휘웅 · JHW Portfolio</span>
            <span>가천대학교 경제학과 · 컴퓨터공학과</span>
          </div>
        </div>
      </footer>
    </>
  );
}
