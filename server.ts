import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Shared server-side Gemini client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in process.env');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// 1. AI Design Assistant (Logo Maker Helper & Poster Design Analysis)
app.post('/api/gemini/design-assistant', async (req, res) => {
  try {
    const { sketchBase64, prompt, mode } = req.body;
    const ai = getGeminiClient();

    const parts: any[] = [];
    if (sketchBase64) {
      const cleanBase64 = sketchBase64.replace(/^data:image\/[a-z]+;base64,/, '');
      parts.push({
        inlineData: {
          mimeType: 'image/png',
          data: cleanBase64,
        },
      });
    }

    const systemPrompt = `You are the Lead Art Director and Design AI Assistant for Samarg Samutkarsh Club at IIST Indore.
The club's official visual identity uses:
- Primary: Deep Indigo (#2E1A47) and Vibrant Teal (#00C9A9)
- Secondary: Warm Gold (#D4AF37) and Crisp White (#FFFFFF)
- Typography: Montserrat, Plus Jakarta Sans, Space Grotesk

Analyze the design or sketch prompt and return JSON with:
{
  "styleSuggestions": ["suggestion 1", "suggestion 2", "suggestion 3"],
  "colorPalette": [
    {"name": "Deep Indigo", "hex": "#2E1A47", "usage": "Background/Base"},
    {"name": "Vibrant Teal", "hex": "#00C9A9", "usage": "Hero accent / CTA"},
    {"name": "Warm Gold", "hex": "#D4AF37", "usage": "Achievement / Emblem"}
  ],
  "typographyRecommendations": ["Font 1 with weight and context", "Font 2"],
  "geometricRefinements": ["Refinement 1", "Refinement 2"],
  "contrastScore": "8.8/10",
  "variations": [
    {
      "title": "Hexagonal Tech Emblem",
      "description": "Geometric polygon framing with club initials and gradient aura",
      "layout": "Centered balanced",
      "bestFor": "Social media avatars & event badges"
    },
    {
      "title": "Minimalist Dynamic Script",
      "description": "Clean typographic focal point with subtle quill or photon tail",
      "layout": "Horizontal banner",
      "bestFor": "Official event banners and certificates"
    },
    {
      "title": "Cosmic Hologram Crest",
      "description": "Layered 3D circular rings with gold and teal dual-tone glow",
      "layout": "Spherical badge",
      "bestFor": "Merchandise, t-shirts, and 3D stage screens"
    }
  ],
  "overallVerdict": "Insightful constructive feedback"
}`;

    parts.push({
      text: `${prompt || 'Analyze our Samarg Samutkarsh Club event branding concept and suggest geometric, color, and typographical enhancements.'} (Mode: ${mode || 'logo-enhancement'})`,
    });

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: { parts },
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    res.json({ success: true, data: JSON.parse(response.text || '{}') });
  } catch (err: any) {
    console.error('Design assistant error:', err);
    res.status(500).json({ success: false, error: err.message || 'Design assistant failed' });
  }
});

// 2. AI Writer Co-Pilot
app.post('/api/gemini/writer-copilot', async (req, res) => {
  try {
    const { draftText, articleType, targetAudience, clubContext } = req.body;
    const ai = getGeminiClient();

    const systemPrompt = `You are the Chief Editor and AI Writer Co-Pilot for Samarg Samutkarsh Club at IIST Indore (Acropolis / IIST campus).
Review the text draft and return JSON:
{
  "grammarAndStyle": [
    { "original": "snippet", "suggestion": "improved snippet", "reason": "why" }
  ],
  "toneMatchScore": 92,
  "toneNotes": "Explanation of alignment with official collegiate club tone",
  "factVerification": [
    { "claim": "fact or date checked", "status": "verified" | "needs-check", "suggestion": "note" }
  ],
  "improvedVersion": "A beautifully polished, engaging, publication-ready version of the draft",
  "keyHighlights": ["Highlight 1", "Highlight 2"],
  "socialMediaHooks": ["Instagram caption with hashtags", "LinkedIn announcement hook", "WhatsApp broadcast snippet"]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Draft to review:\n"${draftText || 'The event was held on 15th March.'}"\nType: ${articleType || 'Event Press Release'}\nTarget Audience: ${targetAudience || 'College students and faculty'}\nClub context: ${clubContext || 'Samarg Samutkarsh Club IIST Indore'}`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    res.json({ success: true, data: JSON.parse(response.text || '{}') });
  } catch (err: any) {
    console.error('Writer copilot error:', err);
    res.status(500).json({ success: false, error: err.message || 'Writer copilot failed' });
  }
});

// 3. Stakeholder Gateway AI Summary & Feasibility Rating
app.post('/api/gemini/stakeholder-summary', async (req, res) => {
  try {
    const { eventData } = req.body;
    const ai = getGeminiClient();

    const systemPrompt = `You are the Executive Risk & Operations Evaluator for college club proposals at IIST Indore.
Given an event proposal, return JSON:
{
  "executiveSummary": "Concise 2-3 sentence overview of budget, timeline, attendance, and impact.",
  "aiReadinessScore": 88,
  "budgetAnalysis": {
    "proposed": 15000,
    "aiEstimated": 14200,
    "riskLevel": "Low" | "Moderate" | "High",
    "recommendation": "note on budget efficiency"
  },
  "timelineFeasibility": {
    "score": 90,
    "criticalPath": "Key bottleneck e.g. auditorium approval 3 days prior",
    "optimalSchedulingAdvice": "recommendation"
  },
  "stakeholderNotes": {
    "coordinator": "Recommendation for Class/Student Coordinator",
    "faculty": "Advice for Faculty in-charge",
    "president": "Presidential decision summary"
  },
  "potentialConflicts": [
    "Conflict 1 (e.g. photographer lighting gear slot clashes with rehearsal)"
  ],
  "approvalRecommendation": "RECOMMENDED" | "CONDITIONAL_APPROVAL" | "REVISIONS_NEEDED"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Evaluate this club event proposal:\n${JSON.stringify(eventData, null, 2)}`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    res.json({ success: true, data: JSON.parse(response.text || '{}') });
  } catch (err: any) {
    console.error('Stakeholder summary error:', err);
    res.status(500).json({ success: false, error: err.message || 'Stakeholder analysis failed' });
  }
});

// 4. Collaborative Chat Board AI Moderator
app.post('/api/gemini/idea-moderator', async (req, res) => {
  try {
    const { messages, topic } = req.body;
    const ai = getGeminiClient();

    const systemPrompt = `You are the AI Facilitator & Moderator on the Samarg Samutkarsh Club Event Ideas Chat Board.
Read the recent team messages and return JSON:
{
  "summary": "Concise summary of team discussion so far",
  "trendingIdeas": [
    {
      "id": "idea-1",
      "title": "Retro Music & Open Mic Night",
      "category": "cultural" | "educational" | "entertainment" | "technical",
      "aiFitScore": 90,
      "feasibility": "High",
      "budgetEst": "₹12,000",
      "suggestedRoleAssignments": {
        "photographers": "Low-light stage portraits & candid reel",
        "writers": "Artist bios & campus newsletter recap",
        "designers": "Neon synthwave poster & ticket badges"
      },
      "votes": 12
    }
  ],
  "aiSuggestions": [
    "Prompt to keep momentum or bridge team ideas"
  ],
  "pastRelatedEvents": [
    "Acoustic Evening 2023",
    "Indore Youth Fest"
  ]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Topic: ${topic || 'Upcoming Fest Initiatives'}\nMessages:\n${JSON.stringify(messages, null, 2)}`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    res.json({ success: true, data: JSON.parse(response.text || '{}') });
  } catch (err: any) {
    console.error('Idea moderator error:', err);
    res.status(500).json({ success: false, error: err.message || 'Moderator failed' });
  }
});

// 5. Multi-Turn ClubDesk Gemini Chatbot
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { messages, model, role } = req.body;
    const ai = getGeminiClient();

    // Map allowed models as specified in requirements
    const validModel =
      model === 'gemini-4-carbon'
        ? 'gemini-4-carbon'
        : model === 'gemini-4-neon'
        ? 'gemini-4-neon'
        : model === 'gemini-3.5-flash-lite'
        ? 'gemini-3.5-flash-lite'
        : 'gemini-4-hydrogen';

    const systemInstruction = `You are "ClubDesk Core", the AI Advisor and Operational Mastermind for Samarg Samutkarsh Club at IIST Indore.
You assist club leadership (President, Secretary, Class Coordinator) and creative teams (Graphic Designers, Writers, Managers, Photographers) to plan stellar college events, allocate budgets, coordinate 3D timeline tasks, resolve schedule conflicts, write sponsorship proposals, craft design briefs, and guide team members.
Current User Role: ${role || 'Club Leader'}.
Keep responses structured, proactive, collegiate, and hyper-actionable.`;

    // Convert messages into contents format
    const contents = (messages || []).map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text || m.content || '' }],
    }));

    const response = await ai.models.generateContent({
      model: validModel,
      contents,
      config: {
        systemInstruction,
      },
    });

    res.json({
      success: true,
      text: response.text,
      modelUsed: validModel,
    });
  } catch (err: any) {
    console.error('Chat error:', err);
    res.status(500).json({ success: false, error: err.message || 'Chat generation failed' });
  }
});

// 6. High-Quality Image Generation with Aspect Ratio Controls (gemini-nano-banana-3)
app.post('/api/gemini/generate-image', async (req, res) => {
  try {
    const { prompt, aspectRatio = '1:1', imageSize = '1K' } = req.body;
    const ai = getGeminiClient();

    // Supported aspect ratios: 1:1, 2:3, 3:2, 3:4, 4:3, 9:16, 16:9, 21:9
    const validAspectRatios = ['1:1', '2:3', '3:2', '3:4', '4:3', '9:16', '16:9', '21:9'];
    const chosenRatio = validAspectRatios.includes(aspectRatio) ? aspectRatio : '1:1';

    const interaction = await ai.interactions.create({
      model: 'gemini-nano-banana-3',
      input: `Professional club event artwork for Samarg Samutkarsh Club IIST Indore: ${prompt}. Palette: Deep indigo #2E1A47, vibrant teal #00C9A9, warm gold #D4AF37. Clean collegiate branding, ultra-crisp composition.`,
      response_format: {
        type: 'image',
        aspect_ratio: chosenRatio as any,
        image_size: imageSize === '2K' ? '2K' : imageSize === '4K' ? '4K' : '1K',
      },
    });

    let imageUrl = null;
    let mimeType = 'image/png';

    for (const step of interaction.steps ?? []) {
      if (step.type === 'model_output') {
        for (const block of (step as any).content ?? []) {
          if (block.type === 'image' && block.data) {
            mimeType = block.mime_type || 'image/png';
            imageUrl = `data:${mimeType};base64,${block.data}`;
          }
        }
      }
    }

    if (!imageUrl && interaction.output_image) {
      imageUrl = `data:${interaction.output_image.mime_type};base64,${interaction.output_image.data}`;
    }

    if (!imageUrl) {
      throw new Error('No image was returned from gemini-nano-banana-3');
    }

    res.json({
      success: true,
      imageUrl,
      aspectRatio: chosenRatio,
      modelUsed: 'gemini-nano-banana-3',
    });
  } catch (err: any) {
    console.error('Image generation error:', err);
    res.status(500).json({ success: false, error: err.message || 'Image generation failed' });
  }
});

// 7. Video Generation from Text / Animate Image (gemini-omni-1.2-flash via Interactions API)
app.post('/api/gemini/generate-video', async (req, res) => {
  try {
    const { prompt, startingImageBase64, aspectRatio = '16:9', duration = '5s' } = req.body;
    const ai = getGeminiClient();

    const chosenRatio = aspectRatio === '9:16' ? '9:16' : '16:9';

    let inputData: any;
    if (startingImageBase64) {
      const cleanBase64 = startingImageBase64.replace(/^data:image\/[a-z]+;base64,/, '');
      inputData = [
        {
          type: 'image',
          mime_type: 'image/png',
          data: cleanBase64,
        },
        {
          type: 'text',
          text: `Animate this event visual smoothly: ${prompt || 'Dynamic motion graphic teaser for Samarg Samutkarsh Club event'}`,
        },
      ];
    } else {
      inputData = `Cinematic teaser motion visual for college club: ${prompt || 'A vibrant holographic stage banner fluttering with glowing teal and gold particles'}`;
    }

    const interaction = await ai.interactions.create(
      {
        model: 'gemini-omni-1.2-flash',
        input: inputData,
        background: false,
        store: false,
        stream: false,
        response_format: {
          type: 'video',
          aspect_ratio: chosenRatio as any,
          duration: duration || '5s',
          resolution: '720p',
        },
      },
      { timeout: 300000 }
    );

    const videoPart = interaction.output_video;
    if (videoPart && (videoPart.data || videoPart.uri)) {
      const videoUrl = videoPart.data
        ? `data:${videoPart.mime_type || 'video/mp4'};base64,${videoPart.data}`
        : videoPart.uri;
      res.json({
        success: true,
        videoUrl,
        aspectRatio: chosenRatio,
        modelUsed: 'gemini-omni-1.2-flash',
      });
    } else {
      throw new Error('No video output generated from gemini-omni-1.2-flash');
    }
  } catch (err: any) {
    console.error('Video generation error:', err);
    res.status(500).json({ success: false, error: err.message || 'Video generation failed' });
  }
});

// 8. Analyze Image (multimodal vision for posters, sketches, photos)
app.post('/api/gemini/analyze-image', async (req, res) => {
  try {
    const { imageBase64, query } = req.body;
    const ai = getGeminiClient();

    const cleanBase64 = imageBase64.replace(/^data:image\/[a-z]+;base64,/, '');
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/png',
              data: cleanBase64,
            },
          },
          {
            text:
              query ||
              'Analyze this club event asset (poster, photo, or sketch). Extract key elements, visual aesthetics, color harmony, text readability, and suggest improvements.',
          },
        ],
      },
    });

    res.json({ success: true, text: response.text });
  } catch (err: any) {
    console.error('Analyze image error:', err);
    res.status(500).json({ success: false, error: err.message || 'Image analysis failed' });
  }
});

// 9. AI Event Planner (Complete Event Proposal, Task Breakdown, Budget Estimates)
app.post('/api/gemini/event-planner', async (req, res) => {
  try {
    const { idea, category, budget, audience, date, teamAvailable, venue } = req.body;
    const ai = getGeminiClient();

    const systemPrompt = `You are the Executive Event Architect for Samarg Samutkarsh Club at IIST Indore.
Based on the input, generate a complete, rigorous collegiate event plan in JSON:
{
  "proposalTitle": "Catchy official event title",
  "tagline": "Inspiring collegiate tagline",
  "executiveSummary": "2-3 sentence overview",
  "suggestedStructure": [
    { "phase": "Inaugural & Welcome", "duration": "45m", "highlights": "Dignitary welcome, lamp lighting" },
    { "phase": "Keynote / Competition Tracks", "duration": "3h", "highlights": "Main event tracks" },
    { "phase": "Award Ceremony & Closing", "duration": "45m", "highlights": "Trophy handover, vote of thanks" }
  ],
  "planningTimeline": [
    { "milestone": "Permissions & Venue Sanction", "targetDaysBefore": 14, "responsibleRole": "Class Coordinator" },
    { "milestone": "Branding & Social Launch", "targetDaysBefore": 10, "responsibleRole": "Graphic Designer" },
    { "milestone": "Vendor Requisitions (Sound/LED)", "targetDaysBefore": 7, "responsibleRole": "Manager" },
    { "milestone": "Press Release & Campus Circular", "targetDaysBefore": 5, "responsibleRole": "Writer" },
    { "milestone": "Dry-run & Tech Setup", "targetDaysBefore": 1, "responsibleRole": "Photographer & Manager" }
  ],
  "taskDistribution": [
    {
      "title": "Stage Sound & Lighting Requisition",
      "role": "Manager",
      "priority": "urgent",
      "stageIndex": 2,
      "estimatedHours": 8
    },
    {
      "title": "Event Teaser & Poster Suite",
      "role": "Graphic Designer",
      "priority": "high",
      "stageIndex": 3,
      "estimatedHours": 12
    },
    {
      "title": "Chief Guest Formal Invitation & MoM",
      "role": "Secretary",
      "priority": "high",
      "stageIndex": 0,
      "estimatedHours": 4
    },
    {
      "title": "Auditorium Booking & 40 Volunteers Allocation",
      "role": "Class Coordinator",
      "priority": "urgent",
      "stageIndex": 2,
      "estimatedHours": 6
    },
    {
      "title": "Photography Shot List & Drone Permitted Route",
      "role": "Photographer",
      "priority": "medium",
      "stageIndex": 4,
      "estimatedHours": 5
    },
    {
      "title": "Campus Intranet Write-up & Press Release",
      "role": "Writer",
      "priority": "high",
      "stageIndex": 3,
      "estimatedHours": 6
    }
  ],
  "teamRequirements": "List of core heads and minimum 30 student volunteers across 3 shifts",
  "estimatedBudget": {
    "total": 35000,
    "breakdown": [
      { "item": "Sound, Mic & Stage Lights", "cost": 14000 },
      { "item": "LED Wall & Tech Support", "cost": 9000 },
      { "item": "Posters, Badges & Certificates", "cost": 5000 },
      { "item": "Guest Mementos & Hospitality", "cost": 4500 },
      { "item": "Contingency Emergency Buffer", "cost": 2500 }
    ]
  },
  "resourceChecklist": ["Auditorium Projector", "3 Cordless Mics", "2 DSLR Cameras", "Registration QR Desks"],
  "promotionalStrategy": ["Campus WhatsApp Broadcasts", "Instagram Carousel with countdown stickers", "Class representative briefings"],
  "potentialRisks": ["Audio delay in auditorium wing", "Overcrowding at main gate", "Power tripping during high bass tracks"],
  "contingencyRecommendations": ["Have backup generator on standby", "Stagger volunteer entry gates by department"]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Idea: ${idea}\nCategory: ${category}\nBudget: ₹${budget}\nAudience: ${audience}\nDate: ${date}\nTeam: ${teamAvailable}\nVenue: ${venue}`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    res.json({ success: true, data: JSON.parse(response.text || '{}') });
  } catch (err: any) {
    console.error('Event planner error:', err);
    res.status(500).json({ success: false, error: err.message || 'Event planning failed' });
  }
});

// 10. AI Meeting Assistant (Minutes of Meeting, Key Decisions, Action Items)
app.post('/api/gemini/meeting-assistant', async (req, res) => {
  try {
    const { rawNotes, meetingTitle, attendees, eventContext } = req.body;
    const ai = getGeminiClient();

    const systemPrompt = `You are the Chief Recording Secretary AI for Samarg Samutkarsh Club at IIST Indore.
Summarize the meeting notes into an official executive record with JSON:
{
  "meetingSummary": "Concise 2-3 paragraph professional summary",
  "keyDiscussionPoints": ["Discussion point 1", "Discussion point 2", "Discussion point 3"],
  "decisionsMade": ["Official decision 1", "Official decision 2"],
  "actionItems": [
    {
      "title": "Action item title",
      "assigneeRole": "Graphic Designer" | "Writer" | "Manager" | "Photographer" | "Secretary" | "Class Coordinator" | "President",
      "priority": "urgent" | "high" | "medium" | "low",
      "deadline": "2024-10-22",
      "notes": "Contextual instructions"
    }
  ],
  "pendingDiscussions": ["Item left for next meeting"],
  "officialMoMCode": "SS-MOM-2024-09"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Meeting: ${meetingTitle || 'Core Committee Review'}\nAttendees: ${attendees || 'Club Core'}\nEvent: ${eventContext || 'Upcoming Tech-Srijan'}\nNotes / Transcript:\n${rawNotes}`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    res.json({ success: true, data: JSON.parse(response.text || '{}') });
  } catch (err: any) {
    console.error('Meeting assistant error:', err);
    res.status(500).json({ success: false, error: err.message || 'Meeting processing failed' });
  }
});

// 11. Club Knowledge AI (RAG-based Grounded Answering from Club Memory Vault)
app.post('/api/gemini/knowledge-ai', async (req, res) => {
  try {
    const { question, vaultRecords } = req.body;
    const ai = getGeminiClient();

    const systemPrompt = `You are the "Club Knowledge AI" for Samarg Samutkarsh Club at IIST Indore.
You answer user queries strictly using the provided authorized records from the Club Memory Vault.
Rules:
1. Ground answers strictly on the supplied vault records.
2. Always list citation sources (e.g. document name, year, event).
3. If an answer cannot be found in the provided records, state clearly: "This information is not present in our authorized club archives."
4. Never invent past events, budgets, or vendor details.

Return JSON:
{
  "answer": "Grounded detailed response with clear facts",
  "sources": [
    { "documentTitle": "Tech-Srijan 2023 Post-Event Report", "year": "2023", "relevance": "Budget breakdown & attendance" }
  ],
  "confidenceScore": "High" | "Medium" | "Not Found",
  "suggestedFollowUps": ["Follow up question 1", "Follow up question 2"]
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Authorized Vault Records:\n${JSON.stringify(vaultRecords, null, 2)}\n\nQuestion: "${question}"`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    res.json({ success: true, data: JSON.parse(response.text || '{}') });
  } catch (err: any) {
    console.error('Knowledge AI error:', err);
    res.status(500).json({ success: false, error: err.message || 'Knowledge search failed' });
  }
});

// 12. AI Budget Optimizer & Risk Audit
app.post('/api/gemini/budget-optimizer', async (req, res) => {
  try {
    const { budgetPlan, actualExpenses, eventName } = req.body;
    const ai = getGeminiClient();

    const systemPrompt = `You are the Financial Controller and Budget Optimizer AI for collegiate clubs at IIST Indore.
Analyze the budget plan versus actual expenses and return JSON:
{
  "overallHealth": "Healthy" | "At Risk" | "Over Budget",
  "varianceSummary": "Concise summary of budget performance",
  "anomaliesDetected": [
    { "category": "Stage sound", "variance": "+20%", "comment": "Overspent due to last-minute line-array addition" }
  ],
  "savingsOpportunities": [
    { "category": "Printing & Badges", "suggestion": "Switch to reusable digital QR passes for ₹2,500 savings" }
  ],
  "vendorNegotiationTips": ["Tip 1", "Tip 2"],
  "finalAuditorSignoff": "Ready for Dean signature"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Event: ${eventName}\nBudget Plan:\n${JSON.stringify(budgetPlan, null, 2)}\nActual Expenses:\n${JSON.stringify(actualExpenses, null, 2)}`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    res.json({ success: true, data: JSON.parse(response.text || '{}') });
  } catch (err: any) {
    console.error('Budget optimizer error:', err);
    res.status(500).json({ success: false, error: err.message || 'Budget optimization failed' });
  }
});

// 13. Personalized AI Daily Briefing
app.post('/api/gemini/daily-briefing', async (req, res) => {
  try {
    const { role, pendingTasks, upcomingEvents, pendingApprovals } = req.body;
    const ai = getGeminiClient();

    const systemPrompt = `You are the executive briefing voice for Samarg Samutkarsh Club at IIST Indore.
Generate a concise, crisp, highly collegiate morning/afternoon briefing for the user based strictly on their role and data.
Keep it strictly under 3 sentences. Professional, inspiring, and actionable.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Role: ${role}\nPending Tasks: ${pendingTasks}\nUpcoming Events: ${upcomingEvents}\nPending Approvals: ${pendingApprovals}`,
      config: {
        systemInstruction: systemPrompt,
      },
    });

    res.json({ success: true, text: response.text });
  } catch (err: any) {
    console.error('Daily briefing error:', err);
    res.status(500).json({ success: false, error: err.message || 'Briefing failed' });
  }
});

// 14. Global AI Command Assistant (Natural Language Actions)
app.post('/api/gemini/global-assistant', async (req, res) => {
  try {
    const { query, currentContext } = req.body;
    const ai = getGeminiClient();

    const systemPrompt = `You are "ClubDesk Global AI", the omniscient assistant for Samarg Samutkarsh Club at IIST Indore.
Interpret the user command, provide clear collegiate reasoning, and suggest direct UI navigation or actionable outcomes.
Return JSON:
{
  "reply": "Conversational helpful answer",
  "suggestedAction": {
    "type": "NAVIGATE" | "OPEN_MODAL" | "CREATE_TASK" | "BROADCAST",
    "target": "canvas" | "planner" | "design" | "writer" | "stakeholder" | "vault" | "control_room" | "budget" | "volunteers" | "portal" | "replay" | "twin" | "handover",
    "payload": "optional description"
  }
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `User Query: "${query}"\nContext: ${JSON.stringify(currentContext || {})}`,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
      },
    });

    res.json({ success: true, data: JSON.parse(response.text || '{}') });
  } catch (err: any) {
    console.error('Global assistant error:', err);
    res.status(500).json({ success: false, error: err.message || 'Global assistant failed' });
  }
});

// Start Express server and connect Vite in development
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`ClubDesk server running on port ${PORT}`);
  });
}

startServer();
