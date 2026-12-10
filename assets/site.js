(() => {
  'use strict';

  const langButton = document.querySelector('.lang-toggle');
  const menu = document.querySelector('.mobile-menu');
  const nav = document.querySelector('.site-nav');

  let lang = sessionStorage.getItem('gfc-lang') === 'pt' ? 'pt' : 'en';

  const PT = {
    "ABOUT": "SOBRE",
    "RESUME": "CURRÍCULO",
    "PUBLICATIONS": "PUBLICAÇÕES",
    "PROJECTS": "PROJETOS",
    "Projects": "Projetos",
    "Resume": "Currículo",
    "Research": "Pesquisa",
    "Publications": "Publicações",

    "01 / ABOUT": "01 / SOBRE",
    "02 / CURRENT WORK": "02 / TRABALHO ATUAL",
    "03 / NETWORK PLAYGROUND": "03 / LABORATÓRIO DE REDES",
    "04 / RESUME": "04 / CURRÍCULO",
    "05 / PUBLICATIONS": "05 / PUBLICAÇÕES",
    "06 / GITHUB": "06 / GITHUB",
    "07 / RESEARCH": "07 / PESQUISA",
    "02 / RESEARCH": "02 / PESQUISA",

    "MAIN INTERESTS": "PRINCIPAIS INTERESSES",
    "Complex Networks, Graph Neural Networks, Spatio-Temporal Learning, Machine Learning, Computational Physics.": "Redes Complexas, Redes Neurais de Grafos, Aprendizado Espaço-Temporal, Aprendizado de Máquina, Física Computacional.",
    "WELCOME TO MY PERSONAL PAGE": "BEM-VINDO À MINHA PÁGINA PESSOAL",
    "Hello, I'm": "Olá, eu sou",
    "I explore the structure and dynamics of complex systems through network science, machine learning, and mathematical modeling.": "Exploro a estrutura e a dinâmica de sistemas complexos por meio da ciência de redes, do aprendizado de máquina e da modelagem matemática.",
    "PHYSICS × COMPUTER SCIENCE": "FÍSICA × CIÊNCIA DA COMPUTAÇÃO",
    "AFFILIATION": "AFILIAÇÃO",
    "M.Sc. student in Computer Science and CAPES fellow at the": "Mestrando em Ciência da Computação e bolsista CAPES na",
    "Federal University of Ouro Preto (UFOP)": "Universidade Federal de Ouro Preto (UFOP)",
    ". Researcher at the Intelligent Systems Computing Laboratory (CSILab), advised by Prof. Vander Luis de Souza Freitas.": ". Pesquisador no Laboratório de Computação de Sistemas Inteligentes (CSILab), orientado pelo Prof. Vander Luis de Souza Freitas.",
    "RESEARCH INTERESTS": "INTERESSES DE PESQUISA",
    "Graph Neural Networks, Spatio-Temporal Learning, Time-Series Forecasting, Complex Networks, Graph Spectral Analysis, Scientific Machine Learning, and Computational Physics.": "Redes Neurais de Grafos, Aprendizado Espaço-Temporal, Previsão de Séries Temporais, Redes Complexas, Análise Espectral de Grafos, Aprendizado de Máquina Científico e Física Computacional.",
    "ACADEMIC DETAILS": "DETALHES ACADÊMICOS",
    "Institution": "Instituição",
    "Address": "Endereço",
    "Campus Universitário Morro do Cruzeiro, Ouro Preto, Minas Gerais, Brazil": "Campus Universitário Morro do Cruzeiro, Ouro Preto, Minas Gerais, Brasil",
    "Email": "E-mail",
    "Advisor": "Orientador",
    "CV (PDF) ↗": "Currículo (PDF) ↗",
    "Research at the intersection of": "Pesquisa na interseção entre",
    "graphs and time.": "grafos e tempo.",
    "My master's research benchmarks spatio-temporal graph neural networks across heterogeneous graph domains, studying the effects of architecture, graph topology, spectral structure, and historical context on forecasting.": "Minha pesquisa de mestrado avalia redes neurais de grafos espaço-temporais em domínios de grafos heterogêneos, estudando os efeitos da arquitetura, da topologia do grafo, da estrutura espectral e do contexto histórico na previsão.",
    "STGNN architectures in the published benchmark": "arquiteturas de STGNN no benchmark publicado",
    "published academic contributions": "contribuições acadêmicas publicadas",
    "Explore publications ↗": "Explorar publicações ↗",
    "A living": "Uma rede",
    "network.": "viva.",
    "Stochastic communities drift upward. Nearby disconnected nodes form translucent edges. Move the cursor to gently reshape the neighborhoods.": "Comunidades estocásticas sobem à deriva. Nós desconectados próximos formam arestas translúcidas. Mova o cursor para remodelar suavemente as vizinhanças.",
    "SBM · DYNAMIC PROXIMITY": "SBM · PROXIMIDADE DINÂMICA",
    "Forecasting": "Previsão",
    "Spatiotemporal GNN Forecasting": "Previsão com GNNs Espaço-Temporais",
    "GitHub repository ↗": "Repositório no GitHub ↗",
    "Epidemiological Models in Temporal Mobility Networks": "Modelos Epidemiológicos em Redes de Mobilidade Temporais",
    "Network science": "Ciência de redes",
    "Complex Networks": "Redes Complexas",
    "Machine learning": "Aprendizado de máquina",
    "Neural Networks and Deep Learning": "Redes Neurais e Aprendizado Profundo",
    "Data science": "Ciência de dados",
    "Data Mining": "Mineração de Dados",
    "Computer vision": "Visão computacional",
    "Digital Image Processing": "Processamento Digital de Imagens",
    "Algorithms": "Algoritmos",
    "Algorithm Design and Analysis": "Projeto e Análise de Algoritmos",
    "Optimization": "Otimização",
    "Introduction to Optimization": "Introdução à Otimização",
    "Computational physics": "Física computacional",
    "Physics": "Física",
    "2025 — PRESENT": "2025 — ATUAL",
    "Spatiotemporal Graph Forecasting": "Previsão em Grafos Espaço-Temporais",
    "Research repository ↗": "Repositório da pesquisa ↗",
    "River-Level Forecasting": "Previsão de Nível de Rio",
    "Temporal Mobility and Epidemiology": "Mobilidade Temporal e Epidemiologia",
    "BRACIS 2026 · Intelligent Systems · LNCS 17106 · pp. 19–33": "BRACIS 2026 · Sistemas Inteligentes · LNCS 17106 · pp. 19–33",
    "GEOINFO 2025 · Proceedings of the XXV Brazilian Symposium on Geoinformatics": "GEOINFO 2025 · Anais do XXV Simpósio Brasileiro de Geoinformática",
    "CNMAC 2024 · Proceedings publication, 11(1), pp. 1–2": "CNMAC 2024 · Publicação nos anais, 11(1), pp. 1–2",
    "Graph Neural Networks": "Redes Neurais de Grafos",
    "Spatio-Temporal GNNs": "GNNs Espaço-Temporais",
    "Graph spectral analysis": "Análise espectral de grafos",
    "Python multiprocessing": "Multiprocessamento em Python",
    "Statistical data analysis": "Análise estatística de dados",
    "Web scraping": "Raspagem de dados (web scraping)",
    "Lattes CV": "Currículo Lattes",
    "Google Scholar profile ↗": "Perfil no Google Scholar ↗",
    "Bibliographic name": "Nome bibliográfico",
    "Evidence repository": "Repositório de comprovantes",
    "Google Drive folder ↗": "Pasta do Google Drive ↗",
    "Primary navigation": "Navegação principal",
    "Switch language": "Trocar idioma",
    "Animated atomic model in red and gray": "Modelo atômico animado em vermelho e cinza",
    "Interactive network of drifting red and gray nodes": "Rede interativa de nós vermelhos e cinza em movimento",
    "Project illustration": "Ilustração do projeto"
  };

  const norm = s => s.replace(/\s+/g, ' ').trim();

  const trText = base => {
    const t = PT[norm(base)];

    return t === undefined
      ? null
      : base.match(/^\s*/)[0] + t + base.match(/\s*$/)[0];
  };

  const trAttr = val => {
    if (PT[val] !== undefined) return PT[val];

    const m = val.match(/^View (.+)$/);

    return m
      ? 'Ver ' + (PT[m[1]] !== undefined ? PT[m[1]] : m[1])
      : val;
  };

  const trTitle = t =>
    t.split(' — ')
      .map((p, i) => i && PT[p] !== undefined ? PT[p] : p)
      .join(' — ');

  const origText = new WeakMap();
  const origAttr = new WeakMap();
  const baseTitle = document.title;

  const SKIP = new Set([
    'SCRIPT',
    'STYLE',
    'SVG',
    'CANVAS',
    'NOSCRIPT',
    'TEXTAREA'
  ]);

  function textNodes() {
    const out = [];

    const w = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(n) {
          const p = n.parentElement;

          return !p ||
            SKIP.has(p.tagName.toUpperCase()) ||
            p.closest('[data-en][data-pt],.lang-toggle,[translate="no"]')
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    while (w.nextNode()) {
      out.push(w.currentNode);
    }

    return out;
  }

  function translatePage(v) {
    for (const n of textNodes()) {
      const base = origText.has(n)
        ? origText.get(n)
        : n.nodeValue;

      if (v === 'en') {
        if (origText.has(n)) {
          n.nodeValue = base;
        }

        continue;
      }

      const t = trText(base);

      if (t !== null) {
        if (!origText.has(n)) {
          origText.set(n, base);
        }

        n.nodeValue = t;
      }
    }

    document
      .querySelectorAll('[aria-label],[title],[alt]')
      .forEach(el => {
        let o = origAttr.get(el);

        if (!o) {
          o = {};
          origAttr.set(el, o);
        }

        for (const a of ['aria-label', 'title', 'alt']) {
          if (!el.hasAttribute(a)) continue;

          if (!(a in o)) {
            o[a] = el.getAttribute(a);
          }

          el.setAttribute(
            a,
            v === 'pt' ? trAttr(o[a]) : o[a]
          );
        }
      });

    document.title = v === 'pt'
      ? trTitle(baseTitle)
      : baseTitle;
  }

  window.gfcMissing = () => {
    const m = new Set();

    for (const n of textNodes()) {
      const t = norm(n.nodeValue);

      if (
        /[A-Za-z]{3}/.test(t) &&
        trText(n.nodeValue) === null &&
        !origText.has(n)
      ) {
        m.add(t);
      }
    }

    return [...m];
  };

  function setLang(v) {
    lang = v;

    sessionStorage.setItem('gfc-lang', v);
    document.documentElement.lang = v;

    document
      .querySelectorAll('[data-en][data-pt]')
      .forEach(el => {
        el.textContent = el.dataset[v];
      });

    translatePage(v);

    if (langButton) {
      langButton.textContent = v === 'en' ? 'PT ↗' : 'EN ↗';
    }
  }

  setLang(lang);

  if (langButton) {
    langButton.addEventListener('click', () => {
      setLang(lang === 'en' ? 'pt' : 'en');
    });
  }

  if (menu && nav) {
    menu.addEventListener('click', () => {
      const on = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(on));
    });
  }

  const year = document.querySelector('#year');

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const reduced = matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach(el => {
    if (reduced) {
      el.classList.add('visible');
    } else {
      observer.observe(el);
    }
  });

})();
