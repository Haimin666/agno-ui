'use client';

import { useState } from 'react';
import PageContainer from '@/components/PageContainer';
import Modal from '@/components/ui/Modal';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import Badge from '@/components/ui/Badge';
import Select from '@/components/ui/Select';
import EmptyState from '@/components/ui/EmptyState';
import { useToast } from '@/components/ui/Toast';

interface Agent {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'draft';
  version: number;
  model: string;
  tools: string[];
}

const modelOptions = [
  { label: 'GPT-4', value: 'gpt-4' },
  { label: 'GPT-4 Turbo', value: 'gpt-4-turbo' },
  { label: 'GPT-3.5 Turbo', value: 'gpt-3.5-turbo' },
  { label: 'Claude 3 Opus', value: 'claude-3-opus' },
  { label: 'Claude 3 Sonnet', value: 'claude-3-sonnet' },
];

const initialAgents: Agent[] = [
  {
    id: '1',
    name: 'Customer Support Agent',
    description: 'Handles customer inquiries and provides support',
    status: 'active',
    version: 5,
    model: 'gpt-4',
    tools: ['search', 'email', 'crm'],
  },
  {
    id: '2',
    name: 'Data Analysis Agent',
    description: 'Analyzes data and generates insights',
    status: 'active',
    version: 3,
    model: 'gpt-4',
    tools: ['sql', 'python', 'charts'],
  },
  {
    id: '3',
    name: 'Code Review Agent',
    description: 'Reviews code and provides suggestions',
    status: 'draft',
    version: 1,
    model: 'gpt-4',
    tools: ['git', 'linter'],
  },
  {
    id: '4',
    name: 'Research Agent',
    description: 'Conducts research and summarizes findings',
    status: 'active',
    version: 2,
    model: 'gpt-4',
    tools: ['web-search', 'pdf-reader'],
  },
  {
    id: '5',
    name: 'Sales Agent',
    description: 'Manages sales inquiries and lead generation',
    status: 'active',
    version: 4,
    model: 'gpt-4',
    tools: ['crm', 'email', 'calendar'],
  },
  {
    id: '6',
    name: 'Content Writer',
    description: 'Creates content for marketing and documentation',
    status: 'draft',
    version: 1,
    model: 'gpt-4',
    tools: ['web-search', 'grammar'],
  },
];

export default function AgentsPage() {
  const { toast } = useToast();
  const [agents, setAgents] = useState<Agent[]>(initialAgents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [agentToDelete, setAgentToDelete] = useState<Agent | null>(null);

  const [editForm, setEditForm] = useState({ name: '', description: '', model: '' });
  const [createForm, setCreateForm] = useState({ name: '', description: '', model: 'gpt-4' });

  const filteredAgents = agents.filter(
    (agent) =>
      agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      agent.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleViewDetail = (agent: Agent) => {
    setSelectedAgent(agent);
    setIsDetailModalOpen(true);
  };

  const handleEdit = (agent: Agent, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedAgent(agent);
    setEditForm({ name: agent.name, description: agent.description, model: agent.model });
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    if (!selectedAgent) return;
    setAgents(agents.map(a => a.id === selectedAgent.id ? { ...a, ...editForm } : a));
    setIsEditModalOpen(false);
    toast('Agent updated successfully', 'success');
  };

  const handleDelete = (agent: Agent, e: React.MouseEvent) => {
    e.stopPropagation();
    setAgentToDelete(agent);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!agentToDelete) return;
    setAgents(agents.filter(a => a.id !== agentToDelete.id));
    setIsDeleteDialogOpen(false);
    setAgentToDelete(null);
    toast('Agent deleted', 'success');
  };

  const handleCreate = () => {
    const newAgent: Agent = {
      id: Date.now().toString(),
      name: createForm.name,
      description: createForm.description,
      status: 'draft',
      version: 1,
      model: createForm.model,
      tools: [],
    };
    setAgents([...agents, newAgent]);
    setIsCreateModalOpen(false);
    setCreateForm({ name: '', description: '', model: 'gpt-4' });
    toast('Agent created', 'success');
  };

  return (
    <PageContainer>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-medium">Agents</h1>
            <span className="text-muted text-sm">
              {agents.length} total
            </span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Search agents..."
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
              NEW AGENT
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {filteredAgents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredAgents.map((agent) => (
                <div
                  key={agent.id}
                  onClick={() => handleViewDetail(agent)}
                  className="flex flex-col gap-4 rounded-lg border border-border p-4 transition-colors hover:border-primary/50 cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-brand flex items-center justify-center">
                        <svg viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
                          <rect x="0.5" width="24" height="24" rx="6" fill="#FF4017" />
                          <path d="M12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6Z" stroke="#FAFAFA" strokeWidth="1.5" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-medium">{agent.name}</h3>
                        <p className="text-sm text-muted">{agent.model}</p>
                      </div>
                    </div>
                    <Badge variant={agent.status === 'active' ? 'success' : 'default'} dot>
                      {agent.status === 'active' ? 'Active' : 'Draft'}
                    </Badge>
                  </div>

                  <p className="text-sm text-muted line-clamp-2">
                    {agent.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {agent.tools.map((tool) => (
                      <span key={tool} className="text-xs bg-accent px-2 py-0.5 rounded text-muted">
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
                    <span className="text-xs text-muted">
                      Version {agent.version}
                    </span>
                    <div className="flex gap-2">
                      <button className="text-xs border border-border px-3 py-1 rounded hover:bg-accent transition-colors">
                        CHAT
                      </button>
                      <button
                        onClick={(e) => handleEdit(agent, e)}
                        className="text-xs bg-accent px-3 py-1 rounded hover:bg-accent/80 transition-colors"
                      >
                        EDIT
                      </button>
                      <button
                        onClick={(e) => handleDelete(agent, e)}
                        className="text-xs text-red-400 hover:text-red-300 px-2 py-1 rounded hover:bg-red-500/10 transition-colors"
                      >
                        DELETE
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No agents found"
              description={searchQuery ? "Try adjusting your search query" : "Create your first agent to get started"}
              action={
                !searchQuery && (
                  <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/80 transition-colors"
                  >
                    Create Agent
                  </button>
                )
              }
            />
          )}
        </div>
      </div>

      {/* Detail Modal */}
      <Modal open={isDetailModalOpen} onClose={() => setIsDetailModalOpen(false)} title="Agent Details" size="lg">
        {selectedAgent && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-brand flex items-center justify-center">
                <svg viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
                  <rect x="0.5" width="24" height="24" rx="6" fill="#FF4017" />
                  <path d="M12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6Z" stroke="#FAFAFA" strokeWidth="1.5" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-medium">{selectedAgent.name}</h3>
                <Badge variant={selectedAgent.status === 'active' ? 'success' : 'default'} dot>
                  {selectedAgent.status === 'active' ? 'Active' : 'Draft'}
                </Badge>
              </div>
            </div>

            <div>
              <label className="text-xs text-muted block mb-1">Description</label>
              <p className="text-sm">{selectedAgent.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted block mb-1">Model</label>
                <p className="text-sm">{selectedAgent.model}</p>
              </div>
              <div>
                <label className="text-xs text-muted block mb-1">Version</label>
                <p className="text-sm">{selectedAgent.version}</p>
              </div>
            </div>

            <div>
              <label className="text-xs text-muted block mb-2">Tools</label>
              <div className="flex flex-wrap gap-2">
                {selectedAgent.tools.map((tool) => (
                  <span key={tool} className="text-xs bg-accent px-2 py-1 rounded text-muted">
                    {tool}
                  </span>
                ))}
                {selectedAgent.tools.length === 0 && (
                  <p className="text-xs text-muted">No tools configured</p>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-border">
              <button
                onClick={() => {
                  setIsDetailModalOpen(false);
                  handleEdit(selectedAgent, new MouseEvent('click') as any);
                }}
                className="bg-accent px-4 py-2 rounded-md text-sm hover:bg-accent/80 transition-colors"
              >
                Edit
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Modal */}
      <Modal open={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Agent">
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
          <div>
            <label className="text-xs text-muted block mb-1">Model</label>
            <Select
              options={modelOptions}
              value={editForm.model}
              onChange={(value) => setEditForm({ ...editForm, model: value })}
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
      <Modal open={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Create New Agent">
        <div className="space-y-4">
          <div>
            <label className="text-xs text-muted block mb-1">Name</label>
            <input
              type="text"
              value={createForm.name}
              onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
              placeholder="Enter agent name"
              className="w-full bg-[#111] border border-white/10 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div>
            <label className="text-xs text-muted block mb-1">Description</label>
            <textarea
              value={createForm.description}
              onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })}
              placeholder="Enter agent description"
              rows={3}
              className="w-full bg-[#111] border border-white/10 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
            />
          </div>
          <div>
            <label className="text-xs text-muted block mb-1">Model</label>
            <Select
              options={modelOptions}
              value={createForm.model}
              onChange={(value) => setCreateForm({ ...createForm, model: value })}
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
              Create Agent
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirm Dialog */}
      <ConfirmDialog
        open={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Agent"
        message={`Are you sure you want to delete "${agentToDelete?.name}"? This action cannot be undone.`}
        danger
      />
    </PageContainer>
  );
}
