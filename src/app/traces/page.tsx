'use client';

import { useState, useMemo } from 'react';
import PageContainer from '@/components/PageContainer';
import DataTable from '@/components/ui/DataTable';
import Tabs from '@/components/ui/Tabs';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import EmptyState from '@/components/ui/EmptyState';
import Spinner from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';

interface Span {
  id: string;
  name: string;
  duration: string;
  status: 'success' | 'error' | 'pending';
  children?: Span[];
}

interface Trace {
  id: string;
  traceId: string;
  name: string;
  status: 'success' | 'error' | 'pending';
  startTime: string;
  duration: string;
  spans: number;
  service: string;
  spanTree: Span[];
  [key: string]: unknown;
}

const mockTraces: Trace[] = [
  {
    id: '1',
    traceId: 'tr_abc123def456',
    name: 'API Request Handler',
    status: 'success',
    startTime: '2024-03-15 10:30:15',
    duration: '245ms',
    spans: 8,
    service: 'api-gateway',
    spanTree: [
      {
        id: 's1',
        name: 'HTTP Request',
        duration: '245ms',
        status: 'success',
        children: [
          {
            id: 's2',
            name: 'Authentication',
            duration: '45ms',
            status: 'success',
            children: [
              { id: 's3', name: 'Token Validation', duration: '20ms', status: 'success' },
              { id: 's4', name: 'Permission Check', duration: '25ms', status: 'success' },
            ],
          },
          {
            id: 's5',
            name: 'Database Query',
            duration: '120ms',
            status: 'success',
            children: [
              { id: 's6', name: 'SQL Execute', duration: '100ms', status: 'success' },
              { id: 's7', name: 'Result Parse', duration: '20ms', status: 'success' },
            ],
          },
          { id: 's8', name: 'Response Serialize', duration: '15ms', status: 'success' },
        ],
      },
    ],
  },
  {
    id: '2',
    traceId: 'tr_xyz789ghi012',
    name: 'Database Query',
    status: 'success',
    startTime: '2024-03-15 10:29:45',
    duration: '89ms',
    spans: 3,
    service: 'database',
    spanTree: [
      {
        id: 's1',
        name: 'Query Execution',
        duration: '89ms',
        status: 'success',
        children: [
          { id: 's2', name: 'Parse SQL', duration: '12ms', status: 'success' },
          { id: 's3', name: 'Execute', duration: '77ms', status: 'success' },
        ],
      },
    ],
  },
  {
    id: '3',
    traceId: 'tr_mno345pqr678',
    name: 'User Authentication',
    status: 'error',
    startTime: '2024-03-15 10:28:30',
    duration: '1250ms',
    spans: 12,
    service: 'auth-service',
    spanTree: [
      {
        id: 's1',
        name: 'Auth Pipeline',
        duration: '1250ms',
        status: 'error',
        children: [
          {
            id: 's2',
            name: 'LDAP Bind',
            duration: '1000ms',
            status: 'error',
            children: [
              { id: 's3', name: 'Connect', duration: '500ms', status: 'success' },
              { id: 's4', name: 'Bind Request', duration: '500ms', status: 'error' },
            ],
          },
          { id: 's5', name: 'Fallback Auth', duration: '250ms', status: 'success' },
        ],
      },
    ],
  },
  {
    id: '4',
    traceId: 'tr_stu901vwx234',
    name: 'Payment Processing',
    status: 'pending',
    startTime: '2024-03-15 10:30:00',
    duration: '--',
    spans: 5,
    service: 'payment-service',
    spanTree: [
      {
        id: 's1',
        name: 'Payment Flow',
        duration: '--',
        status: 'pending',
        children: [
          { id: 's2', name: 'Validate Card', duration: '50ms', status: 'success' },
          { id: 's3', name: 'Check Balance', duration: '30ms', status: 'success' },
          { id: 's4', name: 'Process Transaction', duration: '--', status: 'pending' },
        ],
      },
    ],
  },
  {
    id: '5',
    traceId: 'tr_yza567bcd890',
    name: 'Email Notification',
    status: 'success',
    startTime: '2024-03-15 10:27:15',
    duration: '320ms',
    spans: 4,
    service: 'notification-service',
    spanTree: [
      {
        id: 's1',
        name: 'Send Email',
        duration: '320ms',
        status: 'success',
        children: [
          { id: 's2', name: 'Template Render', duration: '80ms', status: 'success' },
          { id: 's3', name: 'SMTP Send', duration: '240ms', status: 'success' },
        ],
      },
    ],
  },
];

const tabs = [
  { id: 'all', label: 'All', count: mockTraces.length },
  { id: 'success', label: 'Success', count: mockTraces.filter(t => t.status === 'success').length },
  { id: 'error', label: 'Error', count: mockTraces.filter(t => t.status === 'error').length },
  { id: 'pending', label: 'Pending', count: mockTraces.filter(t => t.status === 'pending').length },
];

const statusVariant: Record<Trace['status'], 'success' | 'error' | 'warning'> = {
  success: 'success',
  error: 'error',
  pending: 'warning',
};

const statusLabel: Record<Trace['status'], string> = {
  success: 'Success',
  error: 'Error',
  pending: 'Pending',
};

function SpanTree({ spans, level = 0 }: { spans: Span[]; level?: number }) {
  return (
    <div className={level > 0 ? 'ml-4 border-l border-white/10 pl-3' : ''}>
      {spans.map((span) => (
        <div key={span.id} className="py-2">
          <div className="flex items-center gap-2">
            <Badge variant={statusVariant[span.status]} dot>
              {span.name}
            </Badge>
            <span className="text-xs text-[#a1a1aa]">{span.duration}</span>
          </div>
          {span.children && span.children.length > 0 && (
            <SpanTree spans={span.children} level={level + 1} />
          )}
        </div>
      ))}
    </div>
  );
}

export default function TracesPage() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [selectedTrace, setSelectedTrace] = useState<Trace | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const { toast } = useToast();

  const filteredTraces = useMemo(() => {
    return mockTraces.filter((trace) => {
      const matchesTab = activeTab === 'all' || trace.status === activeTab;
      const matchesSearch =
        trace.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trace.traceId.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesSearch;
    });
  }, [activeTab, searchQuery]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      toast('Traces refreshed', 'success');
    }, 1000);
  };

  const handleExport = (keys: string[]) => {
    toast(`Exported ${keys.length} trace(s)`, 'success');
  };

  const columns = [
    {
      key: 'traceId',
      header: 'Trace ID',
      render: (item: Trace) => (
        <code
          className="text-xs bg-white/5 px-2 py-0.5 rounded hover:bg-white/10 cursor-pointer transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            setSelectedTrace(item);
          }}
        >
          {item.traceId}
        </code>
      ),
    },
    {
      key: 'name',
      header: 'Name',
      sortable: true,
      render: (item: Trace) => (
        <span className="font-medium">{item.name}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (item: Trace) => (
        <Badge variant={statusVariant[item.status]} dot>
          {statusLabel[item.status]}
        </Badge>
      ),
    },
    {
      key: 'startTime',
      header: 'Start Time',
      sortable: true,
      render: (item: Trace) => (
        <span className="text-[#a1a1aa] font-mono">{item.startTime}</span>
      ),
    },
    {
      key: 'duration',
      header: 'Duration',
      sortable: true,
      render: (item: Trace) => (
        <span className="text-[#a1a1aa]">{item.duration}</span>
      ),
    },
    {
      key: 'spans',
      header: 'Spans',
      sortable: true,
      render: (item: Trace) => (
        <span className="text-[#a1a1aa]">{item.spans}</span>
      ),
    },
    {
      key: 'service',
      header: 'Service',
      render: (item: Trace) => (
        <span className="text-xs bg-white/5 px-2 py-0.5 rounded text-[#a1a1aa]">
          {item.service}
        </span>
      ),
    },
  ];

  return (
    <PageContainer>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-medium">Traces</h1>
            <span className="text-[#a1a1aa] text-sm">
              {mockTraces.length} total
            </span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Search traces..."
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
          {filteredTraces.length === 0 ? (
            <EmptyState
              title="No traces found"
              description={searchQuery ? "Try adjusting your search query" : "No traces in this category"}
            />
          ) : (
            <DataTable
              columns={columns}
              data={filteredTraces}
              selectable
              onRowClick={setSelectedTrace}
              keyExtractor={(item) => item.id}
              selectedKeys={selectedKeys}
              onSelectionChange={setSelectedKeys}
              batchActions={[
                { label: 'Export', onClick: handleExport },
              ]}
            />
          )}
        </div>
      </div>

      <Modal
        open={!!selectedTrace}
        onClose={() => setSelectedTrace(null)}
        title="Trace Details"
        size="lg"
      >
        {selectedTrace && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-[#a1a1aa] block mb-1">Trace ID</label>
                <code className="text-sm">{selectedTrace.traceId}</code>
              </div>
              <div>
                <label className="text-xs text-[#a1a1aa] block mb-1">Name</label>
                <p className="text-sm">{selectedTrace.name}</p>
              </div>
              <div>
                <label className="text-xs text-[#a1a1aa] block mb-1">Status</label>
                <Badge variant={statusVariant[selectedTrace.status]} dot>
                  {statusLabel[selectedTrace.status]}
                </Badge>
              </div>
              <div>
                <label className="text-xs text-[#a1a1aa] block mb-1">Start Time</label>
                <p className="text-sm font-mono">{selectedTrace.startTime}</p>
              </div>
              <div>
                <label className="text-xs text-[#a1a1aa] block mb-1">Duration</label>
                <p className="text-sm">{selectedTrace.duration}</p>
              </div>
              <div>
                <label className="text-xs text-[#a1a1aa] block mb-1">Spans</label>
                <p className="text-sm">{selectedTrace.spans}</p>
              </div>
            </div>
            <div>
              <label className="text-xs text-[#a1a1aa] block mb-2">Span Tree</label>
              <div className="bg-white/5 rounded-md p-4 border border-white/10">
                <SpanTree spans={selectedTrace.spanTree} />
              </div>
            </div>
          </div>
        )}
      </Modal>
    </PageContainer>
  );
}
