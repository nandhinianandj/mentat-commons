"use client";

import React, { useState, useEffect } from 'react';
import {
  FileText,
  Sparkles,
  Upload,
  Download,
  Copy,
  Check,
  Key,
  Brain,
  AlertCircle,
  RefreshCw,
  Eye,
  EyeOff,
  ExternalLink,
  X
} from 'lucide-react';
import { t } from '../../lib/i18n';
import EmptyState from '../../components/EmptyState';
import { SkeletonLine } from '../../components/Skeleton';

export default function CopilotWorkspace() {
  // Config state
  const [ckbData, setCkbData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('resume');
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);

  // Inputs state
  const [jdText, setJdText] = useState('');

  // Outputs state
  const [outputs, setOutputs] = useState({
    resume: '',
    cover_letter: '',
    interview_notes: ''
  });
  const [citations, setCitations] = useState([]);
  const [compileError, setCompileError] = useState('');

  // Editor state
  const [editingCkb, setEditingCkb] = useState(false);
  const [rawCkbText, setRawCkbText] = useState('');
  const [saveStatus, setSaveStatus] = useState({ type: '', msg: '' });

  // Interaction state
  const [selectedCitationDetail, setSelectedCitationDetail] = useState(null);
  const [copiedTab, setCopiedTab] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch('/api/ckb/data');
        if (res.ok) {
          const data = await res.json();
          setCkbData(data);
          setRawCkbText(JSON.stringify(data, null, 2));
        }
      } catch (err) {
        console.error("Error loading CKB data:", err);
      }
    }
    loadData();
  }, []);

  useEffect(() => {
    if (!editingCkb && !selectedCitationDetail) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setEditingCkb(false);
        setSelectedCitationDetail(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editingCkb, selectedCitationDetail]);

  const handleSaveCkb = async () => {
    setSaveStatus({ type: 'loading', msg: 'Validating and saving data...' });
    try {
      const parsed = JSON.parse(rawCkbText);
      if (!Array.isArray(parsed.experiences) || !Array.isArray(parsed.projects)) {
        throw new Error("Invalid structure: CKB JSON must have 'experiences' and 'projects' arrays.");
      }

      const res = await fetch('/api/ckb/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ckbData: parsed })
      });

      if (res.ok) {
        setCkbData(parsed);
        setSaveStatus({ type: 'success', msg: 'CKB synced successfully!' });
        setTimeout(() => {
          setSaveStatus({ type: '', msg: '' });
          setEditingCkb(false);
        }, 1500);
      } else {
        const errData = await res.json();
        throw new Error(errData.error || "Failed to save CKB data on backend.");
      }
    } catch (err) {
      setSaveStatus({ type: 'error', msg: `Failed: ${err.message}` });
    }
  };

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    if (!jdText.trim()) return;

    setLoading(true);
    setCompileError('');
    setOutputs({ resume: '', cover_letter: '', interview_notes: '' });
    setCitations([]);

    try {
      const [resResume, resCover, resInterview] = await Promise.all([
        fetch('/api/evidence/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'resume', targetText: jdText, apiKey })
        }).then(r => r.json()),
        fetch('/api/evidence/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'cover_letter', targetText: jdText, apiKey })
        }).then(r => r.json()),
        fetch('/api/evidence/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'interview_notes', targetText: jdText, apiKey })
        }).then(r => r.json())
      ]);

      setOutputs({
        resume: resResume.artifact || '',
        cover_letter: resCover.artifact || '',
        interview_notes: resInterview.artifact || ''
      });

      const mergedCitations = Array.from(new Set([
        ...(resResume.citations || []),
        ...(resCover.citations || []),
        ...(resInterview.citations || [])
      ]));
      setCitations(mergedCitations);
    } catch (err) {
      setCompileError(`${t('ui.copilot_page.compile_error')} (${err.message})`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyTab = async (text, tabName) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTab(tabName);
      setTimeout(() => setCopiedTab(''), 2000);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  const handleDownloadAll = () => {
    const triggerDownload = (filename, text) => {
      const blob = new Blob([text], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    };

    if (outputs.resume) triggerDownload('tailored-resume.md', outputs.resume);
    if (outputs.cover_letter) triggerDownload('tailored-cover-letter.md', outputs.cover_letter);
    if (outputs.interview_notes) triggerDownload('interview-prep-notes.md', outputs.interview_notes);
  };

  const showCitationPopover = (refId) => {
    if (!ckbData) return;
    const cleanId = refId.toLowerCase().trim();

    const proj = ckbData.projects.find(p => p.id.toLowerCase() === cleanId);
    if (proj) {
      setSelectedCitationDetail({ type: 'project', data: proj });
      return;
    }

    const exp = ckbData.experiences.find(e => e.id.toLowerCase() === cleanId);
    if (exp) {
      setSelectedCitationDetail({ type: 'experience', data: exp });
      return;
    }

    if (ckbData.writing) {
      for (const catList of Object.values(ckbData.writing)) {
        const w = catList.find(item => item.id.toLowerCase() === cleanId || `write-${item.id.toLowerCase()}` === cleanId);
        if (w) {
          setSelectedCitationDetail({ type: 'writing', data: w });
          return;
        }
      }
    }

    if (ckbData.skills) {
      for (const [skillName, skillVal] of Object.entries(ckbData.skills)) {
        const skillId = `skill-${skillName.toLowerCase().replace(/\s+/g, '-')}`;
        if (skillId.toLowerCase() === cleanId) {
          setSelectedCitationDetail({ type: 'skill', data: { name: skillName, ...skillVal } });
          return;
        }
      }
    }

    setSelectedCitationDetail({ type: 'unknown', id: refId });
  };

  const renderTailoredMarkdown = (text) => {
    if (!text) return null;
    const lines = text.split('\n');

    return lines.map((line, lineIdx) => {
      if (line.startsWith('# ')) {
        return <h1 key={lineIdx} className="text-xl font-bold text-white mt-4 mb-2 border-b border-slate-800 pb-2">{renderInlineFormat(line.substring(2))}</h1>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={lineIdx} className="text-lg font-bold text-slate-100 mt-4 mb-2">{renderInlineFormat(line.substring(3))}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={lineIdx} className="text-sm font-semibold text-slate-200 mt-3 mb-1">{renderInlineFormat(line.substring(4))}</h3>;
      }
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        return (
          <li key={lineIdx} className="text-sm text-slate-300 ml-4 list-disc pl-1 py-0.5 leading-relaxed">
            {renderInlineFormat(line.replace(/^[\s*-]+/, ''))}
          </li>
        );
      }
      if (!line.trim()) {
        return <div key={lineIdx} className="h-2" />;
      }
      return <p key={lineIdx} className="text-sm text-slate-300 leading-relaxed mb-2">{renderInlineFormat(line)}</p>;
    });
  };

  const renderInlineFormat = (text) => {
    const refRegex = /(\[Ref:\s*([a-zA-Z0-9-_]+)\])/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = refRegex.exec(text)) !== null) {
      const refId = match[2];
      const matchIndex = match.index;

      if (matchIndex > lastIndex) {
        parts.push(text.substring(lastIndex, matchIndex));
      }

      parts.push(
        <button
          key={matchIndex}
          type="button"
          onClick={() => showCitationPopover(refId)}
          className="bg-indigo-950/60 hover:bg-indigo-900 border border-indigo-700/60 text-indigo-300 px-2 py-0.5 rounded text-xs cursor-pointer font-mono mx-1 inline-flex items-center gap-1 transition-colors select-none"
          title="Click to trace back to source CKB evidence"
        >
          <Sparkles className="w-3 h-3 text-indigo-400" aria-hidden="true" />
          <span>{refId}</span>
        </button>
      );

      lastIndex = refRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts.map((part) => {
      if (typeof part !== 'string') return part;

      const boldParts = part.split('**');
      if (boldParts.length === 1) return part;

      return boldParts.map((subText, subIdx) => {
        if (subIdx % 2 === 1) {
          return <strong key={subIdx} className="text-slate-100 font-bold">{subText}</strong>;
        }
        return subText;
      });
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans flex flex-col antialiased">
      {/* SUB-HEADER */}
      <div className="border-b border-slate-800 bg-slate-950/80 px-6 py-4 flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl text-white flex items-center justify-center shrink-0">
            <Brain className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-white font-bold text-base tracking-wide">{t('ui.copilot_page.title')}</h1>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">{t('ui.copilot_page.subtitle')}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setEditingCkb(!editingCkb)}
            className="btn-secondary text-xs"
          >
            <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t('ui.copilot_page.import_btn')}</span>
          </button>

          <a
            href="/career"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-indigo-400 font-semibold transition-colors"
          >
            <span>{t('ui.copilot_page.launch_explorer')}</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* WORKSPACE LAYOUT */}
      <div className="flex-1 max-w-6xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: INPUTS (lg:col-span-5) */}
        <section className="lg:col-span-5 space-y-6">
          {/* CKB STATE STATS CARD */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-xs font-semibold uppercase text-slate-400 tracking-wider">
              {t('ui.copilot_page.stats_heading')}
            </h2>
            {ckbData ? (
              <div className="grid grid-cols-3 gap-4 tabular-nums">
                <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 text-center">
                  <span className="text-xs text-slate-400 uppercase font-mono block">{t('ui.copilot_page.experiences')}</span>
                  <span className="text-lg font-bold text-white mt-1 block">{ckbData.experiences?.length || 0}</span>
                </div>
                <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 text-center">
                  <span className="text-xs text-slate-400 uppercase font-mono block">{t('ui.copilot_page.projects')}</span>
                  <span className="text-lg font-bold text-white mt-1 block">{ckbData.projects?.length || 0}</span>
                </div>
                <div className="bg-slate-950/70 p-4 rounded-xl border border-slate-800 text-center">
                  <span className="text-xs text-slate-400 uppercase font-mono block">{t('ui.copilot_page.writings')}</span>
                  <span className="text-lg font-bold text-white mt-1 block">
                    {ckbData.writing ? Object.values(ckbData.writing).reduce((sum, list) => sum + (list?.length || 0), 0) : 0}
                  </span>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-4" role="status" aria-busy="true">
                <SkeletonLine className="h-16 w-full rounded-xl" />
                <SkeletonLine className="h-16 w-full rounded-xl" />
                <SkeletonLine className="h-16 w-full rounded-xl" />
              </div>
            )}
          </div>

          {/* TARGET JOB DESCRIPTION CARD */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <label htmlFor="copilot-jd" className="text-xs font-semibold uppercase text-slate-300 tracking-wider">
                {t('ui.copilot_page.jd_label')}
              </label>
              <span className="text-xs font-mono text-slate-400">{t('ui.copilot_page.input_constraints')}</span>
            </div>

            <textarea
              id="copilot-jd"
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              rows={10}
              placeholder={t('ui.copilot_page.jd_placeholder')}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-indigo-500 transition-colors font-mono leading-relaxed resize-y"
            />

            {/* KEY CONFIG PANEL */}
            <div className="pt-2 border-t border-slate-800">
              <div className="relative flex items-center">
                <Key className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" aria-hidden="true" />
                <input
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder={t('ui.copilot_page.api_placeholder')}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-10 py-2.5 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-indigo-500 font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  aria-label="Toggle API key visibility"
                  className="text-slate-400 hover:text-slate-200 absolute right-3"
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {compileError && (
              <div role="alert" className="bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-slate-200 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
                <span>{compileError}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading || !jdText.trim()}
              className="cta w-full text-sm uppercase tracking-wider"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                  <span>{t('ui.copilot_page.compile_loading')}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t('ui.copilot_page.compile_cta')}</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* RIGHT COLUMN: OUTPUTS (lg:col-span-7) */}
        <section className="lg:col-span-7">
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden flex flex-col min-h-[600px]">
            {/* TABS HEADER */}
            <div className="bg-slate-950/80 px-6 py-4 border-b border-slate-800 flex flex-wrap justify-between items-center gap-4">
              <div className="flex flex-wrap gap-2" role="tablist">
                {[
                  { id: 'resume', label: t('ui.copilot_page.tab_resume') },
                  { id: 'cover_letter', label: t('ui.copilot_page.tab_cover') },
                  { id: 'interview_notes', label: t('ui.copilot_page.tab_interview') }
                ].map(tabItem => (
                  <button
                    key={tabItem.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tabItem.id}
                    onClick={() => setActiveTab(tabItem.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeTab === tabItem.id
                        ? 'bg-indigo-600/25 border border-indigo-500/60 text-indigo-300'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tabItem.label}
                  </button>
                ))}
              </div>

              {outputs[activeTab] && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyTab(outputs[activeTab], activeTab)}
                    className="btn-secondary text-xs px-3 py-1.5 min-h-[32px]"
                  >
                    {copiedTab === activeTab ? <Check className="w-3.5 h-3.5 text-indigo-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedTab === activeTab ? t('ui.common.copied') : t('ui.copilot_page.copy_md')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadAll}
                    className="btn-secondary text-xs px-3 py-1.5 min-h-[32px]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t('ui.copilot_page.download_all')}</span>
                  </button>
                </div>
              )}
            </div>

            {/* TAB CONTAINER AREA */}
            <div className="flex-1 p-6 overflow-y-auto max-h-[650px] bg-slate-900/30">
              {loading ? (
                <div className="space-y-4 p-4" role="status" aria-busy="true">
                  <SkeletonLine className="h-6 w-1/3" />
                  <SkeletonLine className="h-4 w-full" />
                  <SkeletonLine className="h-4 w-5/6" />
                  <SkeletonLine className="h-4 w-4/5" />
                  <div className="pt-4 space-y-3">
                    <SkeletonLine className="h-5 w-1/4" />
                    <SkeletonLine className="h-4 w-full" />
                    <SkeletonLine className="h-4 w-3/4" />
                  </div>
                </div>
              ) : outputs[activeTab] ? (
                <div className="space-y-2 font-sans select-text">
                  {citations.length > 0 && activeTab === 'resume' && (
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-indigo-400 font-mono flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span>Cites {citations.length} verified records in database</span>
                      <span className="text-slate-400">{t('ui.copilot_page.citation_hint')}</span>
                    </div>
                  )}
                  {renderTailoredMarkdown(outputs[activeTab])}
                </div>
              ) : (
                <EmptyState
                  icon={FileText}
                  title={t('ui.empty.copilot_pending_title')}
                  description={t('ui.empty.copilot_pending_desc')}
                />
              )}
            </div>
          </div>
        </section>
      </div>

      {/* SLIDE-OVER / MODAL FOR CKB JSON IMPORT */}
      {editingCkb && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setEditingCkb(false)}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-end animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl h-full bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col p-6 space-y-4"
          >
            <div className="flex justify-between items-center border-b border-slate-800 pb-4">
              <div>
                <h2 className="text-base font-bold text-white">{t('ui.copilot_page.modal_import_title')}</h2>
                <p className="text-xs text-slate-400 mt-1">{t('ui.copilot_page.modal_import_sub')}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingCkb(false)}
                className="btn-secondary text-xs px-3 py-1.5 min-h-[32px]"
              >
                {t('ui.common.close')}
              </button>
            </div>

            {saveStatus.msg && (
              <div
                role="status"
                className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
                  saveStatus.type === 'success'
                    ? 'bg-indigo-950/40 border-indigo-800 text-indigo-300'
                    : 'bg-slate-950 border-slate-700 text-slate-200'
                }`}
              >
                <AlertCircle className="w-4 h-4 text-indigo-400 shrink-0" aria-hidden="true" />
                <span>{saveStatus.msg}</span>
              </div>
            )}

            <div className="flex-1 flex flex-col">
              <textarea
                value={rawCkbText}
                onChange={(e) => setRawCkbText(e.target.value)}
                className="flex-1 w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 placeholder-slate-400 focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
                placeholder="Paste career_knowledge_base.json schema object here..."
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setRawCkbText(JSON.stringify(ckbData, null, 2))}
                className="btn-secondary text-xs"
              >
                {t('ui.copilot_page.reset_changes')}
              </button>
              <button
                type="button"
                onClick={handleSaveCkb}
                className="cta text-xs"
              >
                {t('ui.copilot_page.validate_save')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PROVENANCE EVIDENCE OVERLAY MODAL */}
      {selectedCitationDetail && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedCitationDetail(null)}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl shadow-2xl p-6 relative space-y-4"
          >
            <button
              type="button"
              onClick={() => setSelectedCitationDetail(null)}
              aria-label={t('ui.common.close')}
              className="absolute right-4 top-4 text-slate-400 hover:text-white p-1.5 hover:bg-slate-800 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-indigo-400">
              <Brain className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="text-xs font-mono uppercase font-bold tracking-wider">
                {t('ui.copilot_page.provenance_title')}
              </span>
            </div>

            {selectedCitationDetail.type === 'project' && (
              <div className="space-y-4">
                <h3 className="text-white font-bold text-base border-b border-slate-800 pb-2">
                  {selectedCitationDetail.data.title}
                </h3>
                <div className="grid grid-cols-2 gap-3 text-xs font-mono text-slate-400">
                  <div>ORG: <span className="text-slate-200">{selectedCitationDetail.data.organization}</span></div>
                  <div>ROLE: <span className="text-slate-200">{selectedCitationDetail.data.role_association || 'Architect'}</span></div>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-semibold uppercase">{t('ckb.common.problem')}</span>
                  <p className="text-sm text-slate-200 leading-relaxed mt-1">{selectedCitationDetail.data.problem}</p>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-semibold uppercase">{t('ckb.common.solution')}</span>
                  <p className="text-sm text-slate-200 leading-relaxed mt-1">{selectedCitationDetail.data.solution}</p>
                </div>
                {selectedCitationDetail.data.impact && (
                  <div>
                    <span className="text-xs text-slate-400 block font-semibold uppercase">{t('ckb.common.impact')}</span>
                    <ul className="list-disc ml-5 mt-1 text-sm text-slate-200 space-y-1">
                      {selectedCitationDetail.data.impact.map((imp, idx) => (
                        <li key={idx}>{imp}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {selectedCitationDetail.type === 'experience' && (
              <div className="space-y-4">
                <h3 className="text-white font-bold text-base border-b border-slate-800 pb-2">
                  {selectedCitationDetail.data.role}
                </h3>
                <div className="text-sm text-slate-300 font-semibold">{selectedCitationDetail.data.organization}</div>
                <div className="text-xs font-mono text-slate-400 tabular-nums">
                  DATES: {selectedCitationDetail.data.start_date} - {selectedCitationDetail.data.end_date}
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-semibold uppercase">{t('ckb.common.responsibilities')}</span>
                  <ul className="list-disc ml-5 mt-1 text-sm text-slate-200 space-y-1">
                    {selectedCitationDetail.data.responsibilities.slice(0, 4).map((resp, idx) => (
                      <li key={idx}>{resp}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {selectedCitationDetail.type === 'writing' && (
              <div className="space-y-4">
                <h3 className="text-white font-bold text-base border-b border-slate-800 pb-2">
                  {selectedCitationDetail.data.title}
                </h3>
                <div className="text-xs text-indigo-400 font-mono font-semibold">
                  Writing Node ({selectedCitationDetail.data.category || 'Article'})
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-semibold uppercase">{t('ckb.common.summary')}</span>
                  <p className="text-sm text-slate-200 leading-relaxed mt-1">{selectedCitationDetail.data.summary}</p>
                </div>
              </div>
            )}

            {selectedCitationDetail.type === 'skill' && (
              <div className="space-y-4">
                <h3 className="text-white font-bold text-base border-b border-slate-800 pb-2">
                  Skill: {selectedCitationDetail.data.name}
                </h3>
                <div className="text-sm text-slate-200 tabular-nums">
                  Total Experience: <strong>{selectedCitationDetail.data.totalYears} years</strong>
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-semibold uppercase">Focus Areas</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {Object.keys(selectedCitationDetail.data.categories || {}).map(cat => (
                      <span key={cat} className="bg-slate-800 border border-slate-700 text-slate-200 px-2.5 py-1 rounded text-xs font-mono font-semibold uppercase">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedCitationDetail.type === 'unknown' && (
              <div className="space-y-2 py-4 text-center">
                <AlertCircle className="w-8 h-8 text-indigo-400 mx-auto" aria-hidden="true" />
                <h4 className="text-white font-bold text-sm">{t('ui.copilot_page.ref_unresolved')}</h4>
                <p className="text-slate-400 text-sm">
                  Citation ID <span className="font-mono text-indigo-400 font-bold">&ldquo;{selectedCitationDetail.id}&rdquo;</span> does not exist in the Career Knowledge Base.
                </p>
              </div>
            )}

            <div className="pt-4 border-t border-slate-800 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedCitationDetail(null)}
                className="cta text-xs"
              >
                {t('ui.copilot_page.close_trace')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
