export interface DesignAnalysisResult {
  styleSuggestions: string[];
  colorPalette: { name: string; hex: string; usage: string }[];
  typographyRecommendations: string[];
  geometricRefinements: string[];
  contrastScore: string;
  variations: {
    title: string;
    description: string;
    layout: string;
    bestFor: string;
  }[];
  overallVerdict: string;
}

export interface WriterCopilotResult {
  grammarAndStyle: { original: string; suggestion: string; reason: string }[];
  toneMatchScore: number;
  toneNotes: string;
  factVerification: { claim: string; status: 'verified' | 'needs-check'; suggestion: string }[];
  improvedVersion: string;
  keyHighlights: string[];
  socialMediaHooks: string[];
}

export interface StakeholderSummaryResult {
  executiveSummary: string;
  aiReadinessScore: number;
  budgetAnalysis: {
    proposed: number;
    aiEstimated: number;
    riskLevel: 'Low' | 'Moderate' | 'High';
    recommendation: string;
  };
  timelineFeasibility: {
    score: number;
    criticalPath: string;
    optimalSchedulingAdvice: string;
  };
  stakeholderNotes: {
    coordinator: string;
    faculty: string;
    president: string;
  };
  potentialConflicts: string[];
  approvalRecommendation: 'RECOMMENDED' | 'CONDITIONAL_APPROVAL' | 'REVISIONS_NEEDED';
}

export interface IdeaModeratorResult {
  summary: string;
  trendingIdeas: {
    id: string;
    title: string;
    category: string;
    aiFitScore: number;
    feasibility: string;
    budgetEst: string;
    suggestedRoleAssignments: Record<string, string>;
    votes: number;
  }[];
  aiSuggestions: string[];
  pastRelatedEvents: string[];
}

export interface EventPlanResult {
  proposalTitle: string;
  tagline: string;
  executiveSummary: string;
  suggestedStructure: { phase: string; duration: string; highlights: string }[];
  planningTimeline: { milestone: string; targetDaysBefore: number; responsibleRole: string }[];
  taskDistribution: {
    title: string;
    role: string;
    priority: 'urgent' | 'high' | 'medium' | 'low';
    stageIndex: number;
    estimatedHours: number;
  }[];
  teamRequirements: string;
  estimatedBudget: {
    total: number;
    breakdown: { item: string; cost: number }[];
  };
  resourceChecklist: string[];
  promotionalStrategy: string[];
  potentialRisks: string[];
  contingencyRecommendations: string[];
}

export interface MeetingAssistantResult {
  meetingSummary: string;
  keyDiscussionPoints: string[];
  decisionsMade: string[];
  actionItems: {
    title: string;
    assigneeRole: string;
    priority: 'urgent' | 'high' | 'medium' | 'low';
    deadline: string;
    notes?: string;
  }[];
  pendingDiscussions: string[];
  officialMoMCode: string;
}

export interface KnowledgeAiResult {
  answer: string;
  sources: { documentTitle: string; year: string; relevance: string }[];
  confidenceScore: 'High' | 'Medium' | 'Not Found';
  suggestedFollowUps: string[];
}

export interface BudgetOptimizerResult {
  overallHealth: 'Healthy' | 'At Risk' | 'Over Budget';
  varianceSummary: string;
  anomaliesDetected: { category: string; variance: string; comment: string }[];
  savingsOpportunities: { category: string; suggestion: string }[];
  vendorNegotiationTips: string[];
  finalAuditorSignoff: string;
}

export interface GlobalAssistantResult {
  reply: string;
  suggestedAction?: {
    type: 'NAVIGATE' | 'OPEN_MODAL' | 'CREATE_TASK' | 'BROADCAST';
    target: string;
    payload?: string;
  };
}

export const geminiService = {
  async getDesignSuggestions(params: {
    sketchBase64?: string;
    prompt?: string;
    mode?: string;
  }): Promise<DesignAnalysisResult> {
    const res = await fetch('/api/gemini/design-assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Failed to analyze design');
    }
    return data.data;
  },

  async getWriterReview(params: {
    draftText: string;
    articleType?: string;
    targetAudience?: string;
    clubContext?: string;
  }): Promise<WriterCopilotResult> {
    const res = await fetch('/api/gemini/writer-copilot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Failed to review article draft');
    }
    return data.data;
  },

  async getStakeholderSummary(eventData: any): Promise<StakeholderSummaryResult> {
    const res = await fetch('/api/gemini/stakeholder-summary', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventData }),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Failed to evaluate stakeholder proposal');
    }
    return data.data;
  },

  async getIdeaModeratorSummary(messages: any[], topic: string): Promise<IdeaModeratorResult> {
    const res = await fetch('/api/gemini/idea-moderator', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, topic }),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Failed to moderate chat ideas');
    }
    return data.data;
  },

  async planEvent(params: {
    idea: string;
    category: string;
    budget: number;
    audience: string;
    date: string;
    teamAvailable?: string;
    venue?: string;
  }): Promise<EventPlanResult> {
    const res = await fetch('/api/gemini/event-planner', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Failed to plan event');
    }
    return data.data;
  },

  async summarizeMeeting(params: {
    rawNotes: string;
    meetingTitle?: string;
    attendees?: string;
    eventContext?: string;
  }): Promise<MeetingAssistantResult> {
    const res = await fetch('/api/gemini/meeting-assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Failed to summarize meeting');
    }
    return data.data;
  },

  async askKnowledgeVault(params: {
    question: string;
    vaultRecords: any[];
  }): Promise<KnowledgeAiResult> {
    const res = await fetch('/api/gemini/knowledge-ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Failed to query knowledge vault');
    }
    return data.data;
  },

  async optimizeBudget(params: {
    budgetPlan: any;
    actualExpenses: any;
    eventName: string;
  }): Promise<BudgetOptimizerResult> {
    const res = await fetch('/api/gemini/budget-optimizer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Failed to optimize budget');
    }
    return data.data;
  },

  async getDailyBriefing(params: {
    role: string;
    pendingTasks: number;
    upcomingEvents: number;
    pendingApprovals: number;
  }): Promise<string> {
    const res = await fetch('/api/gemini/daily-briefing', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Failed to get briefing');
    }
    return data.text;
  },

  async queryGlobalAssistant(params: {
    query: string;
    currentContext?: any;
  }): Promise<GlobalAssistantResult> {
    const res = await fetch('/api/gemini/global-assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Global assistant failed');
    }
    return data.data;
  },

  async chat(params: {
    messages: { role: 'user' | 'model'; content: string }[];
    model?: string;
    role?: string;
  }): Promise<{ text: string; modelUsed: string }> {
    const res = await fetch('/api/gemini/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Chat request failed');
    }
    return { text: data.text, modelUsed: data.modelUsed };
  },

  async generateImage(params: {
    prompt: string;
    aspectRatio?: string;
    imageSize?: string;
  }): Promise<{ imageUrl: string; aspectRatio: string; modelUsed: string }> {
    const res = await fetch('/api/gemini/generate-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Image generation failed');
    }
    return {
      imageUrl: data.imageUrl,
      aspectRatio: data.aspectRatio,
      modelUsed: data.modelUsed,
    };
  },

  async generateVideo(params: {
    prompt: string;
    startingImageBase64?: string;
    aspectRatio?: '16:9' | '9:16';
    duration?: string;
  }): Promise<{ videoUrl: string; aspectRatio: string; modelUsed: string }> {
    const res = await fetch('/api/gemini/generate-video', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Video generation failed');
    }
    return {
      videoUrl: data.videoUrl,
      aspectRatio: data.aspectRatio,
      modelUsed: data.modelUsed,
    };
  },

  async analyzeImage(imageBase64: string, query?: string): Promise<string> {
    const res = await fetch('/api/gemini/analyze-image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageBase64, query }),
    });
    const data = await res.json();
    if (!data.success) {
      throw new Error(data.error || 'Image analysis failed');
    }
    return data.text;
  },
};

