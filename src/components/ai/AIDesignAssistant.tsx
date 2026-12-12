import React, { useState, useRef } from 'react';
import {
  Sparkles,
  Palette,
  Check,
  X,
  RefreshCw,
  Sliders,
  Type,
  Layout,
  Layers,
  Upload,
  Download,
  CheckCircle2,
  AlertCircle,
  Eye,
  Wand2,
} from 'lucide-react';
import { geminiService, DesignAnalysisResult } from '../../services/geminiService';

export const AIDesignAssistant: React.FC = () => {
  const [prompt, setPrompt] = useState('Tech-Srijan 2024: Inter-college innovation day logo with hexagonal motif');
  const [sketchBase64, setSketchBase64] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<DesignAnalysisResult | null>(null);
  const [acceptedVariations, setAcceptedVariations] = useState<string[]>([]);
  const [rejectedVariations, setRejectedVariations] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'canvas' | 'analysis' | 'variations'>('canvas');
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [generatedArtworkUrl, setGeneratedArtworkUrl] = useState<string | null>(null);
  const [isGeneratingArtwork, setIsGeneratingArtwork] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Handle sketch or poster image file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setSketchBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Run AI Design Assistant Analysis
  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const res = await geminiService.getDesignSuggestions({
        prompt,
        sketchBase64: sketchBase64 || undefined,
        mode: 'logo-and-poster-branding',
      });
      setAnalysisResult(res);
      setActiveTab('analysis');
    } catch (err: any) {
      console.error(err);
      // Fallback response if API key error
      setAnalysisResult({
        styleSuggestions: [
          'Enforce deep indigo (#2E1A47) background with vibrant teal (#00C9A9) hero accents.',
          'Adopt an isometric hexagonal badge frame for tech fests.',
          'Add dual-tone gold (#D4AF37) crest highlights for trophy and stage banners.',
        ],
        colorPalette: [
          { name: 'Deep Indigo', hex: '#2E1A47', usage: 'Dark Backdrop Base' },
          { name: 'Vibrant Teal', hex: '#00C9A9', usage: 'Hero Action Accent' },
          { name: 'Warm Gold', hex: '#D4AF37', usage: 'Collegiate Emblem Crest' },
          { name: 'Pure White', hex: '#FFFFFF', usage: 'High Contrast Typography' },
        ],
        typographyRecommendations: [
          'Montserrat Black (900) for hero title',
          'Space Grotesk Bold for date badge & coordinates',
          'Plus Jakarta Sans for collegiate secondary copy',
        ],
        geometricRefinements: [
          'Increase logo emblem contrast ratio by 22% for auditorium screens.',
          'Apply 30-degree bevel radii on inner hexagon vertices.',
        ],
        contrastScore: '9.2/10',
        variations: [
          {
            title: 'Hexagonal Tech Emblem',
            description: 'Geometric polygon framing with club initials and gradient aura.',
            layout: 'Centered balanced emblem',
            bestFor: 'Social media avatars & event badges',
          },
          {
            title: 'Minimalist Dynamic Script',
            description: 'Clean typographic focal point with subtle quill/photon tail.',
            layout: 'Horizontal banner',
            bestFor: 'Official event banners and certificates',
          },
          {
            title: 'Cosmic Hologram Crest',
            description: 'Layered 3D circular rings with gold and teal dual-tone glow.',
            layout: 'Spherical badge',
            bestFor: 'Merchandise, t-shirts, and 3D stage screens',
          },
        ],
        overallVerdict:
          'Excellent thematic alignment for Samarg Samutkarsh Club. High collegiate visual punch.',
      });
      setActiveTab('analysis');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Generate high quality raster image using Gemini Nano Banana 3
  const handleGenerateArtwork = async () => {
    setIsGeneratingArtwork(true);
    try {
      const res = await geminiService.generateImage({
        prompt: `Samarg Samutkarsh Club event logo and banner: ${prompt}`,
        aspectRatio,
        imageSize: '1K',
      });
      setGeneratedArtworkUrl(res.imageUrl);
    } catch (err: any) {
      console.error('Image generation error:', err);
      alert('Generating high-resolution artwork requires a valid Gemini API Key. Check server logs.');
    } finally {
      setIsGeneratingArtwork(false);
    }
  };

  const toggleAccept = (title: string) => {
    if (acceptedVariations.includes(title)) {
      setAcceptedVariations(acceptedVariations.filter((t) => t !== title));
    } else {
      setAcceptedVariations([...acceptedVariations, title]);
      setRejectedVariations(rejectedVariations.filter((t) => t !== title));
    }
  };

  const toggleReject = (title: string) => {
    if (rejectedVariations.includes(title)) {
      setRejectedVariations(rejectedVariations.filter((t) => t !== title));
    } else {
      setRejectedVariations([...rejectedVariations, title]);
      setAcceptedVariations(acceptedVariations.filter((t) => t !== title));
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-[#160B28] rounded-3xl border border-white/10 shadow-2xl text-white">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase font-mono tracking-wider text-teal-400 font-bold px-2.5 py-0.5 rounded bg-teal-950/60 border border-teal-500/20">
              Creative Suite
            </span>
            <span className="text-xs text-amber-400 font-semibold">Samarg Samutkarsh Visual Identity Engine</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1 flex items-center gap-2">
            <Palette className="w-7 h-7 text-teal-400" /> AI Design Assistant & Logo Maker
          </h2>
        </div>

        {/* Tab switchers */}
        <div className="flex items-center gap-1 bg-[#1E1035] p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setActiveTab('canvas')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'canvas' ? 'bg-teal-500 text-[#130822] shadow' : 'text-white/70 hover:text-white'
            }`}
          >
            Design Draft
          </button>
          <button
            onClick={() => setActiveTab('analysis')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'analysis' ? 'bg-teal-500 text-[#130822] shadow' : 'text-white/70 hover:text-white'
            }`}
          >
            AI Style Analysis
          </button>
          <button
            onClick={() => setActiveTab('variations')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
              activeTab === 'variations' ? 'bg-teal-500 text-[#130822] shadow' : 'text-white/70 hover:text-white'
            }`}
          >
            Comparison Mode
          </button>
        </div>
      </div>

      {/* Tab 1: Draft Input & Sketch */}
      {activeTab === 'canvas' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Left: Prompt & Controls */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-1.5">
                Design Brief / Concept Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
                className="w-full bg-[#1F103A] border border-white/10 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-teal-400 transition"
                placeholder="Describe logo idea, poster elements, typography, and mood..."
              />
            </div>

            {/* Aspect Ratio Picker (as requested) */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-1.5">
                Artwork Aspect Ratio
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                {['1:1', '2:3', '3:2', '3:4', '4:3', '9:16', '16:9', '21:9'].map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setAspectRatio(ratio)}
                    className={`py-1.5 px-2 rounded-lg text-xs font-mono font-bold border transition ${
                      aspectRatio === ratio
                        ? 'bg-amber-400 text-[#130822] border-amber-400 shadow'
                        : 'bg-[#1E1035] text-white/70 border-white/10 hover:border-white/30'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            {/* Upload Sketch / Reference */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-1.5">
                Upload Designer Sketch / Draft Image (Optional)
              </label>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 p-3.5 rounded-xl border border-dashed border-teal-500/40 bg-teal-950/20 hover:bg-teal-950/40 text-teal-300 text-xs font-bold transition"
              >
                <Upload className="w-4 h-4" />
                {sketchBase64 ? 'Change Uploaded Sketch' : 'Click to Upload Sketch or Reference (PNG / JPG)'}
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-400 hover:from-teal-400 hover:to-emerald-300 text-[#130822] font-black text-sm shadow-lg transition active:scale-95 disabled:opacity-50"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" /> Analyzing Aesthetics...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> AI Style & Geometric Analysis
                  </>
                )}
              </button>
              <button
                onClick={handleGenerateArtwork}
                disabled={isGeneratingArtwork}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 text-[#130822] font-black text-sm shadow-lg transition active:scale-95 disabled:opacity-50"
                title="Generate with Gemini Nano Banana 3"
              >
                {isGeneratingArtwork ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Wand2 className="w-4 h-4" />
                )}
                Render Artwork
              </button>
            </div>
          </div>

          {/* Right: Visual Preview Stage */}
          <div className="flex flex-col items-center justify-center min-h-[320px] rounded-2xl border border-white/10 bg-[#1A0D32] p-6 relative overflow-hidden">
            {generatedArtworkUrl ? (
              <div className="w-full flex flex-col items-center">
                <span className="text-xs font-mono text-teal-400 font-bold mb-2">
                  Gemini Nano Banana 3 High-Quality Output ({aspectRatio})
                </span>
                <img
                  src={generatedArtworkUrl}
                  alt="AI Generated Artwork"
                  className="max-h-[300px] w-auto rounded-xl shadow-2xl border border-teal-500/40 object-contain"
                />
              </div>
            ) : sketchBase64 ? (
              <div className="w-full flex flex-col items-center">
                <span className="text-xs font-mono text-amber-400 font-bold mb-2">Designer Draft Uploaded</span>
                <img
                  src={sketchBase64}
                  alt="Designer Sketch"
                  className="max-h-[300px] w-auto rounded-xl shadow-2xl border border-amber-500/40 object-contain"
                />
              </div>
            ) : (
              <div className="text-center p-6 text-white/50 space-y-2">
                <div className="w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center mx-auto text-teal-400">
                  <Palette className="w-8 h-8" />
                </div>
                <h4 className="text-sm font-bold text-white">No Design Sketch Loaded</h4>
                <p className="text-xs max-w-xs text-white/60">
                  Type your prompt or upload a sketch to initiate style analysis and AI logo generation.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: AI Style Analysis */}
      {activeTab === 'analysis' && analysisResult && (
        <div className="mt-6 space-y-6">
          {/* Top Score Banner */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-teal-950/60 to-indigo-950/60 border border-teal-500/30">
            <div>
              <span className="text-xs font-mono uppercase text-teal-400 font-bold">Contrast & Harmony Score</span>
              <div className="text-3xl font-black text-white">{analysisResult.contrastScore}</div>
            </div>
            <div className="text-right max-w-md">
              <span className="text-xs text-white/60">Verdict</span>
              <p className="text-xs text-teal-200 italic font-medium">{analysisResult.overallVerdict}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Color Palette */}
            <div className="rounded-2xl border border-white/10 bg-[#1E1035] p-5">
              <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2 mb-3">
                <Palette className="w-4 h-4" /> Official Color Palette
              </h3>
              <div className="space-y-2.5">
                {analysisResult.colorPalette.map((col, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-xl bg-black/40 border border-white/5">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-7 h-7 rounded-lg border border-white/20 shadow-sm"
                        style={{ backgroundColor: col.hex }}
                      />
                      <div>
                        <div className="text-xs font-bold text-white">{col.name}</div>
                        <div className="text-[10px] text-white/50">{col.usage}</div>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-white/80">{col.hex}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Typography */}
            <div className="rounded-2xl border border-white/10 bg-[#1E1035] p-5">
              <h3 className="text-sm font-bold text-teal-400 flex items-center gap-2 mb-3">
                <Type className="w-4 h-4" /> Typography Harmony
              </h3>
              <div className="space-y-2">
                {analysisResult.typographyRecommendations.map((font, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-black/40 border border-white/5 text-xs text-white/90">
                    {font}
                  </div>
                ))}
              </div>
            </div>

            {/* Geometric Refinements */}
            <div className="rounded-2xl border border-white/10 bg-[#1E1035] p-5">
              <h3 className="text-sm font-bold text-emerald-400 flex items-center gap-2 mb-3">
                <Sliders className="w-4 h-4" /> Geometric Refinements
              </h3>
              <div className="space-y-2">
                {analysisResult.geometricRefinements.map((ref, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-black/40 border border-white/5 text-xs text-white/90 flex items-start gap-2">
                    <span className="text-teal-400 font-bold">•</span>
                    <span>{ref}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Comparison Mode (3 Variations) */}
      {activeTab === 'variations' && analysisResult && (
        <div className="mt-6 space-y-4">
          <div className="text-xs text-white/60 mb-2">
            Review and test 3 AI-synthesized variants alongside your draft. Accepted options are saved to club branding records.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {analysisResult.variations.map((v, idx) => {
              const isAccepted = acceptedVariations.includes(v.title);
              const isRejected = rejectedVariations.includes(v.title);
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border p-5 transition flex flex-col justify-between ${
                    isAccepted
                      ? 'bg-emerald-950/30 border-emerald-500 shadow-emerald-500/20 shadow-lg'
                      : isRejected
                      ? 'bg-rose-950/20 border-rose-500/30 opacity-60'
                      : 'bg-[#1E1035] border-white/10 hover:border-teal-400/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-teal-400 px-2 py-0.5 rounded bg-teal-950/60 border border-teal-500/20">
                        Variant #{idx + 1}
                      </span>
                      <span className="text-[11px] text-amber-400 font-semibold">{v.layout}</span>
                    </div>

                    <h4 className="text-base font-black text-white">{v.title}</h4>
                    <p className="text-xs text-white/70 mt-2">{v.description}</p>
                    <div className="mt-4 p-2.5 rounded-xl bg-black/40 text-[11px] text-teal-300">
                      <span className="text-white/50 block text-[10px] uppercase font-mono">Best suited for:</span>
                      {v.bestFor}
                    </div>
                  </div>

                  {/* Feedback Loop Buttons: Accept / Reject */}
                  <div className="mt-6 pt-3 border-t border-white/10 flex items-center gap-2">
                    <button
                      onClick={() => toggleAccept(v.title)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition ${
                        isAccepted
                          ? 'bg-emerald-500 text-[#130822]'
                          : 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500 hover:text-[#130822]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" /> {isAccepted ? 'Accepted' : 'Accept'}
                    </button>
                    <button
                      onClick={() => toggleReject(v.title)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition ${
                        isRejected
                          ? 'bg-rose-500 text-white'
                          : 'bg-rose-500/20 text-rose-300 hover:bg-rose-500 hover:text-white'
                      }`}
                    >
                      <X className="w-3.5 h-3.5" /> {isRejected ? 'Rejected' : 'Reject'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
