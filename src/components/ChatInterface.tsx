import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, BookOpen, Clock, MapPin, UtensilsCrossed, Building, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

const quickActions = [
  { icon: Clock, label: "Class Schedule", query: "What's my class schedule today?" },
  { icon: UtensilsCrossed, label: "Dining Hours", query: "What are the dining hall hours?" },
  { icon: BookOpen, label: "Library Services", query: "What library services are available?" },
  { icon: MapPin, label: "Campus Map", query: "Help me navigate the campus" },
  { icon: Building, label: "Facilities", query: "What facilities are available on campus?" },
  { icon: HelpCircle, label: "Admin Help", query: "I need help with administrative procedures" },
];

const campusResponses: Record<string, string> = {
  "schedule": "Here's your class schedule for today:\n\n📚 9:00 AM - Computer Science 101 (Room A-204)\n📊 11:00 AM - Statistics (Room B-105)\n🧪 2:00 PM - Chemistry Lab (Lab C-301)\n\nNeed help finding any of these locations?",
  "dining": "🍽️ Campus Dining Hours:\n\n• Main Cafeteria: 7:00 AM - 9:00 PM\n• Coffee Shop: 6:30 AM - 8:00 PM\n• Food Court: 11:00 AM - 7:00 PM\n• Late Night Snacks: 9:00 PM - 12:00 AM\n\nToday's special: Grilled Salmon with seasonal vegetables! 🐟",
  "library": "📖 Library Services Available:\n\n• Study Rooms (Book online)\n• Computer Lab (24/7 access with student ID)\n• Research Assistance (9 AM - 6 PM)\n• Printing & Scanning\n• Silent Study Areas\n• Group Collaboration Zones\n\nLibrary Hours: 6:00 AM - 12:00 AM",
  "map": "🗺️ Campus Navigation Help:\n\nI can help you find:\n• Academic Buildings (A, B, C blocks)\n• Dormitories & Housing\n• Dining Facilities\n• Recreation Center\n• Parking Areas\n• Emergency Services\n\nWhich location are you looking for?",
  "facilities": "🏢 Campus Facilities:\n\n• Recreation Center (Gym, Pool, Courts)\n• Student Health Center\n• Career Services Office\n• IT Help Desk\n• Campus Store\n• Student Union Building\n• Study Lounges\n• Parking Garages\n\nWhich facility would you like to know more about?",
  "admin": "📋 Administrative Help:\n\n• Registrar's Office (Transcripts, Enrollment)\n• Financial Aid Office\n• Student Accounts (Billing, Payments)\n• Academic Advising\n• Disability Services\n• International Student Services\n\nWhat specific procedure do you need help with?"
};

export const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: "Hi! I'm your Smart Campus Assistant. I can help you with class schedules, dining information, library services, campus navigation, and administrative procedures. How can I assist you today?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('schedule') || lowerQuery.includes('class')) {
      return campusResponses.schedule;
    }
    if (lowerQuery.includes('dining') || lowerQuery.includes('food') || lowerQuery.includes('cafeteria')) {
      return campusResponses.dining;
    }
    if (lowerQuery.includes('library') || lowerQuery.includes('book') || lowerQuery.includes('study')) {
      return campusResponses.library;
    }
    if (lowerQuery.includes('map') || lowerQuery.includes('navigate') || lowerQuery.includes('find') || lowerQuery.includes('location')) {
      return campusResponses.map;
    }
    if (lowerQuery.includes('facilities') || lowerQuery.includes('recreation') || lowerQuery.includes('gym')) {
      return campusResponses.facilities;
    }
    if (lowerQuery.includes('admin') || lowerQuery.includes('registrar') || lowerQuery.includes('financial')) {
      return campusResponses.admin;
    }
    
    return "I understand you're asking about campus services. I can help you with:\n\n• Class schedules and academic information\n• Dining locations and hours\n• Library services and study spaces\n• Campus navigation and maps\n• Recreation and facility information\n• Administrative procedures\n\nCould you be more specific about what you need help with?";
  };

  const handleSendMessage = async (messageContent?: string) => {
    const content = messageContent || inputValue.trim();
    if (!content) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: generateResponse(content),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleQuickAction = (query: string) => {
    handleSendMessage(query);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-chat">
      {/* Header */}
      <div className="bg-gradient-campus p-4 shadow-medium">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-white mb-1">Smart Campus Assistant</h1>
          <p className="text-white/90 text-sm">Your AI guide to campus life and services</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card border-b shadow-soft">
        <div className="max-w-4xl mx-auto p-4">
          <p className="text-sm text-muted-foreground mb-3">Quick Help:</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="h-auto p-3 flex flex-col items-center gap-2 hover:shadow-soft transition-smooth"
                onClick={() => handleQuickAction(action.query)}
              >
                <action.icon className="w-4 h-4 text-primary" />
                <span className="text-xs text-center leading-tight">{action.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <ScrollArea className="flex-1">
        <div className="max-w-4xl mx-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex w-full",
                message.type === 'user' ? "justify-end" : "justify-start"
              )}
            >
              <Card className={cn(
                "max-w-[80%] p-4 shadow-soft transition-smooth",
                message.type === 'user' 
                  ? "bg-primary text-primary-foreground ml-4" 
                  : "bg-card mr-4"
              )}>
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {message.content}
                </div>
                <div className={cn(
                  "text-xs mt-2 opacity-70",
                  message.type === 'user' ? "text-primary-foreground" : "text-muted-foreground"
                )}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </Card>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <Card className="max-w-[80%] p-4 mr-4 shadow-soft">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                  </div>
                  <span className="text-sm text-muted-foreground">Assistant is typing...</span>
                </div>
              </Card>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t bg-card p-4 shadow-medium">
        <div className="max-w-4xl mx-auto flex space-x-3">
          <Input
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me about schedules, facilities, dining, library, or administrative help..."
            className="flex-1 transition-smooth focus:shadow-glow"
            disabled={isTyping}
          />
          <Button 
            onClick={() => handleSendMessage()}
            disabled={!inputValue.trim() || isTyping}
            className="shadow-soft hover:shadow-glow transition-smooth"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};