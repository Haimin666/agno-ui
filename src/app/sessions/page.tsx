'use client';

import { useState, useMemo } from 'react';
import PageContainer from '@/components/PageContainer';
import DataTable from '@/components/ui/DataTable';
import Tabs from '@/components/ui/Tabs';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import EmptyState from '@/components/ui/EmptyState';
import Spinner from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';

interface Session {
  id: string;
  name: string;
  status: 'active' | 'completed' | 'failed';
  createdAt: string;
  duration: string;
  messages: number;
  agent: string;
  [key: string]: unknown;
}

const mockSessions: Session[] = [
  {
    id: '1',
    name: 'Customer Support Session',
    status: 'active',
    createdAt: '2024-03-15 10:30 AM',
    duration: '15m',
    messages: 24,
    agent: 'Support Agent',
  },
  {
    id: '2',
    name: 'Data Analysis Task',
    status: 'completed',
    createdAt: '2024-03-15 09:15 AM',
    duration: '32m',
    messages: 45,
    agent: 'Data Analyst',
  },
  {
    id: '3',
    name: 'Code Review Session',
    status: 'completed',
    createdAt: '2024-03-14 04:45 PM',
    duration: '28m',
    messages: 38,
    agent: 'Code Reviewer',
  },
  {
    id: '4',
    name: 'Research Query',
    status: 'failed',
    createdAt: '2024-03-14 02:20 PM',
    duration: '5m',
    messages: 8,
    agent: 'Research Agent',
  },
  {
    id: '5',
    name: 'Sales Inquiry',
    status: 'active',
    createdAt: '2024-03-15 11:00 AM',
    duration: '8m',
    messages: 12,
    agent: 'Sales Agent',
  },
];

const tabs = [
  { id: 'all', label: 'All', count: mockSessions.length },
  { id: 'active', label: 'Active', count: mockSessions.filter(s => s.status === 'active').length },
  { id: 'completed', label: 'Completed', count: mockSessions.filter(s => s.status === 'completed').length },
  { id: 'failed', label: 'Failed', count: mockSessions.filter(s => s.status === 'failed').length },
];

const statusVariant: Record<Session['status'], 'success' | 'warning' | 'error'> = {
  active: 'success',
  completed: 'warning',
  failed: 'error',
};

const statusLabel: Record<Session['status'], string> = {
  active: 'Active',
  completed: 'Completed',
  failed: 'Failed',
};

export default function SessionsPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteTargets, setDeleteTargets] = useState<string[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { toast } = useToast();

  const filteredSessions = useMemo(() => {
    return mockSessions.filter((session) => {
      const matchesTab = activeTab === 'all' || session.status === activeTab;
      const matchesSearch = session.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      toast('Sessions refreshed', 'success');
    }, 1000);
  };

  const handleExport = (keys: string[]) => {
    toast(`Exported ${keys.length} session(s)`, 'success');
  };

  const handleDeleteClick = (keys: string[]) => {
    setDeleteTargets(keys);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    toast(`Deleted ${deleteTargets.length} session(s)`, 'success');
    setSelectedKeys([]);
    setDeleteTargets([]);
    setDeleteDialogOpen(false);
  };

  const columns = [
    {
      key: 'name',
      header: 'Name',
      sortable: true,
      render: (item: Session) => (
        <span className="font-medium">{item.name}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (item: Session) => (
        <Badge variant={statusVariant[item.status]} dot>
          {statusLabel[item.status]}
        </Badge>
      ),
    },
    {
      key: 'createdAt',
      header: 'Created',
      sortable: true,
      render: (item: Session) => (
        <span className="text-[#a1a1aa]">{item.createdAt}</span>
      ),
    },
    {
      key: 'duration',
      header: 'Duration',
      render: (item: Session) => (
        <span className="text-[#a1a1aa]">{item.duration}</span>
      ),
    },
    {
      key: 'messages',
      header: 'Messages',
      sortable: true,
      render: (item: Session) => (
        <span className="text-[#a1a1aa]">{item.messages}</span>
      ),
    },
    {
      key: 'agent',
      header: 'Agent',
      render: (item: Session) => (
        <span className="text-[#a1a1aa]">{item.agent}</span>
      ),
    },
  ];

  return (
    <PageContainer>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-medium">Sessions</h1>
            <span className="text-[#a1a1aa] text-sm">
              {mockSessions.length} total
            </span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Search sessions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-[#FF4017] w-64 placeholder:text-[#a1a1aa]"
            />
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="bg-white/10 text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-white/15 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {isRefreshing ? (
                <>
                  <Spinner size="sm" />
                  <span>LOADING...</span>
                </>
              ) : (
                'REFRESH'
              )}
            </button>
          </div>
        </div>

        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        <div className="flex-1 overflow-auto">
          {filteredSessions.length === 0 ? (
            <EmptyState
              title="No sessions found"
              description={searchQuery ? "Try adjusting your search query" : "No sessions in this category"}
            />
          ) : (
            <DataTable
              columns={columns}
              data={filteredSessions}
              selectable
              onRowClick={setSelectedSession}
              keyExtractor={(item) => item.id}
              selectedKeys={selectedKeys}
              onSelectionChange={setSelectedKeys}
              batchActions={[
                { label: 'Export', onClick: handleExport },
                { label: 'Delete', onClick: handleDeleteClick, variant: 'danger' },
              ]}
            />
          )}
        </div>
      </div>

      <Modal
        open={!!selectedSession}
        onClose={() => setSelectedSession(null)}
        title="Session Details"
        size="lg"
      >
        {selectedSession && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-[#a1a1aa] block mb-1">Name</label>
                <p className="text-sm">{selectedSession.name}</p>
              </div>
              <div>
                <label className="text-xs text-[#a1a1aa] block mb-1">Status</label>
                <Badge variant={statusVariant[selectedSession.status]} dot>
                  {statusLabel[selectedSession.status]}
                </Badge>
              </div>
              <div>
                <label className="text-xs text-[#a1a1aa] block mb-1">Created</label>
                <p className="text-sm">{selectedSession.createdAt}</p>
              </div>
              <div>
                <label className="text-xs text-[#a1a1aa] block mb-1">Duration</label>
                <p className="text-sm">{selectedSession.duration}</p>
              </div>
              <div>
                <label className="text-xs text-[#a1a1aa] block mb-1">Messages</label>
                <p className="text-sm">{selectedSession.messages}</p>
              </div>
              <div>
                <label className="text-xs text-[#a1a1aa] block mb-1">Agent</label>
                <p className="text-sm">{selectedSession.agent}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Sessions"
        message={`Are you sure you want to delete ${deleteTargets.length} session(s)? This action cannot be undone.`}
        danger
      />
    </PageContainer>
  );
}
