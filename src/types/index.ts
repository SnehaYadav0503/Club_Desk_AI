export type ClubRole =
  | 'President'
  | 'Secretary'
  | 'Class Coordinator'
  | 'Graphic Designer'
  | 'Writer'
  | 'Manager'
  | 'Photographer';

export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Task3DPosition {
  x: number;
  y: number;
  z: number;
  rotX?: number;
  rotY?: number;
  rotZ?: number;
}

export interface ClubTask {
  id: string;
  eventId: string;
  title: string;
  description: string;
  assigneeRole: ClubRole;
  assigneeName: string;
  status: TaskStatus;
  priority: TaskPriority;
  stageIndex: number; // 0 to 6 for the 7 stages
  progress: number; // 0 to 100
  position3D: Task3DPosition;
  tags: string[];
  dueDate: string;
  dependencies?: string[];
  needsDraftReview?: boolean; // for Writer
  isShootReady?: boolean; // for Photographer
  isNudged?: boolean;
}

export interface ClubEvent {
  id: string;
  name: string;
  tagline: string;
  category: 'cultural' | 'technical' | 'sports' | 'literature' | 'management';
  date: string;
  time?: string;
  venue: string;
  budgetProposed: number;
  budgetApproved: number;
  actualSpent?: number;
  currentStage: number; // 0 to 6
  status: 'planning' | 'approved' | 'live' | 'completed' | 'archived';
  leads: {
    president: string;
    secretary: string;
    coordinator: string;
    manager: string;
  };
  aiReadinessScore?: number;
  summary?: string;
  isPublishedPublic?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: ClubRole;
  avatar: string;
  email: string;
  isOnline: boolean;
  cursorPos?: { x: number; y: number; z?: number };
  activeTaskId?: string;
  skills: string[];
  workloadScore?: number; // 0-100%
}

export interface StakeholderReview {
  id: string;
  eventId: string;
  eventName: string;
  coordinatorStatus: 'approved' | 'pending' | 'rejected';
  coordinatorDate?: string;
  coordinatorComment?: string;
  teacherStatus: 'approved' | 'pending' | 'rejected';
  teacherDate?: string;
  teacherComment?: string;
  facultyStatus: 'approved' | 'pending' | 'rejected';
  facultyDate?: string;
  facultyComment?: string;
  overallStatus: 'Need Review' | 'AI Approved' | 'Needs Revisions' | 'Fully Approved';
  aiScore: number;
  budgetEst: number;
  timelineNote: string;
}

export interface ChatIdeaMessage {
  id: string;
  authorName: string;
  authorRole: ClubRole;
  text: string;
  timestamp: string;
  isIdeaProposal?: boolean;
  ideaCategory?: string;
  votes: number;
  aiFeasibilityScore?: number;
}

export interface AIDesignAsset {
  id: string;
  title: string;
  imageUrl: string;
  aspectRatio: string;
  status: 'draft' | 'accepted' | 'rejected';
  styleNotes: string[];
  colorPalette: { name: string; hex: string }[];
  timestamp: string;
}

// Module: AI Meeting Assistant
export interface MeetingRecord {
  id: string;
  eventId?: string;
  eventName?: string;
  title: string;
  date: string;
  attendees: string[];
  rawNotes: string;
  summary: string;
  decisions: string[];
  actionItems: {
    id: string;
    title: string;
    assigneeRole: ClubRole;
    deadline: string;
    priority: TaskPriority;
    isConvertedToTask?: boolean;
  }[];
  officialMoMCode: string;
}

// Module: Club Memory Vault (Permanent Organizational Repository)
export interface VaultRecord {
  id: string;
  title: string;
  category: 'event_report' | 'budget_record' | 'vendor_list' | 'poster_archive' | 'minutes';
  eventId?: string;
  eventName?: string;
  academicYear: string;
  summary: string;
  keyLessons: string[];
  budgetTotal?: number;
  vendorNames?: string[];
  documentUrl?: string;
  tags: string[];
}

// Module: Resource and Venue Management
export interface ClubResource {
  id: string;
  name: string;
  category: 'venue' | 'audio' | 'camera' | 'display' | 'lighting' | 'computing';
  totalQuantity: number;
  availableQuantity: number;
  location: string;
  condition: 'Optimal' | 'Requires Check' | 'In Maintenance';
  responsibleLead: string;
}

export interface ResourceBooking {
  id: string;
  resourceId: string;
  resourceName: string;
  eventId: string;
  eventName: string;
  bookedBy: string;
  bookingDate: string;
  timeSlot: string;
  quantity: number;
  status: 'pending' | 'approved' | 'rejected';
}

// Module: Budget and Finance Management
export interface BudgetItem {
  id: string;
  eventId: string;
  category: 'Stage & Production' | 'Creative & Badges' | 'Guest Hospitality' | 'Promotions' | 'Contingency';
  plannedAmount: number;
  actualAmount: number;
  vendorName: string;
  invoiceStatus: 'Paid' | 'Pending' | 'Draft';
  notes: string;
}

// Module: Volunteer Management & Digital Volunteer Passport
export interface Volunteer {
  id: string;
  name: string;
  email: string;
  department: string;
  year: string;
  skills: string[];
  eventsParticipated: number;
  hoursContributed: number;
  attendanceVerified: boolean;
  passportId: string;
  avatar: string;
}

export interface AttendanceRecord {
  id: string;
  volunteerId: string;
  volunteerName: string;
  eventId: string;
  eventName: string;
  checkInTime: string;
  checkOutTime?: string;
  status: 'present' | 'absent' | 'verified';
  qrVerificationCode: string;
}

export interface Certificate {
  id: string;
  volunteerId: string;
  recipientName: string;
  eventName: string;
  roleTitle: string;
  hoursRecognized: number;
  issueDate: string;
  verificationHash: string;
  authorizedSignatory: string;
}

// Module: Live Event Control Room
export interface LiveAnnouncement {
  id: string;
  eventId: string;
  title: string;
  message: string;
  authorRole: ClubRole;
  timestamp: string;
  priority: 'normal' | 'urgent';
}

export interface LiveIncident {
  id: string;
  eventId: string;
  title: string;
  severity: 'low' | 'medium' | 'high';
  status: 'open' | 'resolving' | 'resolved';
  assignedTo: string;
  reportedTime: string;
}

// Module: Inter-Club Collaboration
export interface CollaborationRequest {
  id: string;
  targetClub: string;
  collegeName: string;
  eventName: string;
  proposedDate: string;
  sharedObjectives: string;
  sharedResources: string[];
  status: 'draft' | 'sent' | 'accepted' | 'declined';
}

// Module: Smart Leadership Handover
export interface HandoverDossier {
  id: string;
  academicYear: string;
  outgoingPresident: string;
  incomingPresident: string;
  executiveSummary: string;
  achievements: string[];
  activeVendorContacts: string[];
  unresolvedIssues: string[];
  financialSurplus: number;
  approvedDate?: string;
  status: 'draft' | 'signed';
}

// Module: Event Replay Log
export interface EventJourneyLog {
  id: string;
  eventId: string;
  timestamp: string;
  stageName: string;
  actionType: 'created' | 'task_update' | 'design_submission' | 'approval_signed' | 'budget_modified' | 'live_operation';
  description: string;
  actorRole: ClubRole;
}

// Module: Smart Notification Center
export interface ClubNotification {
  id: string;
  title: string;
  message: string;
  category: 'assignment' | 'deadline' | 'approval' | 'announcement' | 'finance';
  read: boolean;
  timestamp: string;
  actionTarget?: string;
}
