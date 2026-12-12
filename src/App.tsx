import React, { useState, useEffect } from 'react';
import {
  INITIAL_EVENTS,
  INITIAL_MEMBERS,
  INITIAL_TASKS,
  INITIAL_REVIEWS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_MEETINGS,
  INITIAL_VAULT_RECORDS,
  INITIAL_RESOURCES,
  INITIAL_RESOURCE_BOOKINGS,
  INITIAL_BUDGET_ITEMS,
  INITIAL_VOLUNTEERS,
  INITIAL_ATTENDANCE,
  INITIAL_CERTIFICATES,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_INCIDENTS,
  INITIAL_COLLABORATIONS,
  INITIAL_HANDOVER,
  INITIAL_JOURNEY_LOGS,
  INITIAL_NOTIFICATIONS,
} from './data/initialData';
import {
  ClubEvent,
  ClubRole,
  ClubTask,
  StakeholderReview,
  ChatIdeaMessage,
  MeetingRecord,
  VaultRecord,
  ClubResource,
  ResourceBooking,
  BudgetItem,
  Volunteer,
  AttendanceRecord,
  Certificate,
  LiveAnnouncement,
  LiveIncident,
  CollaborationRequest,
  HandoverDossier,
  EventJourneyLog,
  ClubNotification,
} from './types';

// Core and Navigation
import { Header } from './components/common/Header';
import { RoleQuickActions } from './components/common/RoleQuickActions';
import { CommandCenterModal } from './components/common/CommandCenterModal';
import { NotificationCenterModal } from './components/common/NotificationCenterModal';
import { GlobalAIFloatingWidget } from './components/common/GlobalAIFloatingWidget';

// Dashboards and 3D / 2D Canvas
import { ExecutiveDashboard } from './components/dashboard/ExecutiveDashboard';
import { HolographicCanvas } from './components/canvas/HolographicCanvas';
import { CanvasControlsDock } from './components/canvas/CanvasControlsDock';
import { Workflow2DFallback } from './components/canvas/Workflow2DFallback';

// AI Intelligence Suite
import { AIEventPlanner } from './components/ai/AIEventPlanner';
import { AIDesignAssistant } from './components/ai/AIDesignAssistant';
import { AIWriterCopilot } from './components/ai/AIWriterCopilot';
import { AIMeetingAssistant } from './components/ai/AIMeetingAssistant';
import { ClubKnowledgeAI } from './components/ai/ClubKnowledgeAI';
import { GeminiChatbotModal } from './components/ai/GeminiChatbotModal';
import { MediaStudioModal } from './components/ai/MediaStudioModal';

// Governance and Collaboration
import { StakeholderGateway } from './components/stakeholder/StakeholderGateway';
import { CollaborativeChatBoard } from './components/chat/CollaborativeChatBoard';

// Operations and Logistics
import { LiveControlRoom } from './components/operations/LiveControlRoom';
import { ResourceManagement } from './components/operations/ResourceManagement';
import { BudgetManagement } from './components/operations/BudgetManagement';
import { VolunteerManagement } from './components/operations/VolunteerManagement';

// Memory, Intelligence and Showcase
import { ClubMemoryVault } from './components/vault/ClubMemoryVault';
import { ClubDigitalTwin } from './components/twin/ClubDigitalTwin';
import { EventReplay } from './components/replay/EventReplay';
import { HandoverAndCollab } from './components/handover/HandoverAndCollab';
import { PublicClubPortal } from './components/public/PublicClubPortal';

// Modals
import { EventWizardModal } from './components/wizard/EventWizardModal';
import { TaskDetailModal } from './components/tasks/TaskDetailModal';

export default function App() {
  // Primary Collegiate State
  const [events, setEvents] = useState<ClubEvent[]>(INITIAL_EVENTS);
  const [activeEvent, setActiveEvent] = useState<ClubEvent>(INITIAL_EVENTS[0]);
  const [tasks, setTasks] = useState<ClubTask[]>(INITIAL_TASKS);
  const [teamMembers, setTeamMembers] = useState(INITIAL_MEMBERS);
  const [reviews, setReviews] = useState<StakeholderReview[]>(INITIAL_REVIEWS);
  const [chatMessages, setChatMessages] = useState<ChatIdeaMessage[]>(INITIAL_CHAT_MESSAGES);
  const [meetings, setMeetings] = useState<MeetingRecord[]>(INITIAL_MEETINGS);
  const [vaultRecords, setVaultRecords] = useState<VaultRecord[]>(INITIAL_VAULT_RECORDS);
  const [resources, setResources] = useState<ClubResource[]>(INITIAL_RESOURCES);
  const [bookings, setBookings] = useState<ResourceBooking[]>(INITIAL_RESOURCE_BOOKINGS);
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>(INITIAL_BUDGET_ITEMS);
  const [volunteers, setVolunteers] = useState<Volunteer[]>(INITIAL_VOLUNTEERS);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE);
  const [certificates, setCertificates] = useState<Certificate[]>(INITIAL_CERTIFICATES);
  const [announcements, setAnnouncements] = useState<LiveAnnouncement[]>(INITIAL_ANNOUNCEMENTS);
  const [incidents, setIncidents] = useState<LiveIncident[]>(INITIAL_INCIDENTS);
  const [collaborations, setCollaborations] = useState<CollaborationRequest[]>(INITIAL_COLLABORATIONS);
  const [handover, setHandover] = useState<HandoverDossier>(INITIAL_HANDOVER);
  const [journeyLogs, setJourneyLogs] = useState<EventJourneyLog[]>(INITIAL_JOURNEY_LOGS);
  const [notifications, setNotifications] = useState<ClubNotification[]>(INITIAL_NOTIFICATIONS);

  // App Layout and View Modes
  const [currentUserRole, setCurrentRole] = useState<ClubRole>('President');
  const [activeView, setActiveView] = useState<string>('dashboard');
  const [canvasViewMode, setCanvasViewMode] = useState<'3d' | '2d'>('3d');
  const [cameraPreset, setCameraPreset] = useState('overview');
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<ClubRole | 'All'>('All');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Interactive Modals
  const [selectedTask, setSelectedTask] = useState<ClubTask | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isMediaStudioOpen, setIsMediaStudioOpen] = useState(false);
  const [isEventWizardOpen, setIsEventWizardOpen] = useState(false);
  const [isCommandCenterOpen, setIsCommandCenterOpen] = useState(false);
  const [isNotificationCenterOpen, setIsNotificationCenterOpen] = useState(false);

  // Filter tasks for active event
  const currentEventTasks = tasks.filter((t) => t.eventId === activeEvent.id);

  // Global Keyboard Shortcut: ⌘K or Ctrl+K for Command Center
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandCenterOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  // Theme Toggle Effect
  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Nudge task in 3D: Team leads nudge task progress (+25%) and push along X axis
  const handleNudgeTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const nextProgress = Math.min(100, t.progress + 25);
          const nextStatus = nextProgress === 100 ? 'completed' : 'in-progress';
          return {
            ...t,
            progress: nextProgress,
            status: nextStatus,
            position3D: {
              ...t.position3D,
              x: t.position3D.x + 0.4,
              z: t.position3D.z + (Math.random() - 0.5) * 0.2,
            },
            isNudged: true,
          };
        }
        return t;
      })
    );
  };

  const handleSelectTask = (task: ClubTask) => {
    setSelectedTask(task);
    setIsTaskModalOpen(true);
  };

  const handleUpdateTask = (updated: ClubTask) => {
    setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    if (selectedTask?.id === updated.id) {
      setSelectedTask(updated);
    }
  };

  const handleSaveNewEvent = (newEvent: ClubEvent, generatedTasks: ClubTask[]) => {
    setEvents((prev) => [newEvent, ...prev]);
    setActiveEvent(newEvent);
    setTasks((prev) => [...prev, ...generatedTasks]);

    // Create a new stakeholder review dossier for this event
    const newReview: StakeholderReview = {
      id: `rev-${Date.now()}`,
      eventId: newEvent.id,
      eventName: newEvent.name,
      coordinatorStatus: 'pending',
      teacherStatus: 'pending',
      facultyStatus: 'pending',
      overallStatus: 'Need Review',
      aiScore: newEvent.aiReadinessScore || 88,
      budgetEst: newEvent.budgetProposed,
      timelineNote: `Initiated by ${currentUserRole} with ${generatedTasks.length} baseline initiatives.`,
    };
    setReviews((prev) => [newReview, ...prev]);

    // Record Event Journey Log
    const newLog: EventJourneyLog = {
      id: `log-${Date.now()}`,
      eventId: newEvent.id,
      timestamp: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }),
      stageName: 'Stage 1: Event Kickoff',
      actionType: 'created',
      description: `New event "${newEvent.name}" initialized with ${generatedTasks.length} milestones.`,
      actorRole: currentUserRole,
    };
    setJourneyLogs((prev) => [...prev, newLog]);

    // Push notification
    const notif: ClubNotification = {
      id: `notif-${Date.now()}`,
      title: 'New Event Initialized',
      message: `${newEvent.name} was created by ${currentUserRole}.`,
      category: 'announcement',
      read: false,
      timestamp: 'Just now',
      actionTarget: 'canvas',
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  const handleConvertPlanToEvent = (newEvent: ClubEvent, generatedTasks: ClubTask[]) => {
    handleSaveNewEvent(newEvent, generatedTasks);
    setActiveView('canvas');
  };

  const handleSaveMeeting = (newMeeting: MeetingRecord, generatedTasks?: ClubTask[]) => {
    setMeetings((prev) => [newMeeting, ...prev]);
    if (generatedTasks && generatedTasks.length > 0) {
      setTasks((prev) => [...prev, ...generatedTasks]);
    }
    const notif: ClubNotification = {
      id: `notif-${Date.now()}`,
      title: 'Minutes of Meeting Recorded',
      message: `${newMeeting.title} MoM published with ${newMeeting.actionItems.length} action items.`,
      category: 'assignment',
      read: false,
      timestamp: 'Just now',
      actionTarget: 'meeting',
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  const handleSendMessage = (msg: ChatIdeaMessage) => {
    setChatMessages((prev) => [...prev, msg]);
  };

  const handleUpvoteMessage = (id: string) => {
    setChatMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, votes: m.votes + 1 } : m))
    );
  };

  const handleUpdateReview = (updatedReview: StakeholderReview) => {
    setReviews((prev) => prev.map((r) => (r.id === updatedReview.id ? updatedReview : r)));
  };

  const handleBookResource = (booking: ResourceBooking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleUpdateBookingStatus = (bookingId: string, status: 'approved' | 'rejected') => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
  };

  const handleAddBudgetItem = (item: BudgetItem) => {
    setBudgetItems((prev) => [item, ...prev]);
  };

  const handleAddVolunteer = (vol: Volunteer) => {
    setVolunteers((prev) => [vol, ...prev]);
  };

  const handleCheckInVolunteer = (record: AttendanceRecord) => {
    setAttendance((prev) => [record, ...prev]);
    setVolunteers((prev) =>
      prev.map((v) =>
        v.id === record.volunteerId
          ? { ...v, attendanceVerified: true, hoursContributed: v.hoursContributed + 8 }
          : v
      )
    );
  };

  const handleIssueCertificate = (cert: Certificate) => {
    setCertificates((prev) => [cert, ...prev]);
  };

  const handleAddAnnouncement = (ann: LiveAnnouncement) => {
    setAnnouncements((prev) => [ann, ...prev]);
    const notif: ClubNotification = {
      id: `notif-${Date.now()}`,
      title: `Live Broadcast: ${ann.title}`,
      message: ann.message,
      category: 'announcement',
      read: false,
      timestamp: 'Just now',
      actionTarget: 'control_room',
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  const handleAddIncident = (inc: LiveIncident) => {
    setIncidents((prev) => [inc, ...prev]);
  };

  const handleResolveIncident = (incidentId: string) => {
    setIncidents((prev) =>
      prev.map((i) => (i.id === incidentId ? { ...i, status: 'resolved' as const } : i))
    );
  };

  const handleAddCollaboration = (collab: CollaborationRequest) => {
    setCollaborations((prev) => [collab, ...prev]);
  };

  const handleAddVaultRecord = (record: VaultRecord) => {
    setVaultRecords((prev) => [record, ...prev]);
  };

  const handleMarkNotifAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllNotifsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleClearNotifs = () => {
    setNotifications([]);
  };

  // Role-Specific Quick Actions Routing
  const handleSelectQuickAction = (key: string) => {
    switch (key) {
      case 'approve-event':
      case 'final-vision':
        setActiveView('stakeholder');
        break;
      case 'budget-review':
      case 'budget-updates':
        setActiveView('budget');
        break;
      case 'logo-helper':
      case 'contrast-analysis':
      case 'poster-variations':
        setActiveView('design');
        break;
      case 'draft-review':
      case 'publication-queue':
      case 'content-calendar':
        setActiveView('writer');
        break;
      case 'meeting-notes':
        setActiveView('meeting');
        break;
      case 'document-approval':
        setActiveView('vault');
        break;
      case 'student-volunteers':
        setActiveView('volunteers');
        break;
      case 'venue-booking':
      case 'resource-allocation':
      case 'vendor-coord':
        setActiveView('resources');
        break;
      case 'logistics-tracker':
        setActiveView('control_room');
        break;
      case 'shoot-brief':
      case 'asset-upload':
        setIsMediaStudioOpen(true);
        break;
      case 'team-checkin':
        setActiveView('dashboard');
        break;
      default:
        setActiveView('canvas');
        break;
    }
  };

  const handleCreateNewTask = () => {
    const newTask: ClubTask = {
      id: `task-${Date.now()}`,
      eventId: activeEvent.id,
      title: 'New Event Initiative',
      description: 'Defined by club core team during collaborative planning session.',
      assigneeRole: currentUserRole,
      assigneeName: 'Active Team Lead',
      status: 'todo',
      priority: 'high',
      stageIndex: activeEvent.currentStage || 1,
      progress: 0,
      position3D: { x: (Math.random() - 0.5) * 6, y: 1.2, z: (Math.random() - 0.5) * 2 },
      tags: ['Initiative'],
      dueDate: activeEvent.date,
    };
    setTasks((prev) => [...prev, newTask]);
    handleSelectTask(newTask);
  };

  const unreadNotificationCount = notifications.filter((n) => !n.read).length;

  return (
    <div
      className={`flex flex-col w-screen h-screen overflow-hidden font-sans antialiased transition-colors duration-300 ${
        theme === 'dark' ? 'bg-[#130822] text-white' : 'bg-[#F4F1FA] text-[#1E0F36]'
      }`}
    >
      {/* Top Main Navigation Header */}
      <Header
        currentEvent={activeEvent}
        events={events}
        onSelectEvent={setActiveEvent}
        currentUserRole={currentUserRole}
        onSelectRole={setCurrentRole}
        teamMembers={teamMembers}
        activeView={activeView}
        onSelectView={setActiveView}
        onOpenChat={() => setIsChatOpen(true)}
        onOpenMediaStudio={() => setIsMediaStudioOpen(true)}
        onOpenEventWizard={() => setIsEventWizardOpen(true)}
        onOpenCommandCenter={() => setIsCommandCenterOpen(true)}
        onOpenNotifications={() => setIsNotificationCenterOpen(true)}
        unreadNotificationCount={unreadNotificationCount}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Role-Specific Quick Actions Toolbar */}
      <RoleQuickActions
        currentUserRole={currentUserRole}
        onSelectAction={handleSelectQuickAction}
      />

      {/* Main Workspace Body */}
      <main className="relative flex-1 w-full h-full overflow-hidden">
        {/* Module 1: Executive Dashboard */}
        {activeView === 'dashboard' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <ExecutiveDashboard
              events={events}
              tasks={tasks}
              teamMembers={teamMembers}
              reviews={reviews}
              vaultRecords={vaultRecords}
              currentUserRole={currentUserRole}
              onNavigate={setActiveView}
              onSelectTask={handleSelectTask}
              onSelectEvent={setActiveEvent}
              onOpenEventWizard={() => setIsEventWizardOpen(true)}
            />
          </div>
        )}

        {/* Module 2: 8D Spatial 3D Canvas & 2D Multiview Workflow */}
        {activeView === 'canvas' && (
          <>
            {canvasViewMode === '3d' ? (
              <HolographicCanvas
                tasks={currentEventTasks}
                teamMembers={teamMembers}
                selectedTaskId={selectedTask?.id || null}
                onSelectTask={handleSelectTask}
                onNudgeTask={handleNudgeTask}
                cameraPreset={cameraPreset}
              />
            ) : (
              <Workflow2DFallback
                tasks={currentEventTasks}
                onSelectTask={handleSelectTask}
                onNudgeTask={handleNudgeTask}
                selectedRoleFilter={selectedRoleFilter}
                currentUserRole={currentUserRole}
              />
            )}

            {/* Collapsible Bottom Control Dock */}
            <CanvasControlsDock
              currentPreset={cameraPreset}
              onSelectPreset={setCameraPreset}
              viewMode={canvasViewMode}
              onToggleViewMode={setCanvasViewMode}
              onOpenCreateTask={handleCreateNewTask}
              selectedRoleFilter={selectedRoleFilter}
              onSelectRoleFilter={setSelectedRoleFilter}
            />
          </>
        )}

        {/* Module 6: AI Event Planner */}
        {activeView === 'planner' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <AIEventPlanner onConvertPlanToEvent={handleConvertPlanToEvent} />
          </div>
        )}

        {/* Module 7: AI Creative Studio */}
        {activeView === 'design' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <AIDesignAssistant />
          </div>
        )}

        {/* Module 8: AI Writer Co-Pilot */}
        {activeView === 'writer' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <AIWriterCopilot />
          </div>
        )}

        {/* Module 9: AI Meeting Assistant */}
        {activeView === 'meeting' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <AIMeetingAssistant
              meetings={meetings}
              onSaveMeeting={handleSaveMeeting}
              activeEventId={activeEvent.id}
            />
          </div>
        )}

        {/* Module 13: Club Knowledge AI */}
        {activeView === 'knowledge' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <ClubKnowledgeAI vaultRecords={vaultRecords} />
          </div>
        )}

        {/* Module 10: Stakeholder Approval Gateway */}
        {activeView === 'stakeholder' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <StakeholderGateway
              reviews={reviews}
              onUpdateReview={handleUpdateReview}
              currentUserRole={currentUserRole}
              events={events}
            />
          </div>
        )}

        {/* Module 11: Collaborative Ideas Chat Board */}
        {activeView === 'chat' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <CollaborativeChatBoard
              messages={chatMessages}
              onSendMessage={handleSendMessage}
              onUpvoteMessage={handleUpvoteMessage}
              currentUserRole={currentUserRole}
              currentUserName="You"
            />
          </div>
        )}

        {/* Module 15: Live Event Control Room */}
        {activeView === 'control_room' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <LiveControlRoom
              activeEvent={activeEvent}
              tasks={currentEventTasks}
              volunteers={volunteers}
              announcements={announcements}
              incidents={incidents}
              onAddAnnouncement={handleAddAnnouncement}
              onAddIncident={handleAddIncident}
              onResolveIncident={handleResolveIncident}
              currentUserRole={currentUserRole}
            />
          </div>
        )}

        {/* Module 16: Resource and Venue Management */}
        {activeView === 'resources' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <ResourceManagement
              resources={resources}
              bookings={bookings}
              onBookResource={handleBookResource}
              onUpdateBookingStatus={handleUpdateBookingStatus}
              currentUserRole={currentUserRole}
            />
          </div>
        )}

        {/* Module 17: Budget and Finance Management */}
        {activeView === 'budget' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <BudgetManagement
              budgetItems={budgetItems}
              activeEvent={activeEvent}
              onAddBudgetItem={handleAddBudgetItem}
            />
          </div>
        )}

        {/* Module 18 & 19: Volunteer Management & Digital Passport */}
        {activeView === 'volunteers' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <VolunteerManagement
              volunteers={volunteers}
              attendance={attendance}
              certificates={certificates}
              activeEvent={activeEvent}
              onAddVolunteer={handleAddVolunteer}
              onCheckInVolunteer={handleCheckInVolunteer}
              onIssueCertificate={handleIssueCertificate}
            />
          </div>
        )}

        {/* Module 12: Club Memory Vault */}
        {activeView === 'vault' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <ClubMemoryVault
              records={vaultRecords}
              onAddRecord={handleAddVaultRecord}
              onOpenKnowledgeAI={() => setActiveView('knowledge')}
            />
          </div>
        )}

        {/* Module 14: Club Digital Twin */}
        {activeView === 'twin' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <ClubDigitalTwin
              events={events}
              tasks={tasks}
              teamMembers={teamMembers}
            />
          </div>
        )}

        {/* Module 22: Event Replay */}
        {activeView === 'replay' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <EventReplay
              journeyLogs={journeyLogs}
              activeEvent={activeEvent}
            />
          </div>
        )}

        {/* Module 20 & 23: Leadership Handover & Inter-Club Collab */}
        {activeView === 'handover' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <HandoverAndCollab
              handover={handover}
              collaborations={collaborations}
              onAddCollaboration={handleAddCollaboration}
              currentUserRole={currentUserRole}
            />
          </div>
        )}

        {/* Module 24: Public Club Portal */}
        {activeView === 'portal' && (
          <div className="w-full h-full overflow-y-auto p-4 lg:p-6">
            <PublicClubPortal
              events={events}
              onOpenRegister={() => setActiveView('volunteers')}
            />
          </div>
        )}
      </main>

      {/* Persistent Floating Global AI Widget */}
      <GlobalAIFloatingWidget
        currentUserRole={currentUserRole}
        activeEventName={activeEvent.name}
        onOpenFullChat={() => setIsChatOpen(true)}
        onOpenMediaStudio={() => setIsMediaStudioOpen(true)}
        onNavigate={setActiveView}
      />

      {/* Global Universal Command Center Palette (⌘K) */}
      <CommandCenterModal
        isOpen={isCommandCenterOpen}
        onClose={() => setIsCommandCenterOpen(false)}
        onNavigate={setActiveView}
        events={events}
        tasks={tasks}
        teamMembers={teamMembers}
      />

      {/* Notification Center Flyout Drawer */}
      <NotificationCenterModal
        isOpen={isNotificationCenterOpen}
        onClose={() => setIsNotificationCenterOpen(false)}
        notifications={notifications}
        onMarkAsRead={handleMarkNotifAsRead}
        onMarkAllAsRead={handleMarkAllNotifsAsRead}
        onClearNotifications={handleClearNotifs}
        onNavigate={setActiveView}
      />

      {/* Task Detail Inspector Modal */}
      <TaskDetailModal
        task={selectedTask}
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onUpdateTask={handleUpdateTask}
        onNudgeTask={handleNudgeTask}
        currentUserRole={currentUserRole}
      />

      {/* Multi-Turn AI Advisor Modal */}
      <GeminiChatbotModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        currentUserRole={currentUserRole}
      />

      {/* Media Studio Modal (Nano Banana 3 Images & Omni Flash Videos) */}
      <MediaStudioModal
        isOpen={isMediaStudioOpen}
        onClose={() => setIsMediaStudioOpen(false)}
      />

      {/* 7-Stage Event Wizard Modal */}
      <EventWizardModal
        isOpen={isEventWizardOpen}
        onClose={() => setIsEventWizardOpen(false)}
        onSaveEvent={handleSaveNewEvent}
        currentUserRole={currentUserRole}
      />
    </div>
  );
}
