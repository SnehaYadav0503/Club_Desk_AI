import React, { useState, useRef } from 'react';
import {
  X,
  Image as ImageIcon,
  Video,
  Sparkles,
  Download,
  RefreshCw,
  Upload,
  Play,
  Film,
  Camera,
} from 'lucide-react';
import { geminiService } from '../../services/geminiService';

interface MediaStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MediaStudioModal: React.FC<MediaStudioModalProps> = ({ isOpen, onClose }) => {
  const [tab, setTab] = useState<'image' | 'video'>('image');

  // Image Generation State
  const [imagePrompt, setImagePrompt] = useState(
    'A majestic holographic trophy award on a brushed gold podium with deep indigo and vibrant teal lasers'
  );
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [imageSize, setImageSize] = useState<'1K' | '2K' | '4K'>('1K');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  // Video Generation State
  const [videoPrompt, setVideoPrompt] = useState(
    'Dynamic cinematic fly-through of the IIST Indore auditorium stage with floating 8D holographic screens'
  );
  const [videoAspectRatio, setVideoAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [startingImageBase64, setStartingImageBase64] = useState<string | null>(null);
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleGenerateImage = async () => {
    setIsGeneratingImage(true);
    try {
      const res = await geminiService.generateImage({
        prompt: imagePrompt,
        aspectRatio,
        imageSize,
      });
      setGeneratedImage(res.imageUrl);
    } catch (err: any) {
      console.error(err);
      alert(`Image generation notice: ${err.message || 'Gemini API key is required'}`);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  const handleGenerateVideo = async () => {
    setIsGeneratingVideo(true);
    try {
      const res = await geminiService.generateVideo({
        prompt: videoPrompt,
        startingImageBase64: startingImageBase64 || undefined,
        aspectRatio: videoAspectRatio,
        duration: '5s',
      });
      setGeneratedVideoUrl(res.videoUrl);
    } catch (err: any) {
      console.error(err);
      alert(`Video generation notice: ${err.message || 'Gemini Omni Flash API key required'}`);
    } finally {
      setIsGeneratingVideo(false);
    }
  };

  const handleUploadImageForVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setStartingImageBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl h-[700px] max-h-[92vh] bg-[#160B28] border border-white/15 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-white">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#1E0F36]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-yellow-300 text-[#130822] flex items-center justify-center shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">Samarg Media Synthesis Studio</h3>
              <p className="text-xs text-white/50">High-Fidelity Visual & Video Asset Engine</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Tabs */}
            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setTab('image')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  tab === 'image'
                    ? 'bg-amber-400 text-[#130822] shadow'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" /> Image Gen (Nano Banana 3)
              </button>
              <button
                onClick={() => setTab('video')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  tab === 'video'
                    ? 'bg-teal-500 text-[#130822] shadow'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Video className="w-3.5 h-3.5" /> Video Gen (Omni Flash)
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/10 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === 'image' ? (
            /* IMAGE GENERATION WITH ASPECT RATIOS */
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-1.5">
                    Creative Image Prompt
                  </label>
                  <textarea
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    rows={4}
                    className="w-full bg-[#1F103A] border border-white/10 rounded-2xl p-3.5 text-xs text-white focus:outline-none focus:border-amber-400 leading-relaxed"
                  />
                </div>

                {/* Aspect Ratio Affordance (1:1, 2:3, 3:2, 3:4, 4:3, 9:16, 16:9, 21:9) */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-white/60">
                      Aspect Ratio
                    </label>
                    <span className="text-xs font-bold text-amber-400 font-mono">{aspectRatio}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {['1:1', '2:3', '3:2', '3:4', '4:3', '9:16', '16:9', '21:9'].map((ratio) => (
                      <button
                        key={ratio}
                        onClick={() => setAspectRatio(ratio)}
                        className={`py-2 px-1 rounded-xl text-xs font-mono font-bold border transition ${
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

                {/* Image Resolution */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-1.5">
                    Resolution Quality
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['1K', '2K', '4K'] as const).map((size) => (
                      <button
                        key={size}
                        onClick={() => setImageSize(size)}
                        className={`py-2 rounded-xl text-xs font-mono font-bold border transition ${
                          imageSize === size
                            ? 'bg-teal-500 text-[#130822] border-teal-500 shadow'
                            : 'bg-[#1E1035] text-white/70 border-white/10'
                        }`}
                      >
                        {size} Standard
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleGenerateImage}
                  disabled={isGeneratingImage}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-300 hover:from-amber-300 hover:to-yellow-200 text-[#130822] font-black text-sm shadow-xl transition active:scale-95 disabled:opacity-50"
                >
                  {isGeneratingImage ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Synthesizing with gemini-nano-banana-3...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" /> Generate Image ({aspectRatio})
                    </>
                  )}
                </button>
              </div>

              {/* Image Preview Canvas */}
              <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#1C0E34] p-4 relative overflow-hidden">
                {generatedImage ? (
                  <div className="w-full h-full flex flex-col items-center justify-center">
                    <img
                      src={generatedImage}
                      alt="Generated"
                      className="max-h-[380px] w-auto rounded-xl shadow-2xl border border-amber-500/30 object-contain"
                    />
                    <a
                      href={generatedImage}
                      download={`samarg-${Date.now()}.png`}
                      className="mt-3 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition"
                    >
                      <Download className="w-3.5 h-3.5" /> Download Artwork
                    </a>
                  </div>
                ) : (
                  <div className="text-center p-6 text-white/40 space-y-2">
                    <ImageIcon className="w-12 h-12 mx-auto text-white/20" />
                    <p className="text-xs">Specify prompt and aspect ratio to generate official assets.</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* VIDEO GENERATION (gemini-omni-1.2-flash) */
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-1.5">
                    Motion Video Prompt
                  </label>
                  <textarea
                    value={videoPrompt}
                    onChange={(e) => setVideoPrompt(e.target.value)}
                    rows={4}
                    className="w-full bg-[#1F103A] border border-white/10 rounded-2xl p-3.5 text-xs text-white focus:outline-none focus:border-teal-400 leading-relaxed"
                  />
                </div>

                {/* Aspect ratio for video: 16:9 or 9:16 as specified in skill */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-1.5">
                    Video Aspect Ratio (Landscape vs Portrait Reel)
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setVideoAspectRatio('16:9')}
                      className={`py-2.5 rounded-xl text-xs font-mono font-bold border transition ${
                        videoAspectRatio === '16:9'
                          ? 'bg-teal-500 text-[#130822] border-teal-500 shadow'
                          : 'bg-[#1E1035] text-white/70 border-white/10'
                      }`}
                    >
                      16:9 (Landscape Stage)
                    </button>
                    <button
                      onClick={() => setVideoAspectRatio('9:16')}
                      className={`py-2.5 rounded-xl text-xs font-mono font-bold border transition ${
                        videoAspectRatio === '9:16'
                          ? 'bg-teal-500 text-[#130822] border-teal-500 shadow'
                          : 'bg-[#1E1035] text-white/70 border-white/10'
                      }`}
                    >
                      9:16 (Instagram Reel)
                    </button>
                  </div>
                </div>

                {/* Animate from Image (Optional) */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-white/60 mb-1.5">
                    Animate Image Frame (Optional)
                  </label>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleUploadImageForVideo}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 p-3 rounded-xl border border-dashed border-teal-500/30 bg-teal-950/20 text-teal-300 text-xs font-bold"
                  >
                    <Upload className="w-4 h-4" />
                    {startingImageBase64 ? 'Initial Frame Loaded (Click to Change)' : 'Upload Keyframe Image to Animate'}
                  </button>
                </div>

                <button
                  onClick={handleGenerateVideo}
                  disabled={isGeneratingVideo}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-400 hover:from-teal-400 hover:to-emerald-300 text-[#130822] font-black text-sm shadow-xl transition active:scale-95 disabled:opacity-50"
                >
                  {isGeneratingVideo ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Rendering with gemini-omni-1.2-flash...
                    </>
                  ) : (
                    <>
                      <Film className="w-4 h-4" /> Synthesize Video ({videoAspectRatio})
                    </>
                  )}
                </button>
              </div>

              {/* Video Preview Canvas */}
              <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#1C0E34] p-4 relative overflow-hidden">
                {generatedVideoUrl ? (
                  <div className="w-full h-full flex flex-col items-center justify-center">
                    <video
                      src={generatedVideoUrl}
                      controls
                      autoPlay
                      loop
                      className="max-h-[380px] w-auto rounded-xl shadow-2xl border border-teal-500/30"
                    />
                    <a
                      href={generatedVideoUrl}
                      download={`samarg-clip-${Date.now()}.mp4`}
                      className="mt-3 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition"
                    >
                      <Download className="w-3.5 h-3.5" /> Save Video Clip
                    </a>
                  </div>
                ) : (
                  <div className="text-center p-6 text-white/40 space-y-2">
                    <Video className="w-12 h-12 mx-auto text-white/20" />
                    <p className="text-xs">
                      Enter motion description to generate teasers with Gemini Omni Flash.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
