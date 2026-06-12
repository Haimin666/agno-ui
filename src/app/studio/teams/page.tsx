'use client';

import { useState } from 'react';
import PageContainer from '@/components/PageContainer';
import Modal from '@/components/ui/Modal';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import { useToast } from '@/components/ui/Toast';

interface Team {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'draft';
  version: number;
  agents: string[];
}

const availableAgents = [
  'Data Analyst', 'ML Engineer', 'Support Agent', 'Onboarding Specialist',
  'Sales Agent', 'Lead Qualifier', 'Process Agent', 'Automation Specialist',
  'Content Writer', 'Editor', 'Security Auditor', 'Compliance Checker',
  'Deploy Agent', 'Monitor Agent', 'Research Agent', 'Data Collector',
];

const initialTeams: Team[] = [
  {
    id: '1',
    name: 'Data Science Team',
    description: 'Analytics and machine learning',
    status: 'active',
    version: 3,
    agents: ['Data Analyst', 'ML Engineer'],
  },
  {
    id: '2',
    name: 'Customer Success Team',
    description: 'Client support and onboarding',
    status: 'active',
    version: 1,
    agents: ['Support Agent', 'Onboarding Specialist'],
  },
  {
    id: '3',
    name: 'Sales Team',
    description: 'Revenue and business development',
    status: 'draft',
    version: 0,
    agents: ['Sales Agent', 'Lead Qualifier'],
  },
  {
    id: '4',
    name: 'Operations Team',
    description: 'Process optimization and efficiency',
    status: 'active',
    version: 2,
    agents: ['Process Agent', 'Automation Specialist'],
  },
  {
    id: '5',
    name: 'Content Team',
    description: 'Content creation and strategy',
    status: 'active',
    version: 5,
    agents: ['Content Writer', 'Editor'],
  },
  {
    id: '6',
    name: 'Security Team',
    description: 'Security audits and compliance',
    status: 'active',
    version: 1,
    agents: ['Security Auditor', 'Compliance Checker'],
  },
  {
    id: '7',
    name: 'DevOps Team',
    description: 'Infrastructure and deployment automation',
    status: 'active',
    version: 3,
    agents: ['Deploy Agent', 'Monitor Agent'],
  },
  {
    id: '8',
    name: 'Research Team',
    description: 'Innovation and R&D initiatives',
    status: 'draft',
    version: 0,
    agents: ['Research Agent', 'Data Collector'],
  },
];

export default function TeamsPage() {
  const { toast } = useToast();
  const [teams, setTeams] = useState<Team[]>(initialTeams);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isMembersModalOpen, setIsMembersModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [teamToDelete, setTeamToDelete] = useState<Team | null>(null);

  const [editForm, setEditForm] = useState({ name: '', description: '' });
  const [createForm, setCreateForm] = useState({ name: '', description: '' });

  const filteredTeams = teams.filter(
    (team) =>
      team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      team.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (team: Team, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedTeam(team);
    setEditForm({ name: team.name, description: team.description });
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    if (!selectedTeam) return;
    setTeams(teams.map(t => t.id === selectedTeam.id ? { ...t, ...editForm } : t));
    setIsEditModalOpen(false);
    toast('Team updated successfully', 'success');
  };

  const handleManageMembers = (team: Team, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedTeam(team);
    setIsMembersModalOpen(true);
  };

  const handleToggleMember = (agent: string) => {
    if (!selectedTeam) return;
    const hasAgent = selectedTeam.agents.includes(agent);
    const updatedAgents = hasAgent
      ? selectedTeam.agents.filter(a => a !== agent)
      : [...selectedTeam.agents, agent];
    const updatedTeam = { ...selectedTeam, agents: updatedAgents };
    setSelectedTeam(updatedTeam);
    setTeams(teams.map(t => t.id === updatedTeam.id ? updatedTeam : t));
  };

  const handleDelete = (team: Team, e: React.MouseEvent) => {
    e.stopPropagation();
    setTeamToDelete(team);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!teamToDelete) return;
    setTeams(teams.filter(t => t.id !== teamToDelete.id));
    setIsDeleteDialogOpen(false);
    setTeamToDelete(null);
    toast('Team deleted', 'success');
  };

  const handleCreate = () => {
    const newTeam: Team = {
      id: Date.now().toString(),
      name: createForm.name,
      description: createForm.description,
      status: 'draft',
      version: 0,
      agents: [],
    };
    setTeams([...teams, newTeam]);
    setIsCreateModalOpen(false);
    setCreateForm({ name: '', description: '' });
    toast('Team created', 'success');
  };

  return (
    <PageContainer>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-medium">Teams</h1>
            <span className="text-muted text-sm">
              {teams.length} total
            </span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Search teams..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-accent border border-border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary w-64"
            />
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="bg-primary text-primary-foreground px-4 py-1.5 rounded-md text-sm font-medium hover:bg-primary/80 transition-colors flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M12 5v14"></path>
                <path d="M5 12h14"></path>
              </svg>
              NEW TEAM
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {filteredTeams.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredTeams.map((team) => (
                <div
                  key={team.id}
                  className="flex flex-col gap-4 rounded-lg border border-border p-4 transition-colors hover:border-primary/50"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-brand flex items-center justify-center">
                        <svg viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                          <rect x="0.5" width="24" height="24" rx="6" fill="#FF4017" />
                          <path d="M6.5 8.66667V7.33333C6.5 6.6 7.1 6 7.83333 6H9.16667M15.8333 6H17.1667C17.9 6 18.5 6.6 18.5 7.33333V8.66667M18.5 15.3333V16.6667C18.5 17.4 17.9 18 17.1667 18H15.8333M9.16667 18H7.83333C7.1 18 6.5 17.4 6.5 16.6667V15.3333M9.83333 8.66667H13.1667C13.5349 8.66667 13.8333 8.96514 13.8333 9.33333V11.3333C13.8333 11.7015 13.5349 12 13.1667 12H9.83333C9.46514 12 9.16667 11.7015 9.16667 11.3333V9.33333C9.16667 8.96514 9.46514 8.66667 9.83333 8.66667ZM11.8333 12H15.1667C15.5349 12 15.8333 12.2985 15.8333 12.6667V14.6667C15.8333 15.0349 15.5349 15.3333 15.1667 15.3333H11.8333C11.4651 15.3333 11.1667 15.0349 11.1667 14.6667V12.6667C11.1667 12.2985 11.4651 12 11.8333 12Z" stroke="#FAFAFA" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-medium">{team.name}</h3>
                        <Badge variant={team.status === 'active' ? 'success' : 'default'} dot>
                          {team.status === 'active' ? 'Active' : 'Draft'}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-muted line-clamp-2">{team.description}</p>

                  <div className="flex flex-col gap-1">
                    {team.status === 'active' ? (
                      <>
                        <span className="text-xs text-muted">Current Version</span>
                        <p className="text-sm text-muted">{team.version}</p>
                      </>
                    ) : (
                      <>
                        <span className="text-xs text-muted">Draft</span>
                        <p className="text-sm text-muted">this team is not published yet</p>
                      </>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {team.agents.slice(0, 3).map((agent) => (
                      <span key={agent} className="text-xs bg-accent px-2 py-0.5 rounded text-muted">
                        {agent}
                      </span>
                    ))}
                    {team.agents.length > 3 && (
                      <span className="text-xs bg-accent px-2 py-0.5 rounded text-muted">
                        +{team.agents.length - 3}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex gap-2">
                      <button className="text-xs border border-border px-3 py-1 rounded hover:bg-accent transition-colors">
                        CHAT
                      </button>
                      <button
                        onClick={(e) => handleEdit(team, e)}
                        className="text-xs bg-accent px-3 py-1 rounded hover:bg-accent/80 transition-colors"
                      >
                        EDIT
                      </button>
                      <button
                        onClick={(e) => handleManageMembers(team, e)}
                        className="text-xs border border-primary/50 text-primary px-3 py-1 rounded hover:bg-primary/10 transition-colors"
                      >
                        MEMBERS
                      </button>
                    </div>
                    <button
                      onClick={(e) => handleDelete(team, e)}
                      className="text-xs text-red-400 hover:text-red-300 px-2 py-1 rounded hover:bg-red-500/10 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <path d="M3 6h18"></path>
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No teams found"
              description={searchQuery ? "Try adjusting your search query" : "Create your first team to get started"}
              action={
                !searchQuery && (
                  <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/80 transition-colors"
                  >
                    Create Team
                  </button>
                )
              }
            />
          )}
        </div>
      </div>

      {/* Edit Modal */}
      <Modal open={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Team">
        <div className="space-y-4">
          <div>
            <label className="text-xs text-muted block mb-1">Name</label>
            <input
              type="text"
              value={editForm.name}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              className="w-full bg-[#111] border border-white/10 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-xs text-muted block mb-1">Description</label>
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              rows={3}
              className="w-full bg-[#111] border border-white/10 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="border border-border px-4 py-2 rounded-md text-sm hover:bg-accent transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveEdit}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/80 transition-colors"
            >
              Save Changes
            </button>
          </div>
        </div>
      </Modal>

      {/* Create Modal */}
      <Modal open={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create New Team">
        <div className="space-y-4">
          <div>
            <label className="text-xs text-muted block mb-1">Name</label>
            <input
              type="text"
              value={createForm.name}
              onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
              placeholder="Enter team name"
              className="w-full bg-[#111] border border-white/10 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-xs text-muted block mb-1">Description</label>
            <textarea
              value={createForm.description}
              onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })}
              placeholder="Enter team description"
              rows={3}
              className="w-full bg-[#111] border border-white/10 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <button
              onClick={() => setIsCreateModalOpen(false)}
              className="border border-border px-4 py-2 rounded-md text-sm hover:bg-accent transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleCreate}
              disabled={!createForm.name}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create Team
            </button>
          </div>
        </div>
      </Modal>

      {/* Members Modal */}
      <Modal open={isMembersModalOpen} onClose={() => setIsMembersModalOpen(false)} title={`Manage Members - ${selectedTeam?.name}`} size="lg">
        {selectedTeam && (
          <div className="space-y-4">
            <div>
              <label className="text-xs text-muted block mb-2">Current Members ({selectedTeam.agents.length})</label>
              {selectedTeam.agents.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {selectedTeam.agents.map((agent) => (
                    <span key={agent} className="inline-flex items-center gap-1 text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                      {agent}
                      <button
                        onClick={() => handleToggleMember(agent)}
                        className="ml-1 hover:text-white transition-colors"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-muted">No members added yet</p>
              )}
            </div>

            <div className="border-t border-border pt-4">
              <label className="text-xs text-muted block mb-2">Available Agents</label>
              <div className="grid grid-cols-2 gap-2 max-h-60 overflow-auto">
                {availableAgents.map((agent) => {
                  const isSelected = selectedTeam.agents.includes(agent);
                  return (
                    <button
                      key={agent}
                      onClick={() => handleToggleMember(agent)}
                      className={`flex items-center gap-2 p-2 rounded text-sm text-left transition-colors ${
                        isSelected
                          ? 'bg-primary/20 text-primary border border-primary/50'
                          : 'bg-accent hover:bg-accent/80 text-muted'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-primary' : 'bg-muted/50'}`} />
                      {agent}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-border">
              <button
                onClick={() => setIsMembersModalOpen(false)}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/80 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete Confirm Dialog */}
      <ConfirmDialog
        open={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Team"
        message={`Are you sure you want to delete "${teamToDelete?.name}"? This action cannot be undone.`}
        danger
      />
    </PageContainer>
  );
}
