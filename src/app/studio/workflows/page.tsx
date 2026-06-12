'use client';

import { useState } from 'react';
import PageContainer from '@/components/PageContainer';

interface Workflow {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'draft';
  version: number;
  steps: number;
  lastRun: string;
}

const mockWorkflows: Workflow[] = [
  {
    id: '1',
    name: 'Customer Onboarding',
    description: 'Automated customer onboarding process',
    status: 'active',
    version: 4,
    steps: 6,
    lastRun: '2024-03-15 10:30 AM',
  },
  {
    id: '2',
    name: 'Data Pipeline',
    description: 'ETL workflow for data processing',
    status: 'active',
    version: 7,
    steps: 8,
    lastRun: '2024-03-15 09:00 AM',
  },
  {
    id: '3',
    name: 'Content Publishing',
    description: 'Content creation and publishing workflow',
    status: 'active',
    version: 3,
    steps: 5,
    lastRun: '2024-03-14 04:30 PM',
  },
  {
    id: '4',
    name: 'Lead Qualification',
    description: 'Automated lead scoring and qualification',
    status: 'draft',
    version: 1,
    steps: 4,
    lastRun: '--',
  },
  {
    id: '5',
    name: 'Invoice Processing',
    description: 'Automated invoice validation and approval',
    status: 'active',
    version: 2,
    steps: 5,
    lastRun: '2024-03-14 11:15 AM',
  },
  {
    id: '6',
    name: 'Employee Onboarding',
    description: 'New employee setup and documentation',
    status: 'active',
    version: 3,
    steps: 7,
    lastRun: '2024-03-13 02:45 PM',
  },
];

export default function WorkflowsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredWorkflows = mockWorkflows.filter(
    (workflow) =>
      workflow.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      workflow.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PageContainer>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-medium">Workflows</h1>
            <span className="text-muted text-sm">
              {mockWorkflows.length} total
            </span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Search workflows..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-accent border border-border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary w-64"
            />
            <button className="bg-primary text-primary-foreground px-4 py-1.5 rounded-md text-sm font-medium hover:bg-primary/80 transition-colors flex items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <path d="M12 5v14"></path>
                <path d="M5 12h14"></path>
              </svg>
              NEW WORKFLOW
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-4 py-3 text-sm font-medium text-muted">
                  Name
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted">
                  Description
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted">
                  Status
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted">
                  Version
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted">
                  Steps
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted">
                  Last Run
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredWorkflows.map((workflow) => (
                <tr
                  key={workflow.id}
                  className="border-b border-border hover:bg-accent/50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-4 h-4 text-white"
                        >
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                          <polyline points="22,6 12,13 2,6"></polyline>
                        </svg>
                      </div>
                      <span className="font-medium">{workflow.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted">
                    {workflow.description}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${
                        workflow.status === 'active'
                          ? 'bg-positive/20 text-positive'
                          : 'bg-accent text-muted'
                      }`}
                    >
                      {workflow.status === 'active' ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted">
                    {workflow.version}
                  </td>
                  <td className="px-4 py-3 text-sm text-muted">
                    {workflow.steps}
                  </td>
                  <td className="px-4 py-3 text-sm text-muted font-mono">
                    {workflow.lastRun}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <button className="text-xs border border-border px-3 py-1 rounded hover:bg-accent transition-colors">
                        RUN
                      </button>
                      <button className="text-xs bg-accent px-3 py-1 rounded hover:bg-accent/80 transition-colors">
                        EDIT
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredWorkflows.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20">
              <p className="text-muted text-lg">No workflows found</p>
              <p className="text-muted text-sm mt-1">
                Try adjusting your search query
              </p>
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
}