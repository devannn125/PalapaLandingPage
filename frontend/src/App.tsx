import { useCallback, useEffect, useState } from 'react';
import {
  POSTS,
  SOLUTIONS,
  type PostItem,
  type SolutionItem,
} from './data/siteData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { SolutionsSection } from './components/SolutionsSection';
import {
  InsightsSection,
  PostCard,
  estimateReadTime,
  formatPostDate,
} from './components/InsightsSection';
import { FaqSection } from './components/FaqSection';
import { CtaBand } from './components/CtaBand';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Modal } from './components/Modal';
import { ToastContainer, type ToastItem } from './components/ToastContainer';
import { BackToTop } from './components/BackToTop';
import { Icon } from './components/Icon';
import { useScrollReveal } from './hooks/useScrollReveal';

type ModalState =
  | { kind: 'none' }
  | { kind: 'work'; work: SolutionItem }
  | { kind: 'post'; post: PostItem }
  | { kind: 'allPosts' };

const SECTION_IDS = ['about', 'services', 'portfolio', 'process', 'insights', 'faq', 'contact'];

export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [showToTop, setShowToTop] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [modal, setModal] = useState<ModalState>({ kind: 'none' });
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const [selectedService, setSelectedService] = useState('');
  const [prefilledBrief, setPrefilledBrief] = useState('');
  const [focusTrigger, setFocusTrigger] = useState(0);

  useScrollReveal();

  const showToast = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      setShowToTop(window.scrollY > 800);

      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 140) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#work-')) {
        const id = hash.slice(6);
        const found = SOLUTIONS.find((w) => w.id === id);
        if (found) setModal({ kind: 'work', work: found });
      } else if (hash.startsWith('#post-')) {
        const slug = hash.slice(6);
        const found = POSTS.find((p) => p.slug === slug);
        if (found) setModal({ kind: 'post', post: found });
      }
    };

    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const openWork = useCallback((work: SolutionItem) => {
    setModal({ kind: 'work', work });
    window.history.replaceState(null, '', `#work-${work.id}`);
  }, []);

  const openPost = useCallback((post: PostItem) => {
    setModal({ kind: 'post', post });
    window.history.replaceState(null, '', `#post-${post.slug}`);
    document.title = `${post.title} — Palapa Digital`;
  }, []);

  const closeModal = useCallback(() => {
    setModal({ kind: 'none' });
    document.title = 'Palapa Digital — Digital Analytics & Intelligence Consulting';
    if (window.location.hash.startsWith('#work-')) {
      window.history.replaceState(null, '', '#portfolio');
    } else if (window.location.hash.startsWith('#post-')) {
      window.history.replaceState(null, '', '#insights');
    }
  }, []);

  const handlePickService = useCallback((serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setFocusTrigger((n) => n + 1);
  }, []);

  const handleInquiryFromModal = useCallback(
    (subjectTitle: string) => {
      closeModal();
      setPrefilledBrief(`We would like to build a platform similar to ${subjectTitle}. `);
      setFocusTrigger((n) => n + 1);
      window.history.replaceState(null, '', '#contact');
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    },
    [closeModal]
  );

  const handleCopyLink = useCallback(
    async (url: string) => {
      try {
        await navigator.clipboard.writeText(url);
        showToast(`Copied: ${url}`);
      } catch {
        showToast(url);
      }
    },
    [showToast]
  );

  const renderWorkModal = (work: SolutionItem) => {
    const idx = SOLUTIONS.findIndex((w) => w.id === work.id);
    const prev = SOLUTIONS[(idx - 1 + SOLUTIONS.length) % SOLUTIONS.length];
    const next = SOLUTIONS[(idx + 1) % SOLUTIONS.length];

    return (
      <Modal
        open
        size="xl"
        title={work.title}
        onClose={closeModal}
        footer={
          <div className="wd-nav">
            <button type="button" className="btn btn-o sm" onClick={() => openWork(prev)}>
              ← {prev.title.slice(0, 26)}
              {prev.title.length > 26 ? '…' : ''}
            </button>
            <a
              className="btn btn-p sm"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleInquiryFromModal(work.title);
              }}
            >
              Discuss This Solution
            </a>
            <button type="button" className="btn btn-o sm" onClick={() => openWork(next)}>
              {next.title.slice(0, 26)}
              {next.title.length > 26 ? '…' : ''} →
            </button>
          </div>
        }
      >
        <div className="wd-img">
          <img src={work.img} alt={`Illustration for ${work.title}`} width={820} height={512} />
        </div>
        <div className="wd-meta">
          <span>For: {work.client}</span>
          <span>{work.cat}</span>
          <span>{work.type}</span>
        </div>
        <p>{work.desc}</p>
        {work.url && (
          <p>
            <a className="btn btn-o sm" href={work.url} target="_blank" rel="noopener noreferrer">
              Visit platform <Icon name="ext" size={16} />
            </a>
          </p>
        )}
      </Modal>
    );
  };

  const renderPostModal = (post: PostItem) => {
    const shareUrl = `${window.location.href.split('#')[0]}#post-${post.slug}`;

    return (
      <Modal
        open
        size="xl"
        title={post.title}
        onClose={closeModal}
        footer={
          <div className="wd-nav">
            <span className="acts">
              <a
                className="btn btn-o sm"
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  shareUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="li" size={16} /> Share
              </a>
              <a
                className="btn btn-o sm"
                href={`https://wa.me/?text=${encodeURIComponent(`${post.title} ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="wa" size={16} /> WhatsApp
              </a>
              <button
                type="button"
                className="btn btn-o sm"
                onClick={() => handleCopyLink(shareUrl)}
              >
                <Icon name="copy" size={16} /> Copy Link
              </button>
            </span>
            <a
              className="btn btn-p sm"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleInquiryFromModal(post.title);
              }}
            >
              Talk to Our Team
            </a>
          </div>
        }
      >
        {post.cover && (
          <div className="wd-img cover">
            <img src={post.cover} alt="" width={820} height={460} />
          </div>
        )}
        <div className="wd-meta">
          <span>{post.cat}</span>
          <span>{formatPostDate(post.publishAt)}</span>
          <span>By {post.author}</span>
          <span>{estimateReadTime(post)} min read</span>
        </div>
        <article className="prose">
          {post.paragraphs.map((block, idx) => {
            if (block.type === 'h2') return <h2 key={idx}>{block.text}</h2>;
            if (block.type === 'ul') {
              return (
                <ul key={idx}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            return <p key={idx}>{block.text}</p>;
          })}
        </article>
        {post.tags.length > 0 && (
          <div className="wd-meta">
            {post.tags.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>
        )}
      </Modal>
    );
  };

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <Navbar activeSection={activeSection} scrolled={scrolled} />

      <main id="main">
        <HeroSection />
        <AboutSection />
        <ServicesSection onPickService={handlePickService} />
        <ProcessSection />
        <SolutionsSection onSelectSolution={openWork} />
        <InsightsSection
          onSelectPost={openPost}
          onShowAllPosts={() => setModal({ kind: 'allPosts' })}
        />
        <FaqSection />
        <CtaBand />
        <ContactSection
          selectedService={selectedService}
          prefilledBrief={prefilledBrief}
          focusTrigger={focusTrigger}
        />
      </main>

      <Footer />
      <BackToTop visible={showToTop} />

      {modal.kind === 'work' && renderWorkModal(modal.work)}
      {modal.kind === 'post' && renderPostModal(modal.post)}
      {modal.kind === 'allPosts' && (
        <Modal open size="xl" title="All Articles" onClose={closeModal}>
          <div className="posts list">
            {POSTS.map((post) => (
              <PostCard key={post.id} post={post} onSelect={openPost} />
            ))}
          </div>
        </Modal>
      )}

      <ToastContainer toasts={toasts} />
    </>
  );
}

export default App;
