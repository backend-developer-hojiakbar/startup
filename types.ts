export interface Criterion {
  name: string;
  score: number;
  weight: number;
  reasoning: string;
}

export interface SwotAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface CompetitorComparison {
  feature: string;
  userStartup: string;
  competitors: string;
}

export interface CompetitorAnalysis {
  summary: string;
  comparison: CompetitorComparison[];
}

export interface GoToMarketStrategy {
  targetAudience: string;
  marketingChannels: string[];
  initialSteps: string[];
}

export interface PitchDeckSlide {
  slideNumber: number;
  title: string;
  content: string[];
}

export interface KeyMetric {
  metric: string;
  value: string;
  explanation: string;
}

export interface RevenueForecast {
  year: number;
  revenue: string;
}

export interface FinancialProjections {
  summary: string;
  keyMetrics: KeyMetric[];
  revenueForecast: RevenueForecast[];
}

export interface MvpPhase {
  phase: number;
  title: string;
  features: string[];
  goal: string;
}

export interface MvpRoadmap {
  summary: string;
  phases: MvpPhase[];
}

export interface TeamAssessment {
    summary: string;
    keyStrengths: string[];
    potentialGaps: string[];
    recommendedHires: string[];
}

export interface MarketSize {
    tam: string;
    sam: string;
    som: string;
}

export interface MarketAnalysis {
    summary: string;
    marketSize: MarketSize;
    trends: string[];
    uzbekistanContext: string;
}

export interface InvestorProfile {
    name: string;
    type: string;
    reasoning: string;
    focus: string;
}

export interface MoatScenario {
    scenario: string;
    impact: string;
    recommendation: string;
}

export interface MoatAnalysis {
    summary: string;
    moatStrengthScore: number;
    scenarios: MoatScenario[];
}

export interface ScenarioAnalysis {
    scenario: string;
    impact: string;
    recommendation: string;
}

export interface Benchmark {
    metric: string;
    value: string;
    comparison: string;
    insight: string;
}

export interface PartnerRecommendation {
    category: string;
    partnerName: string;
    reasoning: string;
}

export interface GrantOpportunity {
    name: string;
    provider: string;
    description: string;
    link: string;
}

export interface LandingPageCopy {
    headline: string;
    subheadline: string;
    valueProposition: string[];
    callToAction: string;
}

export interface ContentCalendarItem {
    day: string;
    platform: string;
    postIdea: string;
    sampleCaption: string;
}

export interface LeanCanvas {
    problem: string[];
    solution: string[];
    keyMetrics: string[];
    uniqueValueProposition: string[];
    unfairAdvantage: string[];
    channels: string[];
    customerSegments: string[];
    costStructure: string[];
    revenueStreams: string[];
}

export interface Recommendation {
  title: string;
  steps: string[];
}

export interface AnalysisResult {
  id: string;
  projectName: string;
  industry: string;
  successScore: number;
  summary: string;
  criteria: Criterion[];
  swot: SwotAnalysis;
  redFlags: string[];
  recommendations: Recommendation[];
  competitorAnalysis: CompetitorAnalysis;
  goToMarketStrategy: GoToMarketStrategy;
  pitchDeckContent: PitchDeckSlide[];
  financialProjections: FinancialProjections;
  mvpRoadmap: MvpRoadmap;
  teamAssessment: TeamAssessment;
  marketAnalysis: MarketAnalysis;
  investorMatching: InvestorProfile[];
  moatAnalysis: MoatAnalysis;
  financialStressTest: ScenarioAnalysis[];
  benchmarking: Benchmark[];
  partnerRecommendations: PartnerRecommendation[];
  grantOpportunities: GrantOpportunity[];
  landingPageCopy: LandingPageCopy;
  contentCalendar: ContentCalendarItem[];
  leanCanvas: LeanCanvas;
  timestamp: string;
}