'use client';

import { useState } from 'react';
import PageContainer from '@/components/PageContainer';

interface RegistryItem {
  id: string;
  name: string;
  type: 'agent' | 'tool' | 'model';
  description: string;
  status: 'active' | 'deprecated';
  version: string;
  usageCount: number;
}

const mockRegistryItems: RegistryItem[] = [
  {
    id: '1',
    name: 'Customer Support Agent',
    type: 'agent',
    description: 'Handles customer inquiries and provides support',
    status: 'active',
    version: '1.2.0',
    usageCount: 1250,
  },
  {
    id: '2',
    name: 'Data Analysis Agent',
    type: 'agent',
    description: 'Analyzes data and generates insights',
    status: 'active',
    version: '2.0.1',
    usageCount: 890,
  },
  {
    id: '3',
    name: 'Web Search Tool',
    type: 'tool',
    description: 'Search the web for information',
    status: 'active',
    version: '1.5.0',
    usageCount: 3200,
  },
  {
    id: '4',
    name: 'Email Tool',
    type: 'tool',
    description: 'Send and receive emails',
    status: 'active',
    version: '1.3.2',
    usageCount: 2100,
  },
  {
    id: '5',
    name: 'GPT-4 Model',
    type: 'model',
    description: 'OpenAI GPT-4 language model',
    status: 'active',
    version: '4.0',
    usageCount: 5600,
  },
  {
    id: '6',
    name: 'Legacy Agent',
    type: 'agent',
    description: 'Deprecated legacy agent',
    status: 'deprecated',
    version: '0.9.0',
    usageCount: 45,
  },
  {
    id: '7',
    name: 'SQL Tool',
    type: 'tool',
    description: 'Execute SQL queries',
    status: 'active',
    version: '1.1.0',
    usageCount: 1800,
  },
  {
    id: '8',
    name: 'Claude Model',
    type: 'model',
    description: 'Anthropic Claude language model',
    status: 'active',
    version: '3.0',
    usageCount: 4200,
  },
];

export default function RegistryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'agent' | 'tool' | 'model'>('all');

  const filteredItems = mockRegistryItems.filter(
    (item) =>
      (item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())) &&
      (typeFilter === 'all' || item.type === typeFilter)
  );

  const getTypeColor = (type: RegistryItem['type']) => {
    switch (type) {
      case 'agent':
        return 'bg-brand/20 text-brand';
      case 'tool':
        return 'bg-blue-500/20 text-blue-400';
      case 'model':
        return 'bg-purple-500/20 text-purple-400';
      default:
        return 'bg-accent text-muted';
    }
  };

  const getTypeIcon = (type: RegistryItem['type']) => {
    switch (type) {
      case 'agent':
        return 'A';
      case 'tool':
        return 'T';
      case 'model':
        return 'M';
      default:
        return '?';
    }
  };

  return (
    <PageContainer>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-medium">Registry</h1>
            <span className="text-muted text-sm">
              {mockRegistryItems.length} items
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-1 bg-accent rounded-md p-1">
              {(['all', 'agent', 'tool', 'model'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setTypeFilter(type)}
                  className={`px-3 py-1 text-sm rounded transition-colors ${
                    typeFilter === type
                      ? 'bg-secondary text-primary'
                      : 'text-muted hover:text-primary'
                  }`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
            <input
              type="text"
              placeholder="Search registry..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-accent border border-border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary w-64"
            />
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
                  Type
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted">
                  Description
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted">
                  Version
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted">
                  Status
                </th>
                <th className="text-left px-4 py-3 text-sm font-medium text-muted">
                  Usage
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-border hover:bg-accent/50 transition-colors cursor-pointer"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${getTypeColor(item.type)}`}
                      >
                        {getTypeIcon(item.type)}
                      </div>
                      <span className="font-medium">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${getTypeColor(item.type)}`}
                    >
                      {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted max-w-xs truncate">
                    {item.description}
                  </td>
                  <td className="px-4 py-3 text-sm text-muted font-mono">
                    {item.version}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded ${
                        item.status === 'active'
                          ? 'bg-positive/20 text-positive'
                          : 'bg-destructive/20 text-destructive'
                      }`}
                    >
                      {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted">
                    {item.usageCount.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredItems.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20">
              <p className="text-muted text-lg">No items found</p>
              <p className="text-muted text-sm mt-1">
                Try adjusting your search or filter
              </p>
            </div>
          )}
        </div>
      </div>
    </PageContainer>
  );
}