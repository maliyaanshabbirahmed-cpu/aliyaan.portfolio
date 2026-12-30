import { useMemo, useState } from 'react';

type Topic = { title: string; description: string; status?: 'Practiced' | 'Learning' | 'Exploring' };
type Subcategory = { id: string; title: string; description: string; topics: Topic[] };
type SkillCategory = { id: string; title: string; icon: string; description: string; subcategories: Subcategory[] };

const skillCategories: SkillCategory[] = [
  {
    id: 'python', title: 'Python', icon: 'Py', description: 'Programming fundamentals and practical development with Python.',
    subcategories: [
      { id: 'python-fundamentals', title: 'Programming Fundamentals', description: 'Core concepts used to write and structure Python programs.', topics: [
        { title: 'Python syntax and fundamentals', description: 'Working with variables, data types, conditions, loops and functions.', status: 'Practiced' },
        { title: 'Problem solving', description: 'Breaking a task into smaller steps and translating the solution into code.', status: 'Practiced' },
      ]},
      { id: 'python-tools', title: 'Development Tools', description: 'Tools used to manage and share code.', topics: [
        { title: 'Git and GitHub', description: 'Version control and repository-based project workflows.', status: 'Practiced' },
      ]},
    ],
  },
  {
    id: 'data-science', title: 'Data Science', icon: 'DS', description: 'Exploring, analyzing and communicating information from data.',
    subcategories: [
      { id: 'data-analysis', title: 'Data Analysis', description: 'Preparing datasets and finding patterns in information.', topics: [
        { title: 'NumPy', description: 'Numerical computing and array-based operations.', status: 'Practiced' },
        { title: 'Pandas', description: 'Working with tabular data using Series and DataFrames.', status: 'Practiced' },
        { title: 'Exploratory Data Analysis (EDA)', description: 'Inspecting, cleaning and understanding datasets before modeling.', status: 'Practiced' },
      ]},
      { id: 'data-visualization', title: 'Data Visualization', description: 'Presenting patterns and findings through charts.', topics: [
        { title: 'Matplotlib', description: 'Creating charts and visual explanations from data.', status: 'Practiced' },
        { title: 'Seaborn', description: 'Statistical data visualization with Python.', status: 'Practiced' },
      ]},
      { id: 'statistics', title: 'Statistics', description: 'Statistical foundations used to interpret data.', topics: [
        { title: 'Descriptive statistics', description: 'Summarizing datasets using measures such as mean, median and spread.', status: 'Learning' },
      ]},
    ],
  },
  {
    id: 'machine-learning', title: 'Machine Learning', icon: 'ML', description: 'Learning how models identify patterns and make predictions from data.',
    subcategories: [
      { id: 'classical-ml', title: 'Classical Machine Learning', description: 'Traditional machine-learning approaches for structured data.', topics: [
        { title: 'Supervised learning', description: 'Learning from labeled examples, including regression and classification tasks.', status: 'Learning' },
        { title: 'Unsupervised learning', description: 'Exploring structure and patterns in data without labeled targets.', status: 'Learning' },
        { title: 'Model evaluation', description: 'Understanding how to assess model performance and generalization.', status: 'Learning' },
      ]},
    ],
  },
  {
    id: 'deep-learning', title: 'Deep Learning', icon: 'DL', description: 'Studying neural-network approaches for learning complex patterns.',
    subcategories: [
      { id: 'neural-networks', title: 'Neural Networks', description: 'Core neural-network architectures and training concepts.', topics: [
        { title: 'Artificial Neural Networks (ANN)', description: 'The foundations of networks made from connected computational units.', status: 'Learning' },
        { title: 'Convolutional Neural Networks (CNN)', description: 'Neural networks commonly used for image-related tasks.', status: 'Learning' },
      ]},
      { id: 'deep-learning-tools', title: 'Frameworks', description: 'Libraries used to build and train neural networks.', topics: [
        { title: 'TensorFlow and Keras', description: 'Tools for defining, training and evaluating neural-network models.', status: 'Learning' },
      ]},
    ],
  },
  {
    id: 'computer-vision', title: 'Computer Vision', icon: 'CV', description: 'Working with visual information from images and video.',
    subcategories: [
      { id: 'vision-detection', title: 'Detection Tasks', description: 'Identifying and locating visual objects or human poses.', topics: [
        { title: 'Object detection', description: 'Locating and classifying objects in images or video.', status: 'Practiced' },
        { title: 'Pose estimation', description: 'Detecting human body keypoints and estimating pose.', status: 'Practiced' },
        { title: 'YOLO', description: 'Using YOLO-based workflows for real-time object and pose detection.', status: 'Practiced' },
      ]},
    ],
  },
  {
    id: 'generative-ai', title: 'Generative AI & LLMs', icon: 'GenAI', description: 'Exploring language models, model APIs and prompt-based applications.',
    subcategories: [
      { id: 'llm-foundations', title: 'LLM Foundations', description: 'Concepts and techniques for working with large language models.', topics: [
        { title: 'Large Language Models', description: 'Understanding and using language models in application workflows.', status: 'Learning' },
        { title: 'Prompt engineering', description: 'Designing instructions and context to guide model outputs.', status: 'Practiced' },
      ]},
      { id: 'model-apis', title: 'Model APIs and Frameworks', description: 'Connecting applications to generative AI systems.', topics: [
        { title: 'OpenAI and Gemini APIs', description: 'Integrating hosted language-model capabilities into applications.', status: 'Practiced' },
        { title: 'LangChain', description: 'Building application workflows around language models.', status: 'Learning' },
      ]},
    ],
  },
  {
    id: 'agentic-ai', title: 'Agentic AI', icon: 'Agent', description: 'Exploring AI systems that coordinate tools and multi-step workflows.',
    subcategories: [
      { id: 'agent-workflows', title: 'Agent Workflows', description: 'Designing workflows in which models decide and perform steps.', topics: [
        { title: 'Tool-using AI workflows', description: 'Connecting model reasoning with external tools and actions.', status: 'Learning' },
        { title: 'LangGraph', description: 'Exploring graph-based orchestration for stateful AI workflows.', status: 'Exploring' },
      ]},
    ],
  },
  {
    id: 'app-development', title: 'Application Development', icon: 'App', description: 'Turning ideas and model capabilities into usable applications.',
    subcategories: [
      { id: 'python-apps', title: 'Python Applications', description: 'Building interfaces and application workflows with Python.', topics: [
        { title: 'Streamlit', description: 'Creating interactive data and AI applications with Python.', status: 'Practiced' },
        { title: 'Application deployment', description: 'Publishing apps through hosted development platforms.', status: 'Practiced' },
      ]},
    ],
  },
];

const statusLabel: Record<NonNullable<Topic['status']>, string> = {
  Practiced: 'Used in practice', Learning: 'Learning', Exploring: 'Exploring',
};

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [activeSubcategoryId, setActiveSubcategoryId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeCategory = useMemo(
    () => skillCategories.find((category) => category.id === activeCategoryId) ?? null,
    [activeCategoryId],
  );
  const activeSubcategory = useMemo(
    () => activeCategory?.subcategories.find((subcategory) => subcategory.id === activeSubcategoryId) ?? null,
    [activeCategory, activeSubcategoryId],
  );

  const navigate = (section: string) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openCategory = (id: string) => {
    setActiveCategoryId(id);
    setActiveSubcategoryId(null);
    setActiveSection('skills');
  };

  const backToCategories = () => {
    setActiveCategoryId(null);
    setActiveSubcategoryId(null);
  };

  const backToSubcategories = () => setActiveSubcategoryId(null);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); navigate('home'); }}>
          <span className="brand-mark">A</span><span>ALIYAAN</span><span className="brand-slash">/ DEV</span>
        </a>
        <button className="mobile-menu-button" aria-label="Toggle navigation" onClick={() => setMobileMenuOpen((open) => !open)}>☰</button>
        <nav className={mobileMenuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          {['home', 'skills', 'about', 'journey', 'contact'].map((section) => (
            <button key={section} className={activeSection === section ? 'nav-link active' : 'nav-link'} onClick={() => navigate(section)}>
              {section === 'journey' ? 'Learning Journey' : section[0].toUpperCase() + section.slice(1)}
            </button>
          ))}
        </nav>
        <span className="availability"><i /> Learning & building</span>
      </header>

      <main>
        <section id="home" className="hero panel">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> PERSONAL PORTFOLIO</div>
            <h1>Muhammad <span>Aliyaan</span></h1>
            <p className="hero-role">AI <b>·</b> Data Science <b>·</b> Python Developer</p>
            <p className="hero-description">I am a student and technology learner exploring Artificial Intelligence, Data Science and software development. I enjoy understanding how technology works and turning what I learn into practical applications.</p>
            <div className="hero-actions">
              <button className="primary-button" onClick={() => navigate('skills')}>Explore my knowledge <span>↗</span></button>
              <button className="text-button" onClick={() => navigate('about')}>About me <span>↓</span></button>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbital orbital-a" /><div className="orbital orbital-b" />
            <div className="code-window"><div className="window-dots"><i /><i /><i /></div><div className="code-line wide" /><div className="code-line medium" /><div className="code-line short" /><div className="code-line medium cyan" /><div className="code-line wide purple" /></div>
            <div className="hero-symbol">&lt;<span>/</span>&gt;</div>
            <div className="node node-a" /><div className="node node-b" /><div className="node node-c" />
          </div>
          <div className="hero-bottom-label"><span>01</span> A continuous learning journey</div>
        </section>

        <section id="skills" className="skills-section section-block">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-dot" /> KNOWLEDGE MAP</div><h2>Skills <span>Explorer</span></h2><p>Explore a subject, open a subcategory, then view the topics inside it.</p></div>
            <div className="level-indicator"><span className="level-dot" /> INTERACTIVE STRUCTURE</div>
          </div>

          <div className="explorer panel">
            <div className="explorer-topline">
              <div className="breadcrumbs">
                <button onClick={backToCategories} className={!activeCategory ? 'crumb current' : 'crumb'}>All categories</button>
                {activeCategory && <><span>/</span><button onClick={backToSubcategories} className={!activeSubcategory ? 'crumb current' : 'crumb'}>{activeCategory.title}</button></>}
                {activeSubcategory && <><span>/</span><span className="crumb current">{activeSubcategory.title}</span></>}
              </div>
              <span className="depth-label">{activeSubcategory ? 'LEVEL 03' : activeCategory ? 'LEVEL 02' : 'LEVEL 01'}</span>
            </div>

            {!activeCategory && <>
              <div className="explorer-intro"><h3>Choose a knowledge area</h3><p>Each category opens a more detailed view. Nothing is hidden behind long pages.</p></div>
              <div className="category-grid">
                {skillCategories.map((category, index) => (
                  <button key={category.id} className="category-card" onClick={() => openCategory(category.id)}>
                    <span className="category-index">0{index + 1}</span>
                    <span className="category-icon">{category.icon}</span>
                    <span className="category-title">{category.title}</span>
                    <span className="category-description">{category.description}</span>
                    <span className="card-open">Explore <b>↗</b></span>
                  </button>
                ))}
              </div>
            </>}

            {activeCategory && !activeSubcategory && <>
              <div className="selected-category-heading"><div><span className="category-icon large">{activeCategory.icon}</span></div><div><h3>{activeCategory.title}</h3><p>{activeCategory.description}</p></div></div>
              <div className="subcategory-list">
                {activeCategory.subcategories.map((subcategory, index) => (
                  <button key={subcategory.id} className="subcategory-card" onClick={() => setActiveSubcategoryId(subcategory.id)}>
                    <span className="subcategory-number">0{index + 1}</span><span className="subcategory-copy"><strong>{subcategory.title}</strong><small>{subcategory.description}</small></span><span className="subcategory-arrow">↗</span>
                  </button>
                ))}
              </div>
            </>}

            {activeCategory && activeSubcategory && <>
              <div className="selected-category-heading compact"><div><span className="category-icon large">{activeCategory.icon}</span></div><div><h3>{activeSubcategory.title}</h3><p>{activeSubcategory.description}</p></div></div>
              <div className="topic-list">
                {activeSubcategory.topics.map((topic, index) => (
                  <article key={topic.title} className="topic-card">
                    <span className="topic-number">0{index + 1}</span><div className="topic-copy"><h4>{topic.title}</h4><p>{topic.description}</p></div><span className={`topic-status status-${(topic.status ?? 'Learning').toLowerCase()}`}>{statusLabel[topic.status ?? 'Learning']}</span>
                  </article>
                ))}
              </div>
            </>}
          </div>
          <p className="skills-note"><span>NOTE</span> Status labels describe my current learning or practice stage; they are not proficiency scores or certifications.</p>
        </section>

        <section id="about" className="about-section section-block">
          <div className="about-panel panel">
            <div className="about-main"><div className="eyebrow"><span className="eyebrow-dot" /> A LITTLE ABOUT ME</div><h2>Curiosity first.<br /><span>Build with purpose.</span></h2><p>I am a student building my foundation in Python, Artificial Intelligence and Data Science. I learn by studying concepts, experimenting with tools and applying them in small applications. My current focus is to strengthen my fundamentals, understand the technology behind the tools I use, and keep improving through practical work.</p></div>
            <div className="about-aside"><div className="aside-line"><span>01</span><div><strong>What I explore</strong><small>AI, data, machine learning and software tools.</small></div></div><div className="aside-line"><span>02</span><div><strong>How I learn</strong><small>Study concepts, practice, test and improve.</small></div></div><div className="aside-line"><span>03</span><div><strong>What I value</strong><small>Clear thinking, honest progress and useful work.</small></div></div></div>
          </div>
        </section>

        <section id="journey" className="journey-section section-block">
          <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-dot" /> CONTINUOUS DEVELOPMENT</div><h2>Learning <span>Journey</span></h2><p>A snapshot of the areas I am currently developing.</p></div></div>
          <div className="journey-grid">
            <article className="journey-card panel"><span className="journey-count">01</span><span className="journey-tag">FOUNDATIONS</span><h3>Strengthening fundamentals</h3><p>Continuing to improve Python, programming logic, mathematics and data handling.</p></article>
            <article className="journey-card panel"><span className="journey-count">02</span><span className="journey-tag">AI & DATA</span><h3>Expanding technical knowledge</h3><p>Studying machine learning, deep learning, computer vision and generative AI concepts.</p></article>
            <article className="journey-card panel"><span className="journey-count">03</span><span className="journey-tag">PRACTICE</span><h3>Applying what I learn</h3><p>Building and improving small applications to connect concepts with practical use.</p></article>
          </div>
        </section>

        <section id="contact" className="contact-section section-block">
          <div className="contact-panel panel"><div><div className="eyebrow"><span className="eyebrow-dot" /> CONTACT</div><h2>Let's connect<span>.</span></h2><p>For learning discussions, collaboration or professional inquiries, you can reach me through my contact details.</p><small className="contact-reminder">Add your preferred public email or contact link before publishing.</small></div><div className="contact-placeholder"><span className="contact-icon">↗</span><strong>Contact details</strong><span>To be added</span></div></div>
        </section>
      </main>
      <footer className="footer"><span className="footer-brand">ALIYAAN <i>/ DEV</i></span><span>Built around learning, clarity and continuous improvement.</span><span>© {new Date().getFullYear()} Aliyaan</span></footer>
    </div>
  );
}

export default App;
