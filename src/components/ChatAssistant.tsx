import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, X, Send, AlertCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Link, useLocation } from "react-router-dom";

interface Message {
  role: 'user' | 'assistant' | 'error';
  content: string;
  errorType?: 'credits_exhausted' | 'rate_limited' | 'gateway_rate_limited' | 'server_error';
}

interface Draft { kind: 'help' | 'problem' | 'feedback'; name: string; email: string; summary: string; details: string; page: string }

const SESSION_STORE = 'cdbl-assistant-session';
const getSessionKey = () => {
  let k = sessionStorage.getItem(SESSION_STORE);
  if (!k) { k = crypto.randomUUID(); sessionStorage.setItem(SESSION_STORE, k); }
  return k;
};
const kindLabel = (k: Draft['kind']) => (k === 'problem' ? 'Problem report' : k === 'feedback' ? 'Feedback' : 'Help request');

// Map routes to context labels for the AI
const getPageContext = (pathname: string): { page: string; module: string } => {
  if (pathname.startsWith('/admin')) {
    return { page: pathname, module: 'admin' };
  }
  if (pathname.startsWith('/coach')) {
    return { page: pathname, module: 'coach' };
  }
  if (pathname.startsWith('/in-house')) {
    return { page: pathname, module: 'in-house' };
  }
  if (pathname.startsWith('/travel')) {
    return { page: pathname, module: 'travel' };
  }
  
  // Map specific pages
  const pageMap: Record<string, string> = {
    '/': 'home',
    '/registration': 'registration',
    '/schedule': 'schedule',
    '/teams': 'teams',
    '/fields': 'fields',
    '/rules': 'rules',
    '/about': 'about',
    '/contact': 'contact',
    '/volunteer': 'volunteer',
    '/donate': 'donate',
    '/sponsors': 'sponsors',
    '/shop': 'shop',
  };
  
  return { 
    page: pageMap[pathname] || pathname, 
    module: 'public' 
  };
};

/** The assistant belongs to the signed-in app only; public pages and the sign-in screens never show it. */
const ASSISTANT_PREFIXES = ["/household", "/account", "/training", "/coach", "/admin"];
export const showsAssistant = (path: string) =>
  path !== "/admin/login" && ASSISTANT_PREFIXES.some((p) => path === p || path.startsWith(p + "/"));

export const ChatAssistant = () => {
  const { pathname } = useLocation();
  return showsAssistant(pathname) ? <ChatAssistantPanel /> : null;
};

const ChatAssistantPanel = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hi! I\'m here to help you with questions about CDBL programs, registration, rules, and more. What would you like to know?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userRoles, setUserRoles] = useState<string[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Fetch user roles when component mounts
  useEffect(() => {
    const fetchUserRoles = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: roles } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', session.user.id);
        setUserRoles(roles?.map(r => r.role) || []);
      }
    };
    fetchUserRoles();
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    // Get current page context
    const pageContext = getPageContext(location.pathname);

    try {
      const { data, error } = await supabase.functions.invoke('ai-assistant', {
        body: { 
          sessionKey: getSessionKey(),
          website: honeypot,
          messages: [...messages.filter(m => m.role !== 'error'), { role: 'user', content: userMessage }],
          context: {
            page: pageContext.page,
            module: pageContext.module,
            userRoles: userRoles,
          }
        }
      });

      if (error) {
        // Handle FunctionsHttpError which contains the response
        const errorBody = error.context?.body ? JSON.parse(error.context.body) : null;
        if (errorBody?.error) {
          setMessages(prev => [...prev, { 
            role: 'error', 
            content: errorBody.message,
            errorType: errorBody.error
          }]);
          return;
        }
        throw error;
      }

      if (data?.error) {
        setMessages(prev => [...prev, { 
          role: 'error', 
          content: data.message,
          errorType: data.error
        }]);
        return;
      }

      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
      if (data.draft) { setDraft({ ...data.draft, page: data.draft.page || location.pathname }); setSendError(null); }
    } catch (error: any) {
      console.error('Chat error:', error);
      
      // Try to parse error response
      let errorMessage = 'Something went wrong. Please try again or visit our Contact page for assistance.';
      let errorType: Message['errorType'] = 'server_error';
      
      try {
        if (error?.message) {
          const parsed = JSON.parse(error.message);
          if (parsed.error) {
            errorType = parsed.error;
            errorMessage = parsed.message;
          }
        }
      } catch {
        // Use default error message
      }
      
      setMessages(prev => [...prev, { 
        role: 'error', 
        content: errorMessage,
        errorType
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const sendRequest = async () => {
    if (!draft || sending) return;
    setSending(true);
    setSendError(null);
    const { data, error } = await supabase.functions.invoke('submit-assistant-request', {
      body: { sessionKey: getSessionKey(), website: honeypot, ...draft },
    });
    setSending(false);
    if (error || !data?.ok) {
      setSendError("That didn't go through. Check the email address and try again.");
      return;
    }
    setDraft(null);
    setMessages(prev => [...prev, { role: 'assistant', content: `Sent. The league has your ${kindLabel(draft.kind).toLowerCase()} and will reply to ${draft.email}.` }]);
  };

  const editRequest = () => {
    setDraft(null);
    setMessages(prev => [...prev, { role: 'assistant', content: 'No problem. Tell me what to change.' }]);
  };

  const suggestedQuestions = [
    "What's the difference between In-House and Travel?",
    "When does registration open?",
    "How much does it cost to join?",
    "I need help from a person",
    "Something on the site isn't working"
  ];

  const renderMessage = (msg: Message, idx: number) => {
    if (msg.role === 'error') {
      return (
        <div key={idx} className="flex justify-start">
          <div className="max-w-[90%] rounded-lg p-3 bg-destructive/10 border border-destructive/20">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-destructive mt-0.5 flex-shrink-0" />
              <div className="space-y-2">
                <p className="text-sm text-destructive">{msg.content}</p>
                <div className="flex flex-wrap gap-2">
                  <Link to="/contact">
                    <Button variant="outline" size="sm" className="h-7 text-xs">
                      Contact Us
                    </Button>
                  </Link>
                  <Link to="/registration">
                    <Button variant="outline" size="sm" className="h-7 text-xs">
                      View FAQ
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
        <div className={`max-w-[80%] rounded-lg p-3 ${
          msg.role === 'user' 
            ? 'bg-primary text-primary-foreground' 
            : 'bg-muted'
        }`}>
          {msg.content}
        </div>
      </div>
    );
  };

  return (
    <>
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 h-12 w-12 md:bottom-6 md:right-6 md:h-14 md:w-14 rounded-full shadow-lg ring-2 ring-white z-50 [.ngb_&]:max-md:bottom-[calc(88px+env(safe-area-inset-bottom))]"
          size="icon"
          aria-label="Chat with CDBL Assistant"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      )}

      {isOpen && (
        <Card className="fixed inset-x-2 bottom-2 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-96 h-[min(560px,85vh)] shadow-xl z-50 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="font-semibold">CDBL Assistant</h3>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>

          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((msg, idx) => renderMessage(msg, idx))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-muted rounded-lg p-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce delay-100" />
                      <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce delay-200" />
                    </div>
                  </div>
                </div>
              )}
              
              {draft && (
                <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 space-y-2" aria-live="polite">
                  <p className="text-sm font-semibold text-primary">{kindLabel(draft.kind)}</p>
                  <p className="text-sm text-foreground">{draft.summary}</p>
                  <dl className="text-xs text-muted-foreground space-y-1">
                    <div><dt className="inline font-medium">From: </dt><dd className="inline">{draft.name} ({draft.email})</dd></div>
                    {draft.page && <div><dt className="inline font-medium">Page: </dt><dd className="inline">{draft.page}</dd></div>}
                    {draft.details && <div><dt className="inline font-medium">Details: </dt><dd className="inline">{draft.details}</dd></div>}
                  </dl>
                  {sendError && <p className="text-xs text-destructive">{sendError}</p>}
                  <div className="flex gap-2 pt-1">
                    <Button size="sm" className="min-h-11 flex-1" onClick={sendRequest} disabled={sending}>
                      {sending ? 'Sending...' : sendError ? 'Try again' : 'Send request'}
                    </Button>
                    <Button size="sm" variant="outline" className="min-h-11" onClick={editRequest} disabled={sending}>Edit</Button>
                  </div>
                </div>
              )}

              {messages.length === 1 && (
                <div className="space-y-2 mt-4">
                  <p className="text-sm text-muted-foreground">Try asking:</p>
                  {suggestedQuestions.map((q, idx) => (
                    <Button
                      key={idx}
                      variant="outline"
                      size="sm"
                      className="w-full text-left justify-start h-auto min-h-11 py-2 whitespace-normal"
                      onClick={() => setInput(q)}
                    >
                      {q}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </ScrollArea>

          <div className="p-4 border-t">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
              className="hidden" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask a question..."
                disabled={isLoading}
              />
              <Button onClick={handleSend} size="icon" disabled={isLoading || !input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};
