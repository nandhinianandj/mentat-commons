'use client';

import React, { useState, useEffect } from 'react';
import ShieldText from '../../components/ShieldText';
import EmptyState from '../../components/EmptyState';
import {
  SkeletonSidebarIndex,
  SkeletonDetailView,
  SkeletonLine
} from '../../components/Skeleton';
import {
  Search,
  Briefcase,
  Cpu,
  Users,
  Compass,
  Sparkles,
  BookOpen,
  MessageSquare,
  Award,
  FileText,
  ArrowRight,
  Copy,
  Check,
  ChevronRight,
  AlertCircle,
  Key,
  ExternalLink,
  Maximize2,
  X,
  Database,
  Terminal,
  Grid,
  Target,
  Star
} from 'lucide-react';
import { t } from '../../lib/i18n';

export default function CareerKBPage() {
  // State Management
  const [searchQuery, setSearchQuery] = useState('');
  const [navigationMode, setNavigationMode] = useState('type'); // 'axis', 'org', 'tech', 'domain', 'type'

  // Knowledge Graph State
  const [selectedNode, setSelectedNode] = useState(null); // { type, id, data }

  // Data State
  const [ckbData, setCkbData] = useState({
    experiences: [],
    projects: [],
    skills: {},
    talks: [],
    community: [],
    writing: {
      articles: [],
      essays: [],
      research_notes: [],
      stories: [],
      blog_posts: [],
      talk_proposals: [],
      white_papers: []
    }
  });
  const [graphData, setGraphData] = useState({ nodes: [], edges: [] });
  const [loadingData, setLoadingData] = useState(true);

  // Lightbox State
  const [lightboxImage, setLightboxImage] = useState(null); // { url, caption }

  // RAG / Assistant State
  const [showAssistant, setShowAssistant] = useState(false);
  const [assistantMode, setAssistantMode] = useState('search'); // 'search', 'resume', 'interview'
  const [ragQuery, setRagQuery] = useState('');
  const [ragResult, setRagResult] = useState('');
  const [ragMatches, setRagMatches] = useState([]);
  const [ragLoading, setRagLoading] = useState(false);

  // Generator State
  const [jobDescription, setJobDescription] = useState('');
  const [generatedData, setGeneratedData] = useState(null);
  const [generatorLoading, setGeneratorLoading] = useState(false);
  const [generatorTab, setGeneratorTab] = useState('resume');

  // Interview State
  const [interviewQuestion, setInterviewQuestion] = useState('');
  const [interviewPrep, setInterviewPrep] = useState(null);
  const [interviewLoading, setInterviewLoading] = useState(false);
  const [apiWarning, setApiWarning] = useState('');

  // API Key config
  const [apiKey, setApiKey] = useState('');
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');

  // Load CKB Data
  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/ckb/data');
        if (response.ok) {
          const data = await response.json();
          setCkbData(data);

          let selectedFromQuery = false;
          if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            const axisParam = params.get('axis');
            const searchParam = params.get('search');
            if (axisParam) {
              setNavigationMode('axis');
            }
            if (searchParam) {
              setSearchQuery(searchParam);
            }

            const nodeId = params.get('node') || params.get('id');
            if (nodeId) {
              const proj = data.projects.find(p => p.id === nodeId);
              if (proj) {
                setSelectedNode({ type: 'project', id: nodeId, data: proj });
                selectedFromQuery = true;
              }
              const exp = data.experiences.find(e => e.id === nodeId);
              if (exp) {
                setSelectedNode({ type: 'experience', id: nodeId, data: exp });
                selectedFromQuery = true;
              }
              const talk = data.talks.find(tItem => tItem.id === nodeId);
              if (talk) {
                setSelectedNode({ type: 'talk', id: nodeId, data: talk });
                selectedFromQuery = true;
              }
              const comm = data.community.find(c => c.id === nodeId);
              if (comm) {
                setSelectedNode({ type: 'community', id: nodeId, data: comm });
                selectedFromQuery = true;
              }
              if (!selectedFromQuery) {
                Object.entries(data.writing).forEach(([cat, list]) => {
                  const w = list.find(item => item.id === nodeId || item.id === `write-${nodeId}`);
                  if (w) {
                    setSelectedNode({ type: 'writing', id: w.id, data: { ...w, category: cat } });
                    selectedFromQuery = true;
                  }
                });
              }
            }
          }

          if (!selectedFromQuery && data.projects && data.projects.length > 0) {
            const axelrod = data.projects.find(p => p.id === 'proj-axelrod');
            if (axelrod) {
              setSelectedNode({ type: 'project', id: 'proj-axelrod', data: axelrod });
            } else {
              setSelectedNode({ type: 'project', id: data.projects[0].id, data: data.projects[0] });
            }
          }
        }

        const graphResponse = await fetch('/api/ckb/graph');
        if (graphResponse.ok) {
          const gData = await graphResponse.json();
          setGraphData(gData);
        }
      } catch (err) {
        console.error("Error loading career data:", err);
      } finally {
        setLoadingData(false);
      }
    }
    fetchData();

    if (typeof window !== 'undefined') {
      const storedKey = localStorage.getItem('ckb_api_key') || '';
      setApiKey(storedKey);
    }
  }, []);

  // Escape key support for lightbox modal
  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  const handleSaveKey = (e) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      localStorage.setItem('ckb_api_key', apiKey);
    }
    setShowKeyConfig(false);
  };

  const handleCopy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  // Execute RAG Search
  const handleRAGSearch = async (e, customQuery = '') => {
    if (e) e.preventDefault();
    const queryToSearch = customQuery || ragQuery;
    if (!queryToSearch.trim()) return;

    setRagLoading(true);
    setRagResult('');
    setRagMatches([]);
    setApiWarning('');

    try {
      const res = await fetch('/api/ckb/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'query',
          query: queryToSearch,
          apiKey: apiKey || undefined
        })
      });

      if (res.ok) {
        const data = await res.json();
        setRagResult(data.answer);
        setRagMatches(data.matches || []);
        setApiWarning(data.warning || '');
      } else {
        const err = await res.json();
        setRagResult(`Error: ${err.error || 'Failed to retrieve responses'}`);
      }
    } catch (err) {
      setRagResult(`Network error: ${err.message}`);
    } finally {
      setRagLoading(false);
    }
  };

  // Tailor Resume
  const handleTailorOutput = async (e) => {
    if (e) e.preventDefault();
    if (!jobDescription.trim()) return;

    setGeneratorLoading(true);
    setApiWarning('');

    try {
      const res = await fetch('/api/ckb/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'generate',
          jobDescription: jobDescription,
          apiKey: apiKey || undefined
        })
      });

      if (res.ok) {
        const data = await res.json();
        setGeneratedData(data);
        setApiWarning(data.warning || '');
      } else {
        setApiWarning(t('ui.career_page.error_tailor'));
      }
    } catch (err) {
      setApiWarning(`${t('ui.career_page.error_tailor')} (${err.message})`);
    } finally {
      setGeneratorLoading(false);
    }
  };

  // Interview Prep
  const handleInterviewPrep = async (e, customQuestion = '') => {
    if (e) e.preventDefault();
    const questionToAsk = customQuestion || interviewQuestion;
    if (!questionToAsk.trim()) return;

    setInterviewLoading(true);
    setInterviewPrep(null);
    setApiWarning('');

    try {
      const res = await fetch('/api/ckb/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'interview',
          question: questionToAsk,
          apiKey: apiKey || undefined
        })
      });

      if (res.ok) {
        const data = await res.json();
        setInterviewPrep(data.structure);
        setApiWarning(data.warning || '');
      } else {
        setApiWarning(t('ui.career_page.error_interview'));
      }
    } catch (err) {
      setApiWarning(`${t('ui.career_page.error_interview')} (${err.message})`);
    } finally {
      setInterviewLoading(false);
    }
  };

  // Helpers to select nodes programmatically (Interconnected Graph Navigation)
  const selectNodeById = (id, type) => {
    if (type === 'project') {
      const item = ckbData.projects.find(p => p.id === id);
      if (item) setSelectedNode({ type, id, data: item });
    } else if (type === 'experience') {
      const item = ckbData.experiences.find(e => e.id === id);
      if (item) setSelectedNode({ type, id, data: item });
    } else if (type === 'talk') {
      const item = ckbData.talks.find(tItem => tItem.id === id);
      if (item) setSelectedNode({ type, id, data: item });
    } else if (type === 'community') {
      const item = ckbData.community.find(c => c.id === id);
      if (item) setSelectedNode({ type, id, data: item });
    } else if (type === 'writing') {
      let found = null;
      Object.entries(ckbData.writing).forEach(([cat, list]) => {
        const w = list.find(item => item.id === id);
        if (w) found = { ...w, category: cat };
      });
      if (found) setSelectedNode({ type, id, data: found });
    } else if (type === 'skill') {
      const entry = Object.entries(ckbData.skills).find(
        ([name]) => name.toLowerCase().replace(/\s+/g, '-') === id.replace('skill-', '')
      );
      if (entry) {
        setSelectedNode({ type, id, data: { name: entry[0], ...entry[1] } });
      }
    }
  };

  // Grouping structures for graph rendering
  const getGraphNodes = () => {
    const nodes = [];
    const matchesSearch = (text) => {
      return !searchQuery || String(text).toLowerCase().includes(searchQuery.toLowerCase());
    };

    if (navigationMode === 'type') {
      if (ckbData.experiences) {
        ckbData.experiences.forEach(e => {
          if (matchesSearch(e.organization + e.role + e.summary)) {
            nodes.push({ type: 'experience', id: e.id, label: `${e.role} at ${e.organization}`, category: 'Experiences' });
          }
        });
      }
      if (ckbData.projects) {
        ckbData.projects.forEach(p => {
          if (matchesSearch(p.title + p.problem + p.solution)) {
            nodes.push({ type: 'project', id: p.id, label: p.title, category: 'Projects' });
          }
        });
      }
      if (ckbData.skills) {
        Object.entries(ckbData.skills).forEach(([name, data]) => {
          if (matchesSearch(name + JSON.stringify(data.categories))) {
            nodes.push({ type: 'skill', id: `skill-${name.toLowerCase().replace(/\s+/g, '-')}`, label: name, category: 'Skills' });
          }
        });
      }
      if (ckbData.talks) {
        ckbData.talks.forEach(tItem => {
          if (matchesSearch(tItem.topic + tItem.lessons)) {
            nodes.push({ type: 'talk', id: tItem.id, label: tItem.topic, category: 'Talks' });
          }
        });
      }
      if (ckbData.community) {
        ckbData.community.forEach(c => {
          if (matchesSearch(c.name + JSON.stringify(c))) {
            nodes.push({ type: 'community', id: c.id, label: c.name, category: 'Community Work' });
          }
        });
      }
      if (ckbData.writing) {
        const featuredNodes = [];
        Object.entries(ckbData.writing).forEach(([, list]) => {
          list.forEach(w => {
            if (w.featured && matchesSearch(w.title + w.summary)) {
              featuredNodes.push({ type: 'writing', id: w.id, label: w.title, category: 'Featured Collection', isFeatured: true });
            }
          });
        });
        if (featuredNodes.length > 0) {
          nodes.push(...featuredNodes);
        }

        Object.entries(ckbData.writing).forEach(([cat, list]) => {
          list.forEach(w => {
            if (matchesSearch(w.title + w.summary)) {
              nodes.push({ type: 'writing', id: w.id, label: w.title, category: `Writing: ${cat.replace('_', ' ')}` });
            }
          });
        });
      }
    } else if (navigationMode === 'axis') {
      const axes = ['axis-i', 'axis-ii', 'axis-iii'];
      axes.forEach(axis => {
        const axisLabel =
          axis === 'axis-i'
            ? 'Axis I: Technical Leadership'
            : axis === 'axis-ii'
              ? 'Axis II: Human Systems'
              : 'Axis III: Decision Systems';

        if (ckbData.experiences) {
          ckbData.experiences.forEach(e => {
            if (e.axes.includes(axis) && matchesSearch(e.organization + e.role)) {
              nodes.push({ type: 'experience', id: e.id, label: `${e.role} at ${e.organization}`, category: axisLabel });
            }
          });
        }
        if (ckbData.projects) {
          ckbData.projects.forEach(p => {
            if (p.axes.includes(axis) && matchesSearch(p.title)) {
              nodes.push({ type: 'project', id: p.id, label: p.title, category: axisLabel });
            }
          });
        }
        if (ckbData.talks) {
          ckbData.talks.forEach(tItem => {
            if (tItem.axes.includes(axis) && matchesSearch(tItem.topic)) {
              nodes.push({ type: 'talk', id: tItem.id, label: tItem.topic, category: axisLabel });
            }
          });
        }
        if (ckbData.community) {
          ckbData.community.forEach(c => {
            if (c.axes.includes(axis) && matchesSearch(c.name)) {
              nodes.push({ type: 'community', id: c.id, label: c.name, category: axisLabel });
            }
          });
        }
        if (ckbData.writing) {
          Object.entries(ckbData.writing).forEach(([, list]) => {
            list.forEach(w => {
              if (w.axes.includes(axis) && matchesSearch(w.title)) {
                nodes.push({ type: 'writing', id: w.id, label: w.title, category: axisLabel });
              }
            });
          });
        }
      });
    } else if (navigationMode === 'org') {
      const orgs = ['Mentat Commons', 'Bene Data Collective', 'Mentat Theatre', 'Desert Intelligence'];
      orgs.forEach(org => {
        if (ckbData.experiences) {
          ckbData.experiences.forEach(e => {
            if (e.organization === org && matchesSearch(e.role)) {
              nodes.push({ type: 'experience', id: e.id, label: e.role, category: org });
            }
          });
        }
        if (ckbData.projects) {
          ckbData.projects.forEach(p => {
            if (p.organization === org && matchesSearch(p.title)) {
              nodes.push({ type: 'project', id: p.id, label: p.title, category: org });
            }
          });
        }
      });
    } else if (navigationMode === 'tech') {
      const techs = ['Python', 'Rust', 'WebAssembly', 'PyTorch', 'Docker', 'SQL', 'React', 'Dart', 'Flutter', 'Applied Improvisation'];
      techs.forEach(tech => {
        if (ckbData.experiences) {
          ckbData.experiences.forEach(e => {
            if (e.technologies.includes(tech) && matchesSearch(e.role)) {
              nodes.push({ type: 'experience', id: e.id, label: `${e.role} at ${e.organization}`, category: tech });
            }
          });
        }
        if (ckbData.projects) {
          ckbData.projects.forEach(p => {
            if (p.technologies.includes(tech) && matchesSearch(p.title)) {
              nodes.push({ type: 'project', id: p.id, label: p.title, category: tech });
            }
          });
        }
      });
    } else if (navigationMode === 'domain') {
      const domains = ['Systems Design', 'Decision Design', 'Applied AI/ML', 'Organizational Learning', 'Restorative Practices', 'Applied Improvisation'];
      domains.forEach(domain => {
        if (ckbData.experiences) {
          ckbData.experiences.forEach(e => {
            if (e.domains && e.domains.includes(domain) && matchesSearch(e.role)) {
              nodes.push({ type: 'experience', id: e.id, label: `${e.role} at ${e.organization}`, category: domain });
            }
          });
        }
      });
    }

    return nodes;
  };

  const graphNodes = getGraphNodes();
  const groupedNodes = graphNodes.reduce((acc, curr) => {
    if (!acc[curr.category]) acc[curr.category] = [];
    acc[curr.category].push(curr);
    return acc;
  }, {});

  // Find related entities for selected node
  const getRelatedEntities = (node) => {
    if (!node) return [];
    const related = [];
    const id = node.id;
    const data = node.data;

    const getGraphNodeId = (nid, ntype) => {
      if (ntype === 'writing') return nid.replace(/^write-/, '');
      if (ntype === 'skill') return nid.replace(/^skill-/, '').replace(/-/g, '_');
      return nid;
    };

    const graphId = getGraphNodeId(id, node.type);

    if (graphData && graphData.edges && graphData.edges.length > 0) {
      const neighbors = new Set();
      graphData.edges.forEach(edge => {
        let neighborId = null;
        const relation = edge.relation;
        if (edge.source === graphId) {
          neighborId = edge.target;
        } else if (edge.target === graphId) {
          neighborId = edge.source;
        }
        if (neighborId) {
          neighbors.add(JSON.stringify({ id: neighborId, relation }));
        }
      });

      neighbors.forEach(str => {
        const { id: nId, relation } = JSON.parse(str);
        let matched = null;
        let matchedType = null;
        let matchedLabel = null;

        const exp = ckbData.experiences.find(e => e.id === nId);
        if (exp) {
          matched = exp;
          matchedType = 'experience';
          matchedLabel = `${exp.role} at ${exp.organization}`;
        }

        const proj = ckbData.projects.find(p => p.id === nId);
        if (proj) {
          matched = proj;
          matchedType = 'project';
          matchedLabel = proj.title;
        }

        const talk = ckbData.talks.find(tItem => tItem.id === nId);
        if (talk) {
          matched = talk;
          matchedType = 'talk';
          matchedLabel = talk.topic;
        }

        const comm = ckbData.community.find(c => c.id === nId);
        if (comm) {
          matched = comm;
          matchedType = 'community';
          matchedLabel = comm.name;
        }

        if (!matched) {
          Object.entries(ckbData.writing).forEach(([, list]) => {
            const w = list.find(item => item.id === nId || item.id === `write-${nId}`);
            if (w) {
              matched = w;
              matchedType = 'writing';
              matchedLabel = w.title;
            }
          });
        }

        if (!matched && (nId.startsWith('skill_') || nId.startsWith('technology_') || nId.startsWith('concept_') || nId.startsWith('organization_'))) {
          const cleanName = nId.replace(/^(skill_|technology_|concept_|organization_)/, '').replace(/_/g, ' ');
          const entry = Object.entries(ckbData.skills).find(([name]) => name.toLowerCase() === cleanName.toLowerCase());
          if (entry) {
            matched = { name: entry[0], ...entry[1] };
            matchedType = 'skill';
            matchedLabel = entry[0];
          }
        }

        if (matched) {
          const relLabel = relation ? relation.charAt(0).toUpperCase() + relation.slice(1) + ': ' : '';
          related.push({
            id: matchedType === 'skill' ? `skill-${matchedLabel.toLowerCase().replace(/\s+/g, '-')}` : matched.id,
            type: matchedType,
            label: `${relLabel}${matchedLabel}`
          });
        }
      });
    }

    if (related.length === 0) {
      if (node.type === 'experience') {
        ckbData.projects.forEach(p => {
          if (p.organization === data.organization) {
            related.push({ id: p.id, type: 'project', label: `Project: ${p.title}` });
          }
        });
        Object.keys(ckbData.skills || {}).forEach(sName => {
          if (data.technologies && data.technologies.includes(sName)) {
            related.push({ id: `skill-${sName.toLowerCase().replace(/\s+/g, '-')}`, type: 'skill', label: `Skill: ${sName}` });
          }
        });
      } else if (node.type === 'project') {
        ckbData.experiences.forEach(e => {
          if (e.organization === data.organization) {
            related.push({ id: e.id, type: 'experience', label: `Experience: ${e.role} at ${e.organization}` });
          }
        });
        Object.keys(ckbData.skills || {}).forEach(sName => {
          if (data.technologies && data.technologies.includes(sName)) {
            related.push({ id: `skill-${sName.toLowerCase().replace(/\s+/g, '-')}`, type: 'skill', label: `Skill: ${sName}` });
          }
        });
        ckbData.talks.forEach(tItem => {
          if (tItem.related_projects && tItem.related_projects.includes(id)) {
            related.push({ id: tItem.id, type: 'talk', label: `Talk: ${tItem.topic}` });
          }
        });
      } else if (node.type === 'skill') {
        const prjIds = [];
        Object.values(data.categories).forEach(cat => {
          (cat.projects || []).forEach(pId => {
            if (!prjIds.includes(pId)) prjIds.push(pId);
          });
        });
        prjIds.forEach(pId => {
          const p = ckbData.projects.find(proj => proj.id === pId);
          if (p) related.push({ id: p.id, type: 'project', label: `Project: ${p.title}` });
          const e = ckbData.experiences.find(exp => exp.id === pId);
          if (e) related.push({ id: e.id, type: 'experience', label: `Experience: ${e.role}` });
        });
      } else if (node.type === 'talk') {
        (data.related_projects || []).forEach(pId => {
          const p = ckbData.projects.find(proj => proj.id === pId);
          if (p) related.push({ id: p.id, type: 'project', label: `Project: ${p.title}` });
        });
        ckbData.experiences.forEach(e => {
          const commonAxis = e.axes.some(a => data.axes.includes(a));
          if (commonAxis && related.length < 5) {
            related.push({ id: e.id, type: 'experience', label: `Experience: ${e.role}` });
          }
        });
      } else if (node.type === 'writing') {
        ckbData.projects.forEach(p => {
          const commonAxis = p.axes.some(a => data.axes.includes(a));
          if (commonAxis && related.length < 4) {
            related.push({ id: p.id, type: 'project', label: `Project: ${p.title}` });
          }
        });
        ckbData.experiences.forEach(e => {
          const commonAxis = e.axes.some(a => data.axes.includes(a));
          if (commonAxis && related.length < 6) {
            related.push({ id: e.id, type: 'experience', label: `Experience: ${e.role}` });
          }
        });
      }
    }

    return related;
  };

  const relatedEntities = getRelatedEntities(selectedNode);

  return (
    <div className="container max-w-6xl mx-auto py-0 space-y-8 font-sans text-slate-100">
      {/* Top Header Section */}
      <header className="border-b border-slate-800 pb-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 bg-indigo-600 rounded-xl text-white flex items-center justify-center shrink-0">
              <Compass className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-50">
                {t('ckb.title')}
              </h1>
              <p className="text-slate-400 text-sm mt-1">
                {t('ckb.subtitle')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAssistant(!showAssistant)}
              aria-expanded={showAssistant}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-colors border cursor-pointer ${
                showAssistant
                  ? 'bg-indigo-600 border-indigo-500 text-white'
                  : 'bg-slate-900 border-slate-800 text-indigo-400 hover:text-white hover:border-slate-700'
              }`}
            >
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t('ui.career_page.assistant_toggle')}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowKeyConfig(!showKeyConfig)}
              aria-expanded={showKeyConfig}
              aria-label={t('ui.career_page.api_key_title')}
              title={t('ui.career_page.api_key_title')}
              className="p-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg transition-colors border border-slate-800 cursor-pointer"
            >
              <Key className="w-5 h-5" />
            </button>
          </div>
        </div>

        <p className="text-slate-300 text-sm leading-relaxed max-w-4xl bg-slate-900/40 p-4 rounded-xl border border-slate-800">
          {t('ui.career_page.intro_banner')}
        </p>
      </header>

      {/* API Key Modal Drawer */}
      {showKeyConfig && (
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Key className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
              <span>{t('ui.career_page.api_settings')}</span>
            </h2>
            <button
              type="button"
              onClick={() => setShowKeyConfig(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg"
              aria-label={t('ui.common.close')}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            {t('ui.career_page.api_desc')}
          </p>
          <form onSubmit={handleSaveKey} className="flex flex-col sm:flex-row gap-3">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={t('ui.career_page.api_placeholder')}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 text-sm"
            />
            <div className="flex gap-2">
              <button type="submit" className="cta text-sm">
                {t('ui.career_page.api_save')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setApiKey('');
                  localStorage.removeItem('ckb_api_key');
                  setShowKeyConfig(false);
                }}
                className="btn-secondary text-sm"
              >
                {t('ui.career_page.api_clear')}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* RAG ASSISTANT PANEL */}
      {showAssistant && (
        <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 relative space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 gap-4">
            {/* Assistant Subnavigation */}
            <div className="flex flex-wrap gap-2" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={assistantMode === 'search'}
                onClick={() => setAssistantMode('search')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  assistantMode === 'search'
                    ? 'bg-indigo-600/25 border border-indigo-500 text-indigo-300'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                }`}
              >
                <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t('ckb.tabs.search')}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={assistantMode === 'resume'}
                onClick={() => setAssistantMode('resume')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  assistantMode === 'resume'
                    ? 'bg-indigo-600/25 border border-indigo-500 text-indigo-300'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                }`}
              >
                <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t('ckb.tabs.generator')}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={assistantMode === 'interview'}
                onClick={() => setAssistantMode('interview')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  assistantMode === 'interview'
                    ? 'bg-indigo-600/25 border border-indigo-500 text-indigo-300'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t('ckb.tabs.interview')}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowAssistant(false)}
              aria-label={t('ui.career_page.close_assistant')}
              className="text-slate-400 hover:text-white p-2 hover:bg-slate-800 rounded-lg shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {apiWarning && (
            <div role="status" className="bg-indigo-950/30 border border-indigo-800/60 rounded-xl p-4 text-xs text-indigo-300 flex items-center gap-3">
              <AlertCircle className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
              <span>{apiWarning}</span>
            </div>
          )}

          {/* Assistant Mode: Search/RAG */}
          {assistantMode === 'search' && (
            <div className="space-y-4">
              <form onSubmit={handleRAGSearch} className="flex gap-3">
                <input
                  type="text"
                  value={ragQuery}
                  onChange={(e) => setRagQuery(e.target.value)}
                  placeholder={t('ckb.rag.placeholder')}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 text-sm"
                />
                <button
                  type="submit"
                  disabled={ragLoading || !ragQuery.trim()}
                  className="cta text-sm shrink-0"
                >
                  {ragLoading ? (
                    <span>{t('ui.career_page.searching')}</span>
                  ) : (
                    <>
                      <span>{t('ckb.rag.search_btn')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Suggestions */}
              <div className="flex flex-wrap gap-2">
                {[
                  "Show systems thinking projects",
                  "Find mentoring examples",
                  "Which experiences show stakeholder management?",
                  "What talks relate to Cognitive Science?"
                ].map(suggest => (
                  <button
                    key={suggest}
                    type="button"
                    onClick={() => {
                      setRagQuery(suggest);
                      handleRAGSearch(null, suggest);
                    }}
                    className="bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer"
                  >
                    {suggest}
                  </button>
                ))}
              </div>

              {/* RAG Results / Skeleton / Empty */}
              {ragLoading ? (
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-3">
                  <SkeletonLine className="h-4 w-36" />
                  <SkeletonLine className="h-4 w-full" />
                  <SkeletonLine className="h-4 w-5/6" />
                  <SkeletonLine className="h-4 w-2/3" />
                </div>
              ) : ragResult ? (
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 max-h-[320px] overflow-y-auto space-y-4">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                    <span className="text-xs font-semibold text-indigo-400 flex items-center gap-2 uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t('ui.career_page.retrieved_output')}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(ragResult, 'rag-assistant')}
                      className="text-xs text-slate-300 hover:text-white flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800"
                    >
                      {copiedKey === 'rag-assistant' ? <Check className="w-3.5 h-3.5 text-indigo-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'rag-assistant' ? t('ui.common.copied') : t('ui.common.copy')}</span>
                    </button>
                  </div>
                  <div className="text-slate-200 text-sm whitespace-pre-wrap leading-relaxed">
                    {ragResult}
                  </div>
                </div>
              ) : (
                <EmptyState
                  compact
                  icon={Search}
                  title={t('ui.empty.rag_empty_title')}
                  description={t('ui.empty.rag_empty_desc')}
                />
              )}
            </div>
          )}

          {/* Assistant Mode: Resume Tailoring */}
          {assistantMode === 'resume' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <form onSubmit={handleTailorOutput} className="space-y-4">
                <label htmlFor="career-jd-input" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  {t('ckb.generator.job_description_label')}
                </label>
                <textarea
                  id="career-jd-input"
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  rows={6}
                  placeholder={t('ckb.generator.job_description_placeholder')}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 text-sm leading-relaxed"
                />
                <button
                  type="submit"
                  disabled={generatorLoading || !jobDescription.trim()}
                  className="cta w-full text-sm"
                >
                  {generatorLoading ? t('ui.career_page.tailoring') : t('ui.career_page.generate_docs')}
                </button>
              </form>

              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 flex flex-col h-[300px]">
                {generatorLoading ? (
                  <div className="space-y-3 p-2">
                    <SkeletonLine className="h-4 w-48" />
                    <SkeletonLine className="h-4 w-full" />
                    <SkeletonLine className="h-4 w-5/6" />
                    <SkeletonLine className="h-4 w-4/5" />
                  </div>
                ) : generatedData ? (
                  <>
                    <div className="flex gap-1 border-b border-slate-800 pb-2 mb-3 overflow-x-auto">
                      {['resume', 'coverLetter', 'star', 'storyBank', 'skillsGap', 'interviewPrep'].map(tkey => (
                        <button
                          key={tkey}
                          type="button"
                          onClick={() => setGeneratorTab(tkey)}
                          className={`text-xs font-semibold px-3 py-1.5 rounded-lg capitalize transition-colors whitespace-nowrap ${
                            generatorTab === tkey ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {tkey.replace(/([A-Z])/g, ' $1')}
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-400 mb-2">
                      <span>{t('ckb.generator.traceability_disclaimer')}</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(generatedData[generatorTab], 'tailored-doc')}
                        className="flex items-center gap-1.5 hover:text-white shrink-0 ml-2"
                      >
                        {copiedKey === 'tailored-doc' ? <Check className="w-3.5 h-3.5 text-indigo-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === 'tailored-doc' ? t('ui.common.copied') : t('ui.common.copy')}</span>
                      </button>
                    </div>
                    <div className="flex-1 overflow-y-auto text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                      {generatedData[generatorTab]}
                    </div>
                  </>
                ) : (
                  <EmptyState
                    compact
                    icon={FileText}
                    title={t('ui.empty.resume_empty_title')}
                    description={t('ui.empty.resume_empty_desc')}
                  />
                )}
              </div>
            </div>
          )}

          {/* Assistant Mode: STAR Interview Prep */}
          {assistantMode === 'interview' && (
            <div className="space-y-4">
              <form onSubmit={handleInterviewPrep} className="flex gap-3">
                <input
                  type="text"
                  value={interviewQuestion}
                  onChange={(e) => setInterviewQuestion(e.target.value)}
                  placeholder={t('ckb.interview.question_placeholder')}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 text-sm"
                />
                <button
                  type="submit"
                  disabled={interviewLoading || !interviewQuestion.trim()}
                  className="cta text-sm shrink-0"
                >
                  {interviewLoading ? t('ui.career_page.preparing') : t('ui.career_page.prepare_btn')}
                </button>
              </form>

              {interviewLoading && (
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-3">
                  <SkeletonLine className="h-4 w-44" />
                  <SkeletonLine className="h-4 w-full" />
                  <SkeletonLine className="h-4 w-5/6" />
                </div>
              )}

              {interviewPrep && !interviewLoading && (
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6 max-h-[340px] overflow-y-auto">
                  <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-slate-800 pb-4 md:pb-0 md:pr-4 space-y-4">
                    <div>
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('ui.career_page.target_project')}</span>
                      <div className="font-bold text-white text-sm mt-1">{interviewPrep.bestProject}</div>
                      <span className="text-xs bg-slate-900 border border-slate-800 px-2 py-0.5 rounded font-mono text-indigo-400 inline-block mt-2">
                        ID: {interviewPrep.traceId}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('ckb.interview.supporting_evidence')}</span>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {interviewPrep.supportingEvidence && interviewPrep.supportingEvidence.map(ev => (
                          <span key={ev} className="bg-slate-900 border border-slate-800 text-slate-300 text-xs px-2 py-1 rounded font-mono">
                            {ev}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-3">
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider block">{t('ui.career_page.star_rehearsal')}</span>
                    <div className="space-y-3 text-sm leading-relaxed text-slate-300">
                      <p><strong className="text-slate-100">{t('ckb.interview.situation')}:</strong> {interviewPrep.situation}</p>
                      <p><strong className="text-slate-100">{t('ckb.interview.task')}:</strong> {interviewPrep.task}</p>
                      <p><strong className="text-slate-100">{t('ckb.interview.action')}:</strong> {interviewPrep.action}</p>
                      <p><strong className="text-slate-100">{t('ckb.interview.result')}:</strong> {interviewPrep.result}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* MAIN BROWSEABLE KNOWLEDGE GRAPH UI */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* LEFT COLUMN: INTERCONNECTED INDEX / NAVIGATION */}
        <div className="lg:col-span-1 space-y-6">
          {/* Search filter for explorer nodes */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4">
            <div className="relative flex items-center">
              <Search className="absolute left-3 w-4 h-4 text-slate-400 pointer-events-none" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('ui.career_page.filter_placeholder')}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 text-sm"
              />
            </div>
          </div>

          {/* Navigation Selector Buttons */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 space-y-3">
            <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block">
              {t('ckb.explorer.navigate_by')}
            </span>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2">
              {[
                { id: 'type', label: t('ckb.explorer.group_type'), icon: Grid },
                { id: 'axis', label: t('ckb.explorer.group_axis'), icon: Compass },
                { id: 'org', label: t('ckb.explorer.group_org'), icon: Briefcase },
                { id: 'tech', label: t('ckb.explorer.group_tech'), icon: Terminal },
                { id: 'domain', label: t('ckb.explorer.group_domain'), icon: Database }
              ].map(mode => {
                const Icon = mode.icon;
                const active = navigationMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setNavigationMode(mode.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold border transition-colors text-left cursor-pointer ${
                      active
                        ? 'bg-indigo-600 border-indigo-500 text-white'
                        : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Structured Nodes List */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 max-h-[540px] overflow-y-auto space-y-4">
            {loadingData ? (
              <SkeletonSidebarIndex />
            ) : Object.keys(groupedNodes).length === 0 ? (
              <EmptyState
                compact
                icon={Search}
                title={t('ui.empty.career_search_title')}
                description={t('ui.empty.career_search_desc')}
                actionLabel={searchQuery ? t('ui.empty.career_search_action') : undefined}
                onAction={searchQuery ? () => setSearchQuery('') : undefined}
              />
            ) : (
              Object.entries(groupedNodes).map(([category, items]) => (
                <div key={category} className="space-y-2">
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                    {items[0]?.isFeatured && <Star className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />}
                    <span>{category}</span>
                  </span>
                  <div className="space-y-1">
                    {items.map(item => {
                      const active = selectedNode && selectedNode.id === item.id;
                      return (
                        <button
                          key={`${category}-${item.id}`}
                          type="button"
                          onClick={() => selectNodeById(item.id, item.type)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 border cursor-pointer ${
                            active
                              ? 'bg-indigo-950/50 border-indigo-500/60 text-white font-semibold'
                              : 'bg-transparent border-transparent text-slate-300 hover:text-white hover:bg-slate-800/50'
                          }`}
                        >
                          <span className="truncate">{item.label}</span>
                          <ChevronRight className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${active ? 'text-indigo-400 translate-x-0.5' : 'text-slate-400'}`} aria-hidden="true" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: KNOWLEDGE INTERACTION PANELS (NODE VIEW) */}
        <div className="lg:col-span-2">
          {loadingData ? (
            <SkeletonDetailView />
          ) : selectedNode ? (
            <article aria-labelledby="selected-node-title" className="bg-slate-900/45 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6 animate-fadeIn">
              {/* Node Header */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-800 pb-6">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 bg-indigo-950/60 border border-indigo-900/60 rounded-xl text-indigo-400 flex items-center justify-center shrink-0">
                    {selectedNode.type === 'project' && <Cpu className="w-5 h-5" />}
                    {selectedNode.type === 'experience' && <Briefcase className="w-5 h-5" />}
                    {selectedNode.type === 'skill' && <Award className="w-5 h-5" />}
                    {selectedNode.type === 'talk' && <BookOpen className="w-5 h-5" />}
                    {selectedNode.type === 'community' && <Users className="w-5 h-5" />}
                    {selectedNode.type === 'writing' && <FileText className="w-5 h-5" />}
                  </span>
                  <div>
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest block">
                      {t(`ckb.explorer.${selectedNode.type === 'community' ? 'community' : selectedNode.type + 's'}`)}
                    </span>
                    <h2 id="selected-node-title" className="text-xl font-bold text-slate-50 leading-snug">
                      {selectedNode.type === 'project'
                        ? selectedNode.data.title
                        : selectedNode.type === 'skill'
                          ? selectedNode.data.name
                          : selectedNode.type === 'talk'
                            ? selectedNode.data.topic
                            : selectedNode.type === 'experience'
                              ? `${selectedNode.data.role} at ${selectedNode.data.organization}`
                              : selectedNode.data.name || selectedNode.data.title}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end text-xs text-slate-400 font-mono tabular-nums">
                  {selectedNode.data.organization && selectedNode.type !== 'experience' && (
                    <span className="font-semibold text-slate-300">{selectedNode.data.organization}</span>
                  )}
                  {selectedNode.data.start_date && (
                    <span className="bg-slate-950 px-3 py-1 rounded-full border border-slate-800 mt-1">
                      {selectedNode.data.start_date} - {selectedNode.data.end_date}
                    </span>
                  )}
                  <span className="text-xs mt-1">ID: {selectedNode.id}</span>
                </div>
              </div>

              {/* Node Details (Dynamic based on selected Type) */}
              <div className="text-slate-300 text-sm space-y-6">
                {/* Experience Entity Details */}
                {selectedNode.type === 'experience' && (
                  <div className="space-y-6">
                    <div>
                      <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block mb-2">
                        {t('ui.career_page.overview_summary')}
                      </span>
                      <p className="italic text-slate-300 leading-relaxed">{selectedNode.data.summary}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block mb-2">
                        {t('ckb.common.responsibilities')}
                      </span>
                      <ul className="list-disc pl-5 space-y-2 text-slate-200 leading-relaxed">
                        {selectedNode.data.responsibilities.map((r, i) => <li key={i}>{r}</li>)}
                      </ul>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      <div>
                        <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block mb-2">
                          {t('ckb.common.deliverables')}
                        </span>
                        <ul className="list-disc pl-5 space-y-2 text-slate-300 text-sm leading-relaxed">
                          {selectedNode.data.deliverables.map((d, i) => <li key={i}>{d}</li>)}
                        </ul>
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase text-indigo-400 tracking-wider block mb-2">
                          {t('ui.career_page.leadership_highlight')}
                        </span>
                        <ul className="list-disc pl-5 space-y-2 text-slate-200 text-sm leading-relaxed">
                          {selectedNode.data.leadership_examples.map((le, i) => <li key={i}>{le}</li>)}
                        </ul>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block mb-1">
                          {t('ui.career_page.stakeholders_mapped')}
                        </span>
                        <p className="text-sm text-slate-300">{(selectedNode.data.stakeholders || []).join(', ')}</p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block mb-1">
                          {t('ui.career_page.domains')}
                        </span>
                        <p className="text-sm text-slate-300">{(selectedNode.data.domains || []).join(', ')}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Project Entity Details */}
                {selectedNode.type === 'project' && (
                  <div className="space-y-6">
                    {selectedNode.data.links && selectedNode.data.links.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {selectedNode.data.links.map(lnk => (
                          <a
                            key={lnk.url}
                            href={lnk.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cta text-xs md:text-sm"
                          >
                            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{lnk.name}</span>
                          </a>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2">
                        <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block">
                          {t('ckb.common.problem')}
                        </span>
                        <p className="text-sm text-slate-200 leading-relaxed">{selectedNode.data.problem}</p>
                      </div>
                      <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2">
                        <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block">
                          {t('ckb.common.solution')}
                        </span>
                        <p className="text-sm text-slate-200 leading-relaxed">{selectedNode.data.solution}</p>
                      </div>
                    </div>

                    <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-2">
                      <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block">
                        {t('ui.career_page.system_architecture')}
                      </span>
                      <p className="text-sm text-slate-300 font-mono leading-relaxed">{selectedNode.data.architecture}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="text-xs font-semibold uppercase text-indigo-400 tracking-wider block">
                          {t('ui.career_page.key_decision')}
                        </span>
                        <p className="text-sm text-slate-200 leading-relaxed">{selectedNode.data.decisions}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs font-semibold uppercase text-indigo-400 tracking-wider block">
                          {t('ui.career_page.tradeoffs_faced')}
                        </span>
                        <p className="text-sm text-slate-300 leading-relaxed">{selectedNode.data.tradeoffs}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block">
                        {t('ckb.common.impact')}
                      </span>
                      <ul className="list-disc pl-5 space-y-1.5 text-slate-200 text-sm leading-relaxed">
                        {selectedNode.data.impact.map((imp, i) => <li key={i}>{imp}</li>)}
                      </ul>
                    </div>

                    {/* Visual Gallery for Projects (accessible button triggers + lightbox support) */}
                    {selectedNode.data.screenshots && selectedNode.data.screenshots.length > 0 && (
                      <div className="pt-6 border-t border-slate-800 space-y-4">
                        <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                          <Maximize2 className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
                          <span>{t('ckb.explorer.screenshot_gallery')}</span>
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {selectedNode.data.screenshots.map((shot, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setLightboxImage(shot)}
                              className="bg-slate-950 border border-slate-800 rounded-xl p-3 hover:border-indigo-500/60 cursor-pointer transition-colors group overflow-hidden text-left"
                              title={t('ckb.explorer.click_zoom')}
                            >
                              <div className="h-32 bg-slate-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                                {shot.url.includes('placeholder') ? (
                                  <div className="w-full h-full flex flex-col justify-between p-3 font-mono text-xs text-slate-400 bg-gradient-to-br from-indigo-950/30 via-slate-900 to-slate-950">
                                    <div className="flex justify-between">
                                      <span>[SCREEN_{idx + 1}]</span>
                                      <span className="text-indigo-400 font-semibold">{t('ui.portfolio.ready_badge')}</span>
                                    </div>
                                    <div className="text-center text-indigo-400/80 font-semibold uppercase tracking-wider">
                                      {t('ui.portfolio.simulation_view')}
                                    </div>
                                    <div className="text-right text-slate-400">{t('ui.portfolio.fps_badge')}</div>
                                  </div>
                                ) : (
                                  <img
                                    src={shot.url}
                                    alt={shot.caption}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  />
                                )}
                              </div>
                              <p className="text-xs text-slate-400 leading-snug mt-2 line-clamp-2">
                                {shot.caption}
                              </p>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Skill Entity Details */}
                {selectedNode.type === 'skill' && (
                  <div className="space-y-4">
                    <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block">
                      {t('ui.career_page.structured_categories')}
                    </span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(selectedNode.data.categories || {}).map(([catName, catVal]) => (
                        <div key={catName} className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl flex flex-col justify-between space-y-4">
                          <div className="space-y-2">
                            <div className="flex justify-between font-bold text-sm text-white gap-2">
                              <span>{catName}</span>
                              <span className="text-indigo-400 font-mono text-xs tabular-nums shrink-0">
                                {catVal.confidence} / {catVal.yearsOfExperience} yrs
                              </span>
                            </div>
                            <p className="text-sm text-slate-300 leading-relaxed">{catVal.description}</p>
                          </div>
                          {catVal.projects && catVal.projects.length > 0 && (
                            <div className="pt-3 border-t border-slate-800">
                              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block mb-2">
                                {t('ui.career_page.projects_using')}
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {catVal.projects.map(projId => (
                                  <button
                                    key={projId}
                                    type="button"
                                    onClick={() => selectNodeById(projId, projId.startsWith('proj') ? 'project' : 'experience')}
                                    className="bg-slate-900 hover:bg-indigo-950/40 text-slate-300 hover:text-indigo-300 text-xs border border-slate-800 hover:border-indigo-500/50 px-2.5 py-1 rounded-md font-mono transition-colors cursor-pointer"
                                  >
                                    {projId}
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Talk Entity Details */}
                {selectedNode.type === 'talk' && (
                  <div className="space-y-4">
                    <div>
                      <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block mb-1">
                        {t('ui.career_page.abstract_overview')}
                      </span>
                      <p className="text-sm text-slate-200 italic leading-relaxed">{selectedNode.data.abstract}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block mb-1">
                          {t('ui.career_page.target_audience')}
                        </span>
                        <p className="text-sm text-slate-300">{selectedNode.data.audience} ({selectedNode.data.duration})</p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block mb-1">
                          {t('ui.career_page.presentation_lessons')}
                        </span>
                        <p className="text-sm text-slate-200 leading-relaxed">{selectedNode.data.lessons}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Community Entity Details */}
                {selectedNode.type === 'community' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {['volunteering', 'theatre', 'facilitation', 'partnerships', 'workshops', 'organizing'].map(cKey => {
                      const valList = selectedNode.data[cKey];
                      if (!valList || valList.length === 0) return null;
                      return (
                        <div key={cKey} className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl space-y-2">
                          <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest block border-b border-slate-800 pb-2">
                            {t(`ckb.common.${cKey}`)}
                          </span>
                          <p className="text-sm text-slate-200 leading-relaxed">{valList[0]}</p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Writing Entity Details */}
                {selectedNode.type === 'writing' && (
                  <div className="space-y-6">
                    {selectedNode.data.ai_assisted && (
                      <div className="bg-indigo-950/35 border border-indigo-800/60 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider block">
                            {t('ui.career_page.spec_research_banner')}
                          </span>
                          <p className="text-xs text-slate-300 leading-normal">
                            {t('ui.career_page.spec_research_sub')}
                          </p>
                        </div>
                        <a
                          href={`/narrative?node=${selectedNode.id}`}
                          className="cta text-xs shrink-0"
                        >
                          {t('ui.career_page.read_narrative')}
                        </a>
                      </div>
                    )}

                    <div className="flex flex-wrap justify-between items-center gap-2 bg-slate-950/70 p-3 rounded-xl border border-slate-800 text-xs font-mono text-slate-400 tabular-nums">
                      <span>{t('ui.career_page.reading_time')} {selectedNode.data.reading_time || t('ui.career_page.default_reading_time')}</span>
                      {selectedNode.data.tags && selectedNode.data.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {selectedNode.data.tags.map(tag => (
                            <span key={tag} className="bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded text-xs">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block">
                        {t('ckb.common.abstract')}
                      </span>
                      <ShieldText className="text-sm text-slate-200 bg-slate-950/70 p-4 rounded-xl border border-slate-800 leading-relaxed italic">
                        {selectedNode.data.abstract || selectedNode.data.summary}
                      </ShieldText>
                    </div>

                    {selectedNode.data.problem && selectedNode.data.problem !== selectedNode.data.summary && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-1.5">
                          <span className="text-xs font-semibold text-slate-400 uppercase block">{t('ui.career_page.problem_scoped')}</span>
                          <ShieldText className="text-sm text-slate-200 leading-relaxed">{selectedNode.data.problem}</ShieldText>
                        </div>
                        <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-1.5">
                          <span className="text-xs font-semibold text-slate-400 uppercase block">{t('ui.career_page.context_scoping')}</span>
                          <ShieldText className="text-sm text-slate-200 leading-relaxed">{selectedNode.data.context}</ShieldText>
                        </div>
                      </div>
                    )}

                    {selectedNode.data.key_ideas && selectedNode.data.key_ideas.length > 0 && selectedNode.data.key_ideas[0] !== selectedNode.data.summary && (
                      <div className="space-y-2">
                        <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block">
                          {t('ui.career_page.key_ideas')}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {selectedNode.data.key_ideas.map((idea, idx) => (
                            <span key={idx} className="bg-slate-800/80 text-slate-200 text-xs px-3 py-1 rounded-lg border border-slate-700 font-medium">
                              {idea}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {selectedNode.data.lessons && selectedNode.data.lessons !== 'Refer to post content for technical insights.' && (
                      <div className="space-y-2">
                        <span className="text-xs font-semibold uppercase text-indigo-400 tracking-wider block font-mono">
                          {t('ckb.common.lessons')}
                        </span>
                        <ShieldText className="text-sm text-slate-200 bg-slate-950/50 p-4 rounded-xl border border-slate-800 leading-relaxed">
                          {selectedNode.data.lessons}
                        </ShieldText>
                      </div>
                    )}

                    {selectedNode.data.content && (
                      <div className="space-y-2">
                        <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider block">
                          {t('ui.career_page.outline_assertions')}
                        </span>
                        <ShieldText className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap max-w-prose">
                          {selectedNode.data.content}
                        </ShieldText>
                      </div>
                    )}

                    {selectedNode.data.situation && (
                      <div className="border-t border-slate-800 pt-6 space-y-4">
                        <span className="text-xs font-semibold uppercase text-indigo-400 tracking-wider flex items-center gap-2">
                          <Target className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{t('ui.career_page.star_evidence')}</span>
                        </span>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-1.5">
                            <span className="text-xs font-semibold text-slate-400 uppercase block">{t('ckb.interview.situation')}</span>
                            <ShieldText className="text-sm text-slate-200 leading-relaxed">{selectedNode.data.situation}</ShieldText>
                          </div>
                          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-1.5">
                            <span className="text-xs font-semibold text-slate-400 uppercase block">{t('ckb.interview.task')}</span>
                            <ShieldText className="text-sm text-slate-200 leading-relaxed">{selectedNode.data.task}</ShieldText>
                          </div>
                          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-1.5">
                            <span className="text-xs font-semibold text-slate-400 uppercase block">{t('ckb.interview.action')}</span>
                            <ShieldText className="text-sm text-slate-200 leading-relaxed">{selectedNode.data.action}</ShieldText>
                          </div>
                          <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 space-y-1.5">
                            <span className="text-xs font-semibold text-slate-400 uppercase block">{t('ckb.interview.result')}</span>
                            <ShieldText className="text-sm text-slate-200 leading-relaxed">{selectedNode.data.result}</ShieldText>
                          </div>
                        </div>
                        {selectedNode.data.tradeoffs && (
                          <div className="text-sm text-slate-300">
                            <strong className="text-slate-200">{t('ckb.common.trade_offs')}:</strong> {selectedNode.data.tradeoffs}
                          </div>
                        )}
                        {selectedNode.data.stakeholders && selectedNode.data.stakeholders.length > 0 && (
                          <div className="text-sm text-slate-300">
                            <strong className="text-slate-200">{t('ckb.common.stakeholders')}:</strong> {selectedNode.data.stakeholders.join(', ')}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Node Metadata Footer */}
              <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-3 justify-between items-center text-xs">
                <div className="flex flex-wrap gap-2">
                  {selectedNode.data.axes && selectedNode.data.axes.map(axis => (
                    <span key={axis} className="bg-indigo-950/50 text-indigo-300 border border-indigo-900/60 text-xs px-3 py-1 rounded-full font-semibold capitalize">
                      {axis.replace('-', ' ')}
                    </span>
                  ))}
                </div>

                {selectedNode.data.evidence_links && (
                  <div className="flex flex-wrap gap-3">
                    {selectedNode.data.evidence_links.map((link, idx) => (
                      <a
                        key={idx}
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-slate-300 hover:text-indigo-300 flex items-center gap-1.5 hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t('ui.common.link_prefix')} #{idx + 1}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* INTERCONNECTED RELATED NODES FOOTER */}
              {relatedEntities.length > 0 && (
                <div className="pt-6 border-t border-slate-800 space-y-3">
                  <span className="text-xs font-semibold uppercase text-indigo-400 tracking-wider block">
                    {t('ckb.explorer.related_entities')}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {relatedEntities.map(rel => (
                      <button
                        key={rel.id}
                        type="button"
                        onClick={() => selectNodeById(rel.id, rel.type)}
                        className="flex items-center gap-2 px-3 py-2 bg-slate-950/70 hover:bg-indigo-950/30 border border-slate-800 hover:border-indigo-500/50 rounded-lg text-xs font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-indigo-400 shrink-0" aria-hidden="true" />
                        <span>{rel.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </article>
          ) : (
            <EmptyState
              icon={Compass}
              title={t('ui.empty.career_select_title')}
              description={t('ui.empty.career_select_desc')}
            />
          )}
        </div>
      </div>

      {/* LIGHTBOX MODAL DIALOG */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.caption}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4 animate-fadeIn"
        >
          <div className="absolute top-4 right-4 z-50">
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label={t('ui.career_page.close_lightbox')}
              className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-full text-white transition-transform active:scale-95"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center gap-4"
          >
            {lightboxImage.url.includes('placeholder') ? (
              <div className="w-full h-80 sm:h-[448px] bg-slate-900 border border-slate-800 rounded-2xl flex flex-col justify-between p-6 font-mono shadow-2xl relative overflow-hidden">
                <div className="flex justify-between items-center text-slate-400 text-xs border-b border-slate-800 pb-4">
                  <span>[MENTAT_COMMONS // AXELROD_GRID_SIMULATOR]</span>
                  <span className="text-indigo-400 font-semibold bg-indigo-950/60 px-2.5 py-1 rounded border border-indigo-900/60">
                    {t('ui.portfolio.ready_badge')}
                  </span>
                </div>

                <div className="my-auto flex flex-col items-center justify-center text-center space-y-4">
                  <Maximize2 className="w-10 h-10 text-indigo-400/70" aria-hidden="true" />
                  <div className="text-indigo-400 uppercase tracking-widest text-sm font-bold py-1.5 px-4 bg-indigo-950/40 rounded-lg border border-indigo-900/50">
                    {lightboxImage.caption.split(':')[0]}
                  </div>
                  <p className="text-slate-300 max-w-md text-xs leading-relaxed">
                    {lightboxImage.caption}
                  </p>
                </div>

                <div className="flex justify-between items-center text-slate-400 text-xs font-mono border-t border-slate-800 pt-4">
                  <span>Payoff matrix: T=5, R=3, P=1, S=0</span>
                  <span>10,000 agents | 60 FPS WebAssembly</span>
                </div>
              </div>
            ) : (
              <div className="w-full max-h-[70vh] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex items-center justify-center shadow-2xl p-2">
                <img
                  src={lightboxImage.url}
                  alt={lightboxImage.caption}
                  className="max-w-full max-h-[68vh] object-contain rounded-xl"
                />
              </div>
            )}

            <div className="text-slate-200 text-center max-w-2xl px-6 py-4 bg-slate-900/90 border border-slate-800 rounded-xl">
              <p className="text-sm leading-relaxed">{lightboxImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
