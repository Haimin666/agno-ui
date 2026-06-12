"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ConfirmDialog, PromptDialog, EmptyState, useToast } from "@/components/ui";

interface ChatSession {
  id: string;
  title: string;
  time: string;
  messages: Message[];
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const generateId = () => Math.random().toString(36).slice(2);

const initialSessions: ChatSession[] = [
  { id: "1", title: "System Assistant Team", time: "2 min ago", messages: [] },
  { id: "2", title: "Shiqiao Expert Team", time: "1 hour ago", messages: [] },
  { id: "3", title: "System Assistant Team", time: "3 hours ago", messages: [] },
  { id: "4", title: "Shiqiao Expert Team", time: "Yesterday", messages: [] },
];

export default function ChatPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-1 items-center justify-center">
        <div className="text-sm text-[#a1a1aa]">Loading...</div>
      </div>
    }>
      <ChatContent />
    </Suspense>
  );
}

function ChatContent() {
  const searchParams = useSearchParams();
  const teamName = searchParams.get("team") || "System Assistant Team";
  const { toast } = useToast();

  const [sessions, setSessions] = useState<ChatSession[]>(initialSessions);
  const [activeSessionId, setActiveSessionId] = useState("1");
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [displayedMessages, setDisplayedMessages] = useState<Record<string, string>>({});

  const [deleteConfirm, setDeleteConfirm] = useState<{ open: boolean; session: ChatSession | null }>({
    open: false,
    session: null,
  });
  const [renameDialog, setRenameDialog] = useState<{ open: boolean; session: ChatSession | null }>({
    open: false,
    session: null,
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const activeSession = sessions.find((s) => s.id === activeSessionId) || sessions[0];
  const messages = activeSession?.messages || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, displayedMessages]);

  const typewriterEffect = async (messageId: string, content: string) => {
    setIsTyping(true);
    let current = "";
    for (let i = 0; i < content.length; i++) {
      current += content[i];
      setDisplayedMessages((prev) => ({ ...prev, [messageId]: current }));
      await new Promise((resolve) => setTimeout(resolve, 15));
    }
    setIsTyping(false);
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text || !activeSession) return;

    const userMsg: Message = { id: generateId(), role: "user", content: text };
    const aiMsg: Message = { id: generateId(), role: "assistant", content: "" };

    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id ? { ...s, messages: [...s.messages, userMsg, aiMsg] } : s
      )
    );
    setInput("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    const responses = [
      "I'll help you with that. Let me analyze the request and provide a comprehensive response.",
      "That's a great question! Based on the context, here's what I think...",
      "I understand. Let me break this down for you step by step.",
      "Interesting query! Here's my analysis and recommendation.",
    ];
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    setTimeout(() => {
      setSessions((prev) =>
        prev.map((s) =>
          s.id === activeSession.id
            ? {
                ...s,
                messages: s.messages.map((m) =>
                  m.id === aiMsg.id ? { ...m, content: randomResponse } : m
                ),
              }
            : s
        )
      );
      typewriterEffect(aiMsg.id, randomResponse);
    }, 500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleNewSession = () => {
    const newSession: ChatSession = {
      id: generateId(),
      title: teamName,
      time: "Just now",
      messages: [],
    };
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
  };

  const handleDeleteSession = (session: ChatSession) => {
    setDeleteConfirm({ open: true, session });
  };

  const confirmDeleteSession = () => {
    if (deleteConfirm.session) {
      setSessions((prev) => prev.filter((s) => s.id !== deleteConfirm.session!.id));
      if (activeSessionId === deleteConfirm.session.id) {
        setActiveSessionId(sessions.find((s) => s.id !== deleteConfirm.session!.id)?.id || "");
      }
      toast("Chat deleted successfully", "success");
    }
    setDeleteConfirm({ open: false, session: null });
  };

  const handleRenameSession = (session: ChatSession) => {
    setRenameDialog({ open: true, session });
  };

  const confirmRenameSession = (newTitle: string) => {
    if (renameDialog.session) {
      setSessions((prev) =>
        prev.map((s) => (s.id === renameDialog.session!.id ? { ...s, title: newTitle } : s))
      );
      toast("Chat renamed successfully", "success");
    }
    setRenameDialog({ open: false, session: null });
  };

  const handleTextareaInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    const textarea = e.target;
    textarea.style.height = "auto";
    textarea.style.height = Math.min(textarea.scrollHeight, 200) + "px";
  };

  const getMessageContent = (msg: Message) => {
    if (msg.role === "assistant" && displayedMessages[msg.id]) {
      return displayedMessages[msg.id];
    }
    return msg.content;
  };

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Chat History Sidebar */}
      <div className="flex w-[240px] flex-col border-r border-white/10 bg-[#0a0a0a]">
        <div className="flex items-center justify-between px-4 py-3">
          <h2 className="text-sm font-medium">Chat History</h2>
          <button
            onClick={handleNewSession}
            className="rounded-md border border-white/10 px-2 py-1 text-xs text-[#a1a1aa] transition-colors hover:bg-white/5"
          >
            +
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {sessions.map((session) => (
            <div
              key={session.id}
              onClick={() => setActiveSessionId(session.id)}
              onDoubleClick={() => handleRenameSession(session)}
              className={`group flex cursor-pointer flex-col gap-1 border-l-2 px-4 py-3 transition-colors hover:bg-white/5 ${
                session.id === activeSessionId
                  ? "border-[#FF4017] bg-white/5"
                  : "border-transparent"
              }`}
            >
              <div className="flex items-center justify-between">
                <p className="truncate text-xs font-medium">{session.title}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteSession(session);
                  }}
                  className="hidden rounded p-0.5 text-[#a1a1aa] hover:text-red-400 group-hover:block"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-3">
                    <path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                  </svg>
                </button>
              </div>
              <p className="text-[10px] text-[#a1a1aa]">{session.time}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Chat Header */}
        <header className="flex items-center justify-between border-b border-white/10 px-6 py-3">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium">{activeSession?.title || teamName}</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="rounded-md border border-white/10 px-3 py-1 text-xs text-[#a1a1aa] transition-colors hover:bg-white/5">
              CONFIG
            </button>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6">
          {messages.length === 0 ? (
            <EmptyState
              icon={
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-12">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              }
              title="Start a new conversation"
              description="Send a message to begin chatting with the AI assistant."
            />
          ) : (
            <div className="mx-auto max-w-3xl space-y-6">
              {messages.map((msg) => {
                const content = getMessageContent(msg);
                if (!content && msg.role === "assistant") return null;
                return (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg px-4 py-3 text-sm ${
                        msg.role === "user"
                          ? "bg-[#FF4017] text-white"
                          : "bg-white/5 text-white"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{content}</p>
                      {msg.role === "assistant" && isTyping && displayedMessages[msg.id] !== msg.content && (
                        <span className="inline-block ml-0.5 h-4 w-0.5 animate-pulse bg-white" />
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-white/10 p-4">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-end gap-3 rounded-lg border border-white/10 bg-white/5 p-3">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={handleTextareaInput}
                onKeyDown={handleKeyDown}
                placeholder="Type a message... (Enter to send, Shift+Enter for new line)"
                rows={1}
                className="flex-1 resize-none bg-transparent text-sm text-white placeholder:text-[#a1a1aa] focus:outline-none"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#FF4017] text-white transition-colors hover:bg-[#FF4017]/90 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
                  <path d="m5 12 7-7 7 7" />
                  <path d="M12 19V5" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirm */}
      <ConfirmDialog
        open={deleteConfirm.open}
        onClose={() => setDeleteConfirm({ open: false, session: null })}
        onConfirm={confirmDeleteSession}
        title="Delete Chat"
        message="Are you sure you want to delete this chat? This action cannot be undone."
        confirmLabel="Delete"
        danger
      />

      {/* Rename Prompt */}
      <PromptDialog
        open={renameDialog.open}
        onClose={() => setRenameDialog({ open: false, session: null })}
        onConfirm={confirmRenameSession}
        title="Rename Chat"
        placeholder="Enter new name..."
        initialValue={renameDialog.session?.title || ""}
        confirmLabel="Rename"
      />
    </div>
  );
}
