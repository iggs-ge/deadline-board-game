import React, { useState } from 'react';
import { Menu, X, ChevronDown, Check, ArrowRight, Twitter, ExternalLink, Copyright, Linkedin, Github, LayoutGrid, FileCode, Zap, Coins, Layers, Server, Database, Settings, HelpCircle, Code2, ShieldAlert, Terminal, Bug, ClipboardList, Timer, CircleDashed, Users, Cpu, Trophy, AlertTriangle, Coffee, ArrowUpCircle, Flame } from 'lucide-react';
import { NAV_LINKS, MECHANICS, COMPONENTS_LIST, TESTIMONIALS, FAQS, STEPS, CREATOR_INFO, ROLES_DETAILS, FEATURE_EXAMPLES, EVENT_EXAMPLES, TOKEN_DETAILS } from './constants';
import featuresData from './data/features.json';
import eventsData from './data/events.json';
import rolesData from './data/roles.json';
import rulesData from './data/rules.json';
import { FeatureCardComponent } from './components/cards/FeatureCardComponent';
import { EventCardComponent } from './components/cards/EventCardComponent';
import { Button } from './components/Button';
import { Section } from './components/Section';
import { TerminalWindow } from './components/TerminalWindow';

// --- UTILS ---

const useSmoothScroll = () => {
  const scrollToId = (id: string) => {
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (id === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return { scrollToId };
};

// --- ICON MAPPING ---
const normalizeType = (type: string): string => {
  switch (type.toUpperCase()) {
    case 'FE':
    case 'FRONT-END': 
    case 'FRONTEND': return 'Front-End';
    case 'BE':
    case 'BACK-END':
    case 'BACKEND': return 'Back-End';
    case 'DB':
    case 'DATABASE': return 'Database';
    case 'DO':
    case 'DEVOPS': return 'DevOps';
    case 'ANY': return 'Any';
    default: return type;
  }
};

const getIconForType = (type: string) => {
  const normalized = normalizeType(type);
  switch (normalized) {
    case 'Front-End': return Layers;
    case 'Back-End': return Server;
    case 'Database': return Database;
    case 'DevOps': return Settings;
    case 'Any': return CircleDashed;
    default: return HelpCircle;
  }
};

const getColorForType = (type: string) => {
  const normalized = normalizeType(type);
  switch (normalized) {
    case 'Front-End': return 'text-accent-fe';
    case 'Back-End': return 'text-accent-be';
    case 'Database': return 'text-accent-db';
    case 'DevOps': return 'text-accent-do';
    case 'Any': return 'text-gray-400';
    default: return 'text-text-subtle';
  }
};

// --- COMPONENTS ---

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollToId } = useSmoothScroll();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    scrollToId(href);
  };

  const handlePreOrder = () => {
    setIsOpen(false);
    scrollToId('cta');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a 
            href="#" 
            onClick={(e) => handleNavClick(e, '#')}
            className="text-2xl font-heading font-bold tracking-tighter text-white"
          >
            S.D. DEADLINE<span className="text-accent-fe">_</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a 
                key={link.label} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Button size="sm" variant="primary" onClick={handlePreOrder}>Pre-Order Now</Button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-text-primary" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-bg-card border-b border-white/10 p-4 absolute top-full left-0 right-0 shadow-2xl">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map(link => (
              <a 
                key={link.label} 
                href={link.href} 
                className="text-base font-medium text-text-secondary"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
            <Button className="w-full" onClick={handlePreOrder}>Pre-Order Now</Button>
          </div>
        </div>
      )}
    </nav>
  );
};

const HeroSection: React.FC = () => {
  const { scrollToId } = useSmoothScroll();

  return (
    <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden min-h-screen flex flex-col justify-center">
      {/* Background Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-accent-be/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 text-center flex-grow flex flex-col justify-center">
        <div className="inline-flex mx-auto items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-accent-fe mb-8 animate-pulse">
          <span className="w-2 h-2 rounded-full bg-accent-fe"></span>
          v1.0 Launching Soon
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white tracking-tight mb-6 leading-[1.05]">
          Ship Features. <br className="hidden md:block" />
          Dodge Reviews. <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-fe to-accent-be">
            Beat the Deadline.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
          A competitive board game for 2-6 developers who'd rather argue about code at home too. 
          Manage resources, clear tech debt, and sabotage your team.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Button size="lg" className="w-full sm:w-auto group" onClick={() => scrollToId('cta')}>
            Back on Kickstarter <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto" onClick={() => scrollToId('how-to-play')}>
            View Rulebook
          </Button>
        </div>

        {/* Hero Game Showcase - Advanced UI/UX Design */}
        <div className="relative rounded-2xl border border-white/20 bg-gradient-to-br from-bg-surface/80 to-bg-card/60 backdrop-blur-xl shadow-2xl overflow-hidden max-w-6xl mx-auto group">
           {/* Ambient lighting effects */}
           <div className="absolute inset-0 bg-gradient-to-br from-accent-fe/5 via-transparent to-accent-be/10"></div>
           <div className="absolute top-0 left-1/4 w-32 h-32 bg-accent-fe/20 rounded-full blur-3xl"></div>
           <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-accent-be/20 rounded-full blur-3xl"></div>
           
           <div className="relative p-8">
             {/* Sprint Board Layout - Psychology: Familiar Kanban Visual */}
             <div className="grid grid-cols-5 gap-6">
               
               {/* Backlog Column */}
               <div className="space-y-3">
                 <div className="text-xs font-bold text-text-subtle uppercase tracking-wider mb-3 flex items-center gap-2">
                   <ClipboardList className="w-3 h-3" />
                   Backlog
                 </div>
                 {/* Feature Card Stack */}
                 <div className="relative">
                   <div className="bg-bg-card rounded-lg p-3 border border-white/10 shadow-lg transform rotate-1 absolute opacity-30" style={{width: '100px', height: '120px'}}></div>
                   <div className="bg-bg-card rounded-lg p-3 border border-white/10 shadow-lg relative z-10" style={{width: '100px', height: '120px'}}>
                     <div className="h-1 bg-accent-fe rounded mb-2"></div>
                     <div className="text-white text-xs font-bold mb-2 leading-tight">User Portal</div>
                     <div className="flex gap-1 mb-2">
                       <div className="w-2 h-2 bg-accent-fe rounded-full"></div>
                       <div className="w-2 h-2 bg-accent-be rounded-full"></div>
                     </div>
                     <div className="bg-accent-fe text-bg w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold">5</div>
                   </div>
                 </div>
               </div>
               
               {/* In Progress Column - The Drama */}
               <div className="space-y-3">
                 <div className="text-xs font-bold text-yellow-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                   <Timer className="w-3 h-3" />
                   In Progress
                 </div>
                 {/* Feature with Deadline Pressure */}
                 <div className="bg-bg-card rounded-lg p-3 border border-yellow-400/30 shadow-lg relative transform -rotate-1 animate-pulse" style={{width: '100px', height: '120px'}}>
                   <div className="h-1 bg-yellow-400 rounded mb-2"></div>
                   <div className="text-white text-xs font-bold mb-2">API Gateway</div>
                   <div className="flex gap-1 mb-2">
                     <div className="w-2 h-2 bg-accent-be rounded-full"></div>
                     <div className="w-2 h-2 bg-accent-do rounded-full"></div>
                   </div>
                   <div className="bg-red-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold">!</div>
                   <div className="absolute -top-1 -right-1 text-[8px] text-red-400 font-mono bg-bg rounded px-1">T-1</div>
                 </div>
               </div>
               
               {/* Code Review Column - The Conflict */}
               <div className="space-y-3">
                 <div className="text-xs font-bold text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                   <ShieldAlert className="w-3 h-3" />
                   Code Review
                 </div>
                 {/* Feature Under Review */}
                 <div className="bg-bg-card rounded-lg p-3 border border-red-400/30 shadow-lg relative" style={{width: '100px', height: '120px'}}>
                   <div className="h-1 bg-red-400 rounded mb-2"></div>
                   <div className="text-white text-xs font-bold mb-2 opacity-50">Login Form</div>
                   <div className="flex gap-1 mb-2">
                     <div className="w-2 h-2 bg-accent-fe rounded-full opacity-50"></div>
                     <div className="w-2 h-2 bg-accent-be rounded-full opacity-50"></div>
                   </div>
                   {/* Tech Debt Token - Visual Drama */}
                   <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full border-2 border-red-400 flex items-center justify-center shadow-xl animate-bounce">
                     <AlertTriangle className="w-3 h-3 text-white" />
                   </div>
                   <div className="text-red-400 text-[8px] font-mono">BLOCKED</div>
                 </div>
               </div>
               
               {/* Done Column - The Victory */}
               <div className="space-y-3">
                 <div className="text-xs font-bold text-green-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                   <Check className="w-3 h-3" />
                   Shipped
                 </div>
                 {/* Completed Feature */}
                 <div className="bg-bg-card rounded-lg p-3 border border-green-400/30 shadow-lg relative transform rotate-1" style={{width: '100px', height: '120px'}}>
                   <div className="h-1 bg-green-400 rounded mb-2"></div>
                   <div className="text-white text-xs font-bold mb-2">Bug Fix</div>
                   <div className="flex gap-1 mb-2">
                     <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                   </div>
                   <div className="bg-green-400 text-bg w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold">1</div>
                   <div className="absolute -top-1 -right-1 text-[8px] text-green-400 font-mono">✓</div>
                 </div>
               </div>
               
               {/* Player/Role Section - The Strategy */}
               <div className="space-y-3">
                 <div className="text-xs font-bold text-accent-fe uppercase tracking-wider mb-3 flex items-center gap-2">
                   <Users className="w-3 h-3" />
                   You
                 </div>
                 {/* Current Role */}
                 <div className="bg-gradient-to-br from-accent-fe/20 to-accent-fe/5 rounded-lg p-3 border border-accent-fe/30 shadow-lg" style={{width: '100px', height: '120px'}}>
                   <div className="h-1 bg-accent-fe rounded mb-2"></div>
                   <div className="flex items-center gap-2 mb-3">
                     <div className="w-4 h-4 bg-accent-fe rounded flex items-center justify-center">
                       <Code2 className="w-2 h-2 text-bg" />
                     </div>
                     <div>
                       <div className="text-white text-xs font-bold">Front-End</div>
                       <div className="text-accent-fe text-[8px] font-mono">SPECIALIST</div>
                     </div>
                   </div>
                   <div className="flex gap-1 mt-2">
                     <div className="w-2 h-2 bg-accent-fe rounded-full opacity-60"></div>
                     <div className="w-2 h-2 bg-accent-be rounded-full opacity-60"></div>
                     <div className="w-2 h-2 bg-accent-db rounded-full opacity-60"></div>
                   </div>
                   <div className="text-[8px] text-accent-fe/60 font-mono mt-2">
                     "CSS is my love language."
                   </div>
                 </div>
               </div>
               
             </div>
             
             {/* Bottom Status Bar - Developer Psychology */}
             <div className="mt-6 bg-bg/80 backdrop-blur rounded-lg border border-white/10 p-3 font-mono text-xs flex justify-between items-center">
               <div className="flex items-center gap-4">
                 <span className="text-green-400">● Iteration 3</span>
                 <span className="text-yellow-400">⏱ 2 turns left</span>
                 <span className="text-accent-fe">📊 Score: 12</span>
               </div>
               <div className="flex items-center gap-2 text-text-subtle">
                 <span className="text-red-400">Warning:</span>
                 <span>Deadline approaching...</span>
                 <Coffee className="w-3 h-3" />
               </div>
             </div>
             
           </div>
           
           {/* Subtle glow effect */}
           <div className="absolute inset-0 bg-gradient-to-t from-bg/20 via-transparent to-transparent pointer-events-none"></div>
        </div>
        
        <div className="mt-8 flex items-center justify-center gap-8 text-text-subtle text-sm font-mono">
           <span>💻 Perfect for Dev Teams</span>
           <span>🎯 Strategy Meets Humor</span>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-text-subtle">
        <ChevronDown className="w-6 h-6" />
      </div>
    </div>
  );
};

const ProblemSection: React.FC = () => {
  return (
    <Section className="bg-bg-card/50">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-white">
            <span className="text-accent-do">// THE REALITY</span><br />
            Simulate the Chaos.
          </h2>
          <p className="text-text-secondary text-lg mb-6 leading-relaxed">
            You know the feeling. The sprint ends tomorrow. Your feature is "almost done"—it just needs one more review. 
            Meanwhile, someone just pushed a "small refactor" that broke your tests.
          </p>
          <p className="text-text-primary font-medium text-lg border-l-2 border-accent-fe pl-4">
            What if you could experience all that chaos... for fun?
          </p>
        </div>
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-accent-do to-accent-db rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <TerminalWindow title="sprint_planning.sh">
            <div className="text-text-secondary">
              <span className="text-accent-fe">user@dev:~$</span> ./check-status.sh<br/>
              <span className="text-text-primary">Loading sprint status...</span><br/>
              <br/>
              [<span className="text-accent-fe">OK</span>] Frontend: Login Page<br/>
              [<span className="text-accent-fe">OK</span>] Backend: API Routes<br/>
              [<span className="text-accent-do">WARN</span>] Database: Migration pending<br/>
              [<span className="text-red-500">FAIL</span>] Tests: 47 failing<br/>
              <br/>
              <span className="text-yellow-400">Warning: Deadline in 2 turns.</span><br/>
              <span className="text-accent-fe">user@dev:~$</span> <span className="animate-pulse">_</span>
            </div>
          </TerminalWindow>
        </div>
      </div>
    </Section>
  );
};

const GameMechanicsSection: React.FC = () => {
  return (
    <Section id="game">
      <div className="text-center mb-16">
        <span className="font-mono text-accent-be text-sm mb-2 block">01. SYSTEM ARCHITECTURE</span>
        <h2 className="text-3xl md:text-5xl font-heading font-bold">How It Works</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MECHANICS.map((mech, i) => (
          <div key={i} className={`p-6 rounded-xl bg-bg-card border border-white/5 transition-all duration-300 ${mech.bgHover} hover:border-white/10 group`}>
            <div className={`w-12 h-12 rounded-lg bg-bg mb-6 flex items-center justify-center border ${mech.borderColor}`}>
              <mech.icon className={`w-6 h-6 ${mech.color}`} />
            </div>
            <h3 className="text-xl font-bold font-heading mb-3 text-white">{mech.title}</h3>
            <p className="text-text-secondary leading-relaxed text-sm">{mech.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

const DeepDiveSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'roles' | 'features' | 'events' | 'tokens'>('roles');

  const tabs = [
    { id: 'roles', label: 'The Team', icon: LayoutGrid },
    { id: 'features', label: 'The Backlog', icon: FileCode },
    { id: 'events', label: 'System Logs', icon: Zap },
    { id: 'tokens', label: 'Resources', icon: Coins },
  ];

  return (
    <Section id="deep-dive" className="bg-bg-surface/10 border-y border-white/5">
      <div className="text-center mb-12">
        <span className="font-mono text-accent-fe text-sm mb-2 block">02. SYSTEM INTERNALS</span>
        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Deep Dive</h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Explore the components that make the engine run. From specialist roles to game-breaking events.
        </p>
      </div>

      {/* Tabs Header */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm transition-all ${
              activeTab === tab.id 
                ? 'bg-bg-surface border border-white/20 text-white shadow-lg' 
                : 'text-text-secondary hover:text-white hover:bg-white/5'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="min-h-[600px]">
        {activeTab === 'roles' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 justify-items-center max-w-6xl mx-auto">
            {ROLES_DETAILS.map((role, i) => (
              <RoleCard key={i} data={role} />
            ))}
          </div>
        )}

        {activeTab === 'features' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 justify-items-center">
            {FEATURE_EXAMPLES.map((feature, i) => (
              <FeatureCardComponent key={i} data={{...feature, cost: feature.cost, typeBadge: [], ability: feature.ability, description: feature.desc}} size="medium" />
            ))}
          </div>
        )}

        {activeTab === 'events' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
            {EVENT_EXAMPLES.map((event, i) => (
              <EventCard key={i} data={event} />
            ))}
          </div>
        )}

        {activeTab === 'tokens' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             {TOKEN_DETAILS.map((token, i) => (
               <TokenStack key={i} data={token} />
             ))}
          </div>
        )}
      </div>
    </Section>
  );
};

const RoleCard: React.FC<{data: any}> = ({data}) => {
  
  // FRONT-END DEVELOPER - Code Editor Style
  if (data.title === "Front-End Developer") {
    return (
      <div className="bg-bg-card text-white rounded-lg overflow-hidden shadow-2xl hover:scale-105 transition-all duration-300 relative group w-72 h-96 mx-auto border border-accent-fe/30">
        {/* VS Code style header */}
        <div className="h-8 bg-bg-surface flex items-center px-4 gap-2 border-b border-white/10">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-xs text-text-secondary ml-2 font-mono">FrontEndDev.tsx</span>
        </div>
        
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <data.icon className="w-8 h-8 text-accent-fe" />
            <div>
              <h3 className="text-base font-bold text-white">{data.title}</h3>
              <span className="text-xs text-accent-fe font-mono">{data.type}</span>
            </div>
          </div>
          
          <div className="bg-bg-surface/50 rounded p-3 mb-4 font-mono text-xs">
            <span className="text-accent-fe">// </span>
            <span className="text-text-secondary italic">{data.quote}</span>
          </div>
          
          <div>
            <div className="text-accent-fe text-xs font-mono mb-2">/** Abilities */</div>
            <div className="space-y-1">
              {Array.isArray(data.ability) && data.ability.map((line: string, i: number) => (
                <div key={i} className="text-xs text-text-primary font-mono leading-tight">{line}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // BACK-END DEVELOPER - Terminal Style
  if (data.title === "Back-End Developer") {
    return (
      <div className="bg-black text-white rounded-lg overflow-hidden shadow-2xl hover:scale-105 transition-all duration-300 relative group w-72 h-96 mx-auto border border-accent-be/30">
        {/* Terminal header */}
        <div className="h-8 bg-gray-800 flex items-center px-4 border-b border-gray-700">
          <div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div>
          <div className="w-2 h-2 rounded-full bg-yellow-500 mr-2"></div>
          <div className="w-2 h-2 rounded-full bg-green-500 mr-4"></div>
          <span className="text-xs text-gray-400 font-mono">backend@server:~$</span>
        </div>
        
        <div className="p-6 font-mono">
          <div className="mb-4">
            <span className="text-accent-be">$ whoami</span><br/>
            <span className="text-white text-sm">{data.title}</span>
          </div>
          
          <div className="mb-4">
            <span className="text-accent-be">$ echo </span>
            <span className="text-gray-300">"{data.quote}"</span>
          </div>
          
          <div className="mb-4">
            <span className="text-accent-be">$ cat abilities.txt</span>
          </div>
          
          <div className="space-y-1">
            {Array.isArray(data.ability) && data.ability.map((line: string, i: number) => (
              <div key={i} className="text-xs text-gray-300 leading-tight">{line}</div>
            ))}
          </div>
          
          <div className="mt-4">
            <span className="text-accent-be animate-pulse">█</span>
          </div>
        </div>
      </div>
    );
  }
  
  // DATABASE ENGINEER - Data Table Style
  if (data.title === "Database Engineer") {
    return (
      <div className="bg-bg-card text-white rounded-lg overflow-hidden shadow-2xl hover:scale-105 transition-all duration-300 relative group w-72 h-96 mx-auto border border-accent-db/30">
        {/* SQL Query header */}
        <div className="bg-accent-db/20 p-3 border-b border-accent-db/30">
          <div className="font-mono text-xs text-accent-db">SELECT * FROM developers WHERE role = 'DBA';</div>
        </div>
        
        <div className="p-6">
          <div className="border border-white/20 rounded mb-4">
            <div className="bg-bg-surface p-2 border-b border-white/10 font-mono text-xs text-accent-db">
              | id | name | speciality |
            </div>
            <div className="p-2 font-mono text-xs">
              | 01 | Database Eng | {data.type} |
            </div>
          </div>
          
          <div className="mb-4">
            <div className="text-accent-db text-xs font-mono mb-2">-- Comment</div>
            <div className="text-text-secondary italic text-xs">"{data.quote}"</div>
          </div>
          
          <div>
            <div className="text-accent-db text-xs font-mono mb-2">-- Stored Procedures</div>
            <div className="space-y-1">
              {Array.isArray(data.ability) && data.ability.map((line: string, i: number) => (
                <div key={i} className="text-xs text-text-primary leading-tight">{line}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // DEVOPS ENGINEER - Server Dashboard Style
  if (data.title === "DevOps Engineer") {
    return (
      <div className="bg-bg-card text-white rounded-lg overflow-hidden shadow-2xl hover:scale-105 transition-all duration-300 relative group w-72 h-96 mx-auto border border-accent-do/30">
        {/* Monitoring dashboard header */}
        <div className="bg-accent-do/20 p-3 border-b border-accent-do/30 flex items-center justify-between">
          <div className="font-mono text-xs text-accent-do">System Monitor</div>
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <div className="text-xs text-green-400 font-mono">ONLINE</div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <data.icon className="w-8 h-8 text-accent-do" />
            <div>
              <h3 className="text-base font-bold text-white">{data.title}</h3>
              <span className="text-xs text-accent-do font-mono">STATUS: ACTIVE</span>
            </div>
          </div>
          
          <div className="bg-bg-surface/50 rounded p-3 mb-4">
            <div className="text-xs text-accent-do font-mono mb-1">UPTIME_MESSAGE:</div>
            <div className="text-text-secondary italic text-xs">"{data.quote}"</div>
          </div>
          
          <div>
            <div className="text-accent-do text-xs font-mono mb-2">CAPABILITIES:</div>
            <div className="space-y-1">
              {Array.isArray(data.ability) && data.ability.map((line: string, i: number) => (
                <div key={i} className="text-xs text-text-primary leading-tight">{line}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // TEAM LEAD - GitHub Organization Style
  if (data.title === "Team Lead") {
    return (
      <div className="bg-bg-card text-white rounded-lg overflow-hidden shadow-2xl hover:scale-105 transition-all duration-300 relative group w-72 h-96 mx-auto border border-gray-400/30">
        {/* GitHub style header */}
        <div className="bg-gray-900 p-3 border-b border-gray-700 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-gray-700 flex items-center justify-center">
              <data.icon className="w-4 h-4 text-gray-300" />
            </div>
            <span className="text-sm text-gray-300 font-mono">organization/team</span>
          </div>
          <div className="px-2 py-1 bg-green-600 text-white rounded text-xs font-mono">ADMIN</div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-white font-bold text-sm">TL</div>
            <div>
              <h3 className="text-base font-bold text-white">{data.title}</h3>
              <span className="text-xs text-gray-400 font-mono">@{data.type.toLowerCase()}</span>
            </div>
            <div className="ml-auto">
              <div className="px-2 py-1 bg-gray-800 rounded text-xs text-gray-300 border border-gray-600">Following</div>
            </div>
          </div>
          
          <div className="bg-gray-900/50 rounded p-3 mb-4 border border-gray-700">
            <div className="text-gray-400 text-xs font-mono mb-1">README.md</div>
            <div className="text-gray-300 text-xs">"{data.quote}"</div>
          </div>
          
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-gray-300 text-xs font-mono">Permissions:</span>
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-green-400 text-xs">Write access</span>
            </div>
            <div className="space-y-1">
              {Array.isArray(data.ability) && data.ability.map((line: string, i: number) => (
                <div key={i} className="text-xs text-gray-300 flex items-start gap-2 leading-tight">
                  <span className="text-green-400 font-mono">+</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // QA ENGINEER - Bug Report Style
  if (data.title === "QA Engineer") {
    return (
      <div className="bg-bg-card text-white rounded-lg overflow-hidden shadow-2xl hover:scale-105 transition-all duration-300 relative group w-72 h-96 mx-auto border border-red-400/30">
        {/* Bug report header */}
        <div className="bg-red-500/20 p-3 border-b border-red-400/30">
          <div className="flex items-center justify-between">
            <div className="font-mono text-xs text-red-400">BUG REPORT #QA-001</div>
            <div className="px-2 py-1 bg-red-500 text-white rounded text-xs font-mono">CRITICAL</div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <data.icon className="w-8 h-8 text-red-400" />
            <div>
              <h3 className="text-base font-bold text-white">{data.title}</h3>
              <span className="text-xs text-red-400 font-mono">QA SPECIALIST</span>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="text-red-400 text-xs font-mono mb-1">REPRODUCTION STEPS:</div>
            <div className="text-text-secondary italic text-xs bg-bg-surface/30 p-2 rounded">"{data.quote}"</div>
          </div>
          
          <div>
            <div className="text-red-400 text-xs font-mono mb-2">TESTING CAPABILITIES:</div>
            <div className="space-y-1">
              {Array.isArray(data.ability) && data.ability.map((line: string, i: number) => (
                <div key={i} className="text-xs text-text-primary flex items-start gap-2 leading-tight">
                  <span className="text-red-400">✓</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // PRODUCT OWNER - Kanban Board Style
  if (data.title === "Product Owner") {
    return (
      <div className="bg-bg-card text-white rounded-lg overflow-hidden shadow-2xl hover:scale-105 transition-all duration-300 relative group w-72 h-96 mx-auto border border-accent-db/30">
        {/* Kanban header */}
        <div className="bg-accent-db/20 p-3 border-b border-accent-db/30">
          <div className="font-mono text-xs text-accent-db">PRODUCT BACKLOG - SPRINT 23</div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <data.icon className="w-8 h-8 text-accent-db" />
            <div>
              <h3 className="text-base font-bold text-white">{data.title}</h3>
              <span className="text-xs text-accent-db font-mono">PRODUCT OWNER</span>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-1 mb-4">
            <div className="bg-red-500/20 p-1 rounded text-xs text-center">TODO</div>
            <div className="bg-yellow-500/20 p-1 rounded text-xs text-center">DOING</div>
            <div className="bg-green-500/20 p-1 rounded text-xs text-center">DONE</div>
          </div>
          
          <div className="mb-4">
            <div className="text-accent-db text-xs font-mono mb-1">STAKEHOLDER_QUOTE:</div>
            <div className="text-text-secondary italic text-xs">"{data.quote}"</div>
          </div>
          
          <div>
            <div className="text-accent-db text-xs font-mono mb-2">PRODUCT_ABILITIES:</div>
            <div className="space-y-1">
              {Array.isArray(data.ability) && data.ability.map((line: string, i: number) => (
                <div key={i} className="text-xs text-text-primary leading-tight">{line}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // JUNIOR DEVELOPER - Learning Interface Style
  if (data.title === "Junior Developer") {
    return (
      <div className="bg-bg-card text-white rounded-lg overflow-hidden shadow-2xl hover:scale-105 transition-all duration-300 relative group w-72 h-96 mx-auto border border-yellow-400/30">
        {/* Learning platform header */}
        <div className="bg-yellow-500/20 p-3 border-b border-yellow-400/30">
          <div className="flex items-center justify-between">
            <div className="font-mono text-xs text-yellow-400">CodeAcademy - Beginner Level</div>
            <div className="text-xs text-yellow-400">Progress: 67%</div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <data.icon className="w-8 h-8 text-yellow-400" />
            <div>
              <h3 className="text-base font-bold text-white">{data.title}</h3>
              <span className="text-xs text-yellow-400 font-mono">LEARNING MODE</span>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="bg-yellow-500/10 border border-yellow-400/30 rounded p-3">
              <div className="text-yellow-400 text-xs font-mono mb-1">INTERNAL_THOUGHTS:</div>
              <div className="text-text-secondary italic text-xs">"{data.quote}"</div>
            </div>
          </div>
          
          <div>
            <div className="text-yellow-400 text-xs font-mono mb-2 flex items-center gap-2">
              <span>LEARNING_PATH:</span>
              <div className="flex gap-1">
                <div className="w-1 h-1 bg-yellow-400 rounded-full animate-pulse"></div>
                <div className="w-1 h-1 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                <div className="w-1 h-1 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
              </div>
            </div>
            <div className="space-y-1">
              {Array.isArray(data.ability) && data.ability.map((line: string, i: number) => (
                <div key={i} className="text-xs text-text-primary leading-tight">{line}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // AGILE COACH - Retrospective Style
  if (data.title === "Agile Coach") {
    return (
      <div className="bg-gradient-to-br from-orange-900/20 to-bg-card text-white rounded-lg overflow-hidden shadow-2xl hover:scale-105 transition-all duration-300 relative group w-72 h-96 mx-auto border border-accent-do/30">
        {/* Retro board header */}
        <div className="bg-accent-do/20 p-3 border-b border-accent-do/30">
          <div className="font-mono text-xs text-accent-do">SPRINT RETROSPECTIVE</div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <data.icon className="w-8 h-8 text-accent-do" />
            <div>
              <h3 className="text-base font-bold text-white">{data.title}</h3>
              <span className="text-xs text-accent-do font-mono">SCRUM MASTER</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="bg-green-500/20 p-2 rounded text-center">
              <div className="text-green-400 text-xs font-mono">WHAT WENT WELL</div>
            </div>
            <div className="bg-red-500/20 p-2 rounded text-center">
              <div className="text-red-400 text-xs font-mono">BLOCKERS</div>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="text-accent-do text-xs font-mono mb-1">COACH_WISDOM:</div>
            <div className="text-text-secondary italic text-xs bg-accent-do/10 p-2 rounded">"{data.quote}"</div>
          </div>
          
          <div>
            <div className="text-accent-do text-xs font-mono mb-2">FACILITATION_SKILLS:</div>
            <div className="space-y-1">
              {Array.isArray(data.ability) && data.ability.map((line: string, i: number) => (
                <div key={i} className="text-xs text-text-primary leading-tight">{line}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  return null;
};

const FeatureCard: React.FC<{data: any}> = ({data}) => {
  // Helper to get requirements icons
  const CostIcon = ({type, index = 0}: {type: string, index?: number}) => {
    const Icon = getIconForType(type);
    const colorClass = getColorForType(type);
    
    return (
      <div className={`w-8 h-8 rounded-full bg-bg-surface border border-white/20 flex items-center justify-center ${colorClass} mx-0.5 shadow-lg backdrop-blur`} title={type}>
         <Icon size={16} />
      </div>
    );
  };

  // Determine primary type for theming
  const getPrimaryType = () => {
    if (data.cost.includes('FE')) return 'FE';
    if (data.cost.includes('BE')) return 'BE'; 
    if (data.cost.includes('DB')) return 'DB';
    if (data.cost.includes('DO')) return 'DO';
    return 'Any';
  };

  const primaryType = getPrimaryType();
  
  // Get theme based on primary type
  const getTheme = () => {
    switch (primaryType) {
      case 'FE':
        return {
          bg: 'bg-gradient-to-br from-green-900/20 to-bg-card',
          icon: Layers,
          iconColor: 'text-accent-fe',
          pattern: 'radial-gradient(circle at 2px 2px, #10B981 1px, transparent 0)',
          decoration: 'bg-accent-fe/40',
          shadow: 'shadow-[0_0_15px_rgba(16,185,129,0.6)]'
        };
      case 'BE':
        return {
          bg: 'bg-gradient-to-br from-blue-900/20 to-bg-card',
          icon: Server,
          iconColor: 'text-accent-be',
          pattern: 'radial-gradient(circle at 1px 1px, #3B82F6 0.5px, transparent 0)',
          decoration: 'bg-accent-be/40',
          shadow: 'shadow-[0_0_15px_rgba(59,130,246,0.6)]'
        };
      case 'DB':
        return {
          bg: 'bg-gradient-to-br from-purple-900/20 to-bg-card',
          icon: Database,
          iconColor: 'text-accent-db',
          pattern: 'repeating-linear-gradient(45deg, #8B5CF6 0, #8B5CF6 1px, transparent 1px, transparent 8px)',
          decoration: 'bg-accent-db/40',
          shadow: 'shadow-[0_0_15px_rgba(139,92,246,0.6)]'
        };
      case 'DO':
        return {
          bg: 'bg-gradient-to-br from-orange-900/20 to-bg-card',
          icon: Settings,
          iconColor: 'text-accent-do',
          pattern: 'repeating-conic-gradient(from 0deg at 50% 50%, #F59E0B 0deg, #F59E0B 45deg, transparent 45deg, transparent 90deg)',
          decoration: 'bg-accent-do/40',
          shadow: 'shadow-[0_0_15px_rgba(245,158,11,0.6)]'
        };
      default:
        return {
          bg: 'bg-gradient-to-br from-gray-900/20 to-bg-card',
          icon: CircleDashed,
          iconColor: 'text-gray-400',
          pattern: 'radial-gradient(circle at 2px 2px, #6B7280 1px, transparent 0)',
          decoration: 'bg-gray-400/40',
          shadow: 'shadow-[0_0_15px_rgba(107,114,128,0.6)]'
        };
    }
  };

  const theme = getTheme();

  return (
    <div className="bg-bg-card text-white rounded-xl shadow-2xl relative overflow-hidden flex flex-col w-72 h-[420px] mx-auto transform hover:scale-105 transition-all duration-300 border border-white/10" style={{aspectRatio: '2.5/3.5'}}>
      {/* Holographic corner effect */}
      <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-accent-fe/20 to-transparent transform rotate-45 translate-x-4 -translate-y-4"></div>

      {/* Card Header with neon stripe */}
      <div className={`h-4 ${data.color.replace('border-', 'bg-')} relative ${theme.shadow}`}>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
      </div>
      
      {/* Title and Points Section */}
      <div className="px-6 py-5 border-b border-white/10 flex justify-between items-start bg-gradient-to-b from-bg-surface/50 to-transparent">
         <div className="flex-1">
            <h4 className="font-bold text-xl font-heading leading-tight text-white mb-2">{data.name}</h4>
            <span className="text-xs uppercase font-mono text-text-secondary tracking-widest font-semibold">{data.type} Feature</span>
         </div>
         <div className={`${data.color.replace('border-', 'bg-')} text-bg w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl border-2 border-white/20 shadow-xl ml-4 relative`}>
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-full"></div>
          <div className={`absolute inset-0 ${data.color.replace('border-', 'bg-')} rounded-full ${theme.shadow}`}></div>
          <span className="relative z-10 font-black">{data.points}</span>
        </div>
      </div>
      
      {/* Card Art Area - Themed */}
      <div className={`flex-1 ${theme.bg} relative overflow-hidden`}>
        {/* Type-specific pattern */}
        <div className="absolute inset-0 opacity-5" style={{backgroundImage: theme.pattern, backgroundSize: primaryType === 'DB' || primaryType === 'DO' ? '16px 16px' : '20px 20px'}}></div>
        
        {/* Central icon with type-specific styling */}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <theme.icon size={64} className={`${theme.iconColor} drop-shadow-lg`} strokeWidth={1} />
              <div className={`absolute inset-0 ${theme.iconColor} opacity-20 blur-lg rounded-full`}></div>
            </div>
        </div>

        {/* Type-specific decorative elements */}
        <div className={`absolute top-6 left-6 w-3 h-3 ${theme.decoration} rounded-full animate-pulse`}></div>
        <div className={`absolute bottom-6 right-6 w-4 h-4 border border-white/20 ${theme.decoration} rounded-full`}></div>
        <div className={`absolute top-1/2 left-4 w-2 h-2 ${theme.decoration} rounded-full`}></div>
      </div>

      {/* Requirements Section */}
      <div className="bg-bg-surface/80 backdrop-blur px-6 py-5 border-t-2 border-dashed border-white/20 relative">
         {/* Requirements label */}
         <div className="flex justify-center -mt-9 mb-4 relative z-10">
            <div className="bg-bg-card px-4 py-2 rounded-full border border-white/20 shadow-xl backdrop-blur">
                <span className="text-xs font-bold uppercase text-accent-fe tracking-wider">Requirements</span>
            </div>
         </div>
         
         {/* Cost icons */}
         <div className="flex justify-center flex-wrap gap-2 mb-5">
            {data.cost.map((c: string, i: number) => (
                <CostIcon key={i} type={c} index={i} />
            ))}
         </div>
         
         {/* Description */}
         <p className="text-sm text-center text-text-secondary leading-relaxed font-medium mb-3">
            {data.desc}
         </p>
         
         {/* Type Badge & Ability */}
         <div className="text-xs text-center">
           {data.typeBadge && data.typeBadge !== "—" && (
             <div className="mb-2">
               <span className="text-text-subtle">Type: </span>
               <span className="text-white font-mono">{data.typeBadge}</span>
             </div>
           )}
           {data.ability && data.ability !== "—" && (
             <div>
               <span className="text-text-subtle">Ability: </span>
               <span className="text-accent-fe font-mono">{data.ability}</span>
             </div>
           )}
         </div>
      </div>

      {/* Card border glow effects */}
      <div className="absolute inset-0 rounded-xl border border-white/10 pointer-events-none"></div>
      <div className={`absolute inset-0 rounded-xl border ${data.color} opacity-30 pointer-events-none shadow-lg`}></div>
    </div>
  );
};

const EventCard: React.FC<{data: any}> = ({data}) => {
  const getEventBorderColor = (type: string) => {
    switch (type) {
      case 'Positive': return 'border-green-500';
      case 'Challenge': return 'border-red-500'; 
      case 'Pacing': return 'border-yellow-500';
      default: return 'border-gray-500';
    }
  };

  const getEventBgColor = (type: string) => {
    switch (type) {
      case 'Positive': return 'from-green-500/5 to-green-500/10';
      case 'Challenge': return 'from-red-500/5 to-red-500/10';
      case 'Pacing': return 'from-yellow-500/5 to-yellow-500/10';
      default: return 'from-gray-500/5 to-gray-500/10';
    }
  };

  return (
    <div className={`bg-gradient-to-br ${getEventBgColor(data.type)} border-2 ${getEventBorderColor(data.type)} p-6 rounded-xl relative overflow-hidden group hover:scale-105 hover:shadow-xl transition-all duration-300 bg-bg-surface/90 backdrop-blur min-h-[180px] flex flex-col`}>
       {/* Background Icon */}
       <div className="absolute top-2 right-2 opacity-10 group-hover:opacity-20 transition-opacity">
         <data.icon className="w-12 h-12 text-white" />
       </div>
       
       {/* Event Type Badge */}
       <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 w-fit border-2 ${data.color} ${getEventBorderColor(data.type)}`}>
         {data.type} Event
       </div>
       
       {/* Event Name */}
       <h4 className="text-lg font-bold text-white mb-3 leading-tight group-hover:text-accent-fe transition-colors">{data.name}</h4>
       
       {/* Description */}
       <p className="text-text-secondary text-sm leading-relaxed mb-4">{data.desc}</p>
       
       {/* Effect */}
       {data.effect && (
         <div className="bg-bg-surface/50 rounded p-3 border border-white/10">
           <div className="text-xs text-text-subtle mb-1 uppercase tracking-wider">Effect:</div>
           <div className="text-white text-sm font-medium">{data.effect}</div>
         </div>
       )}
       
       {/* Bottom accent line */}
       <div className={`h-1 rounded-full mt-4 ${data.color.replace('text-', 'bg-')} opacity-50 group-hover:opacity-100 transition-opacity`}></div>
    </div>
  );
};

const TokenStack: React.FC<{data: any}> = ({data}) => (
  <div className="flex flex-col items-center text-center p-6 rounded-xl bg-bg-card border border-white/5 hover:border-white/10 transition-colors group">
    {/* Resource Side Stack */}
    <div className="relative w-16 h-16 mb-4">
        <div className={`absolute bottom-0 left-0 right-0 h-16 rounded-full ${data.color} border-4 border-dashed border-black/20 shadow-lg transform translate-y-2 scale-95 opacity-50`}></div>
        <div className={`absolute bottom-1 left-0 right-0 h-16 rounded-full ${data.color} border-4 border-dashed border-black/20 shadow-lg transform translate-y-1 scale-95 opacity-80`}></div>
        <div className={`absolute bottom-2 left-0 right-0 h-16 rounded-full ${data.color} border-4 border-dashed border-black/20 shadow-xl flex items-center justify-center group-hover:-translate-y-1 transition-transform`}>
             <div className="w-10 h-10 rounded-full border-2 border-white/20 flex items-center justify-center">
               {data.name === 'Front-End' && <Layers className="w-5 h-5 text-bg" />}
               {data.name === 'Back-End' && <Server className="w-5 h-5 text-bg" />}
               {data.name === 'Database' && <Database className="w-5 h-5 text-bg" />}
               {data.name === 'DevOps' && <Settings className="w-5 h-5 text-bg" />}
             </div>
        </div>
    </div>
    <div className="text-[8px] text-text-subtle font-mono mb-3">RESOURCE SIDE</div>
    
    {/* Warning Side Stack */}
    <div className="relative w-16 h-16 mb-4">
        <div className="absolute bottom-0 left-0 right-0 h-16 rounded-full bg-red-500 border-4 border-dashed border-black/20 shadow-lg transform translate-y-2 scale-95 opacity-50"></div>
        <div className="absolute bottom-1 left-0 right-0 h-16 rounded-full bg-red-500 border-4 border-dashed border-black/20 shadow-lg transform translate-y-1 scale-95 opacity-80"></div>
        <div className="absolute bottom-2 left-0 right-0 h-16 rounded-full bg-red-500 border-4 border-dashed border-black/20 shadow-xl flex items-center justify-center group-hover:-translate-y-1 transition-transform">
             <div className="w-10 h-10 rounded-full border-2 border-white/20 flex items-center justify-center">
               <AlertTriangle className="w-5 h-5 text-white" />
             </div>
        </div>
    </div>
    <div className="text-[8px] text-text-subtle font-mono mb-3">WARNING SIDE</div>
    
    <h4 className="font-bold text-white mb-1">{data.name}</h4>
    <p className="text-xs text-text-subtle leading-relaxed">{data.desc}</p>
  </div>
);

const AllCardsSection: React.FC = () => {
  const [activeCardTab, setActiveCardTab] = useState<'features' | 'events' | 'roles'>('features');
  const [activeFeatureCategory, setActiveFeatureCategory] = useState<'trivial' | 'small' | 'simple' | 'medium' | 'complex' | 'epic'>('trivial');
  const [activeEventCategory, setActiveEventCategory] = useState<'positive' | 'challenge' | 'catchup' | 'pacing'>('positive');

  const cardTabs = [
    { id: 'features', label: 'All Features', icon: FileCode, count: Object.values(featuresData).flat().length },
    { id: 'events', label: 'All Events', icon: Zap, count: Object.values(eventsData).flat().length },
    { id: 'roles', label: 'All Roles', icon: Users, count: [...rolesData.specialists, ...rolesData.generalists].length },
  ];

  const featureCategories = [
    { id: 'trivial', label: 'Trivial (1pt)', count: featuresData.trivial.length },
    { id: 'small', label: 'Small (2pt)', count: featuresData.small.length },
    { id: 'simple', label: 'Simple (3pt)', count: featuresData.simple.length },
    { id: 'medium', label: 'Medium (5pt)', count: featuresData.medium.length },
    { id: 'complex', label: 'Complex (8pt)', count: featuresData.complex.length },
    { id: 'epic', label: 'Epic (13pt)', count: featuresData.epic.length },
  ];

  const eventCategories = [
    { id: 'positive', label: 'Positive', count: eventsData.positive.length },
    { id: 'challenge', label: 'Challenge', count: eventsData.challenge.length },
    { id: 'catchup', label: 'Catch-Up', count: eventsData.catchup.length },
    { id: 'pacing', label: 'Pacing', count: eventsData.pacing.length },
  ];

  return (
    <Section id="all-cards" className="bg-bg-surface/10 border-y border-white/5">
      <div className="text-center mb-12">
        <span className="font-mono text-accent-fe text-sm mb-2 block">03. COMPLETE REFERENCE</span>
        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">All Game Cards</h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Every card in the game with complete details, abilities, and mechanics.
        </p>
      </div>

      {/* Main Card Type Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {cardTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveCardTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm transition-all ${
              activeCardTab === tab.id 
                ? 'bg-bg-surface border border-white/20 text-white shadow-lg' 
                : 'text-text-secondary hover:text-white hover:bg-white/5'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
            <span className="px-2 py-1 bg-white/10 rounded text-xs">{tab.count}</span>
          </button>
        ))}
      </div>

      {/* Content Areas */}
      <div className="min-h-[800px]">
        {activeCardTab === 'features' && (
          <div>
            {/* Feature Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {featureCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveFeatureCategory(cat.id as any)}
                  className={`px-4 py-2 rounded-lg text-sm transition-all ${
                    activeFeatureCategory === cat.id 
                      ? 'bg-accent-fe text-bg font-bold' 
                      : 'text-text-secondary hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              ))}
            </div>

            {/* Feature Cards Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-items-center">
              {(featuresData as any)[activeFeatureCategory]?.map((feature: any, i: number) => (
                <FeatureCardComponent key={i} data={feature} size="medium" />
              ))}
            </div>
          </div>
        )}

        {activeCardTab === 'events' && (
          <div>
            {/* Event Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {eventCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveEventCategory(cat.id as any)}
                  className={`px-4 py-2 rounded-lg text-sm transition-all ${
                    activeEventCategory === cat.id 
                      ? 'bg-accent-be text-bg font-bold' 
                      : 'text-text-secondary hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              ))}
            </div>

            {/* Event Cards Grid - Match System Logs Format */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-7xl mx-auto">
              {(eventsData as any)[activeEventCategory]?.map((event: any, i: number) => {
                // Map event type to display format
                const typeDisplay = activeEventCategory.charAt(0).toUpperCase() + activeEventCategory.slice(1);
                
                // Get icon based on event name (using already imported icons)
                const getEventIcon = (name: string) => {
                  switch (name) {
                    case 'Context Switch': return AlertTriangle;
                    case 'Focused Work': return Zap;
                    case 'Sprint Deadline': return Timer;
                    case 'Team Morale': return Coffee;
                    case 'Legacy Code': return Bug;
                    case 'Rally': return ArrowUpCircle;
                    case 'Resource Surplus': return Layers;
                    case 'Crunch Time': return Flame;
                    default: return Zap;
                  }
                };
                
                // Get color based on type
                const getEventColor = (type: string) => {
                  switch (type) {
                    case 'positive': return 'text-green-500';
                    case 'challenge': return 'text-red-500';
                    case 'pacing': return 'text-yellow-400';
                    case 'catchup': return 'text-blue-400';
                    default: return 'text-gray-400';
                  }
                };
                
                return (
                  <EventCard key={i} data={{
                    ...event, 
                    type: typeDisplay, 
                    icon: getEventIcon(event.name), 
                    color: getEventColor(activeEventCategory),
                    desc: event.description
                  }} />
                );
              })}
            </div>
          </div>
        )}

        {activeCardTab === 'roles' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 justify-items-center max-w-6xl mx-auto">
            {ROLES_DETAILS.map((role, i) => (
              <RoleCard key={i} data={role} />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
};

const RulesSection: React.FC = () => {
  const [activeRuleTab, setActiveRuleTab] = useState<'overview' | 'setup' | 'turns' | 'mechanics' | 'winning'>('overview');

  const ruleTabs = [
    { id: 'overview', label: 'Game Overview', icon: LayoutGrid },
    { id: 'setup', label: 'Setup', icon: Settings },
    { id: 'turns', label: 'Turn Structure', icon: ArrowRight },
    { id: 'mechanics', label: 'Key Mechanics', icon: Cpu },
    { id: 'winning', label: 'Winning', icon: Trophy },
  ];

  return (
    <Section id="rules" className="bg-bg-card/30">
      <div className="text-center mb-12">
        <span className="font-mono text-accent-db text-sm mb-2 block">04. DOCUMENTATION</span>
        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Complete Rules</h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          Everything you need to know to play DEADLINE, from setup to victory.
        </p>
      </div>

      {/* Rules Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {ruleTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveRuleTab(tab.id as any)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-mono text-sm transition-all ${
              activeRuleTab === tab.id 
                ? 'bg-bg-surface border border-white/20 text-white shadow-lg' 
                : 'text-text-secondary hover:text-white hover:bg-white/5'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Rules Content */}
      <div className="max-w-4xl mx-auto">
        {activeRuleTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-bg-card rounded-xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-4">{rulesData.gameOverview.title}</h3>
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-accent-fe text-xl font-bold">{rulesData.gameOverview.players}</div>
                  <div className="text-text-secondary text-sm">Players</div>
                </div>
                <div className="text-center">
                  <div className="text-accent-be text-xl font-bold">{rulesData.gameOverview.age}</div>
                  <div className="text-text-secondary text-sm">Age</div>
                </div>
                <div className="text-center">
                  <div className="text-accent-do text-xl font-bold">{rulesData.gameOverview.duration}</div>
                  <div className="text-text-secondary text-sm">Duration</div>
                </div>
              </div>
              <p className="text-text-primary text-lg">{rulesData.gameOverview.objective}</p>
            </div>

            <div className="bg-bg-card rounded-xl p-8 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent-fe" />
                Key Numbers
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(rulesData.keyNumbers).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="text-white text-lg font-bold">{value}</div>
                    <div className="text-text-secondary text-xs capitalize">{key.replace(/([A-Z])/g, ' $1').toLowerCase()}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeRuleTab === 'setup' && (
          <div className="bg-bg-card rounded-xl p-8 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6">Game Setup</h3>
            <div className="space-y-4">
              {rulesData.setupRules.map((rule, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-accent-fe text-bg flex items-center justify-center text-sm font-bold">
                    {i + 1}
                  </div>
                  <p className="text-text-primary flex-1">{rule}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeRuleTab === 'turns' && (
          <div className="space-y-6">
            {rulesData.turnStructure.map((phase, i) => (
              <div key={i} className="bg-bg-card rounded-xl p-6 border border-white/10">
                <h4 className="text-lg font-bold text-white mb-3">{phase.phase}</h4>
                <p className="text-text-primary">{phase.description}</p>
              </div>
            ))}
          </div>
        )}

        {activeRuleTab === 'mechanics' && (
          <div className="space-y-6">
            {Object.entries(rulesData.keyMechanics).map(([key, value]) => (
              <div key={key} className="bg-bg-card rounded-xl p-6 border border-white/10">
                <h4 className="text-lg font-bold text-white mb-3 capitalize">{key.replace(/([A-Z])/g, ' $1')}</h4>
                <p className="text-text-primary">{value}</p>
              </div>
            ))}
          </div>
        )}

        {activeRuleTab === 'winning' && (
          <div className="space-y-6">
            <div className="bg-bg-card rounded-xl p-8 border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-6">Victory Conditions</h3>
              <div className="space-y-4">
                {Object.entries(rulesData.winConditions).map(([key, value]) => (
                  <div key={key}>
                    <h4 className="text-lg font-bold text-accent-fe mb-2 capitalize">{key.replace(/([A-Z])/g, ' $1')}</h4>
                    <p className="text-text-primary">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-bg-card rounded-xl p-8 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-6">Achievement Bonuses</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {rulesData.achievements.map((achievement, i) => (
                  <div key={i} className="bg-bg-surface/50 rounded-lg p-4 border border-white/10">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-white">{achievement.name}</h4>
                      <span className="text-accent-fe font-bold">+{achievement.points}</span>
                    </div>
                    <p className="text-text-secondary text-sm">{achievement.requirement}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
};

const ComponentsSection: React.FC = () => {
  return (
    <Section id="components" className="bg-bg-surface/30 border-y border-white/5">
       <div className="text-center mb-16">
        <span className="font-mono text-accent-db text-sm mb-2 block">05. PACKAGE.JSON</span>
        <h2 className="text-3xl md:text-5xl font-heading font-bold">What's in the Box</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Game Box Preview */}
        <div className="relative">
          {/* Box Shadow */}
          <div className="absolute -bottom-4 -right-4 w-full h-full bg-black/20 rounded-lg transform rotate-1"></div>
          
          {/* Game Box */}
          <div className="relative bg-gradient-to-br from-gray-900 to-black border-2 border-gray-700 rounded-lg h-[400px] overflow-hidden transform -rotate-1 shadow-2xl">
            
            {/* Box Top Design */}
            <div className="relative h-full p-6 flex flex-col">
              
              {/* Title Section */}
              <div className="text-center mb-6">
                <div className="text-white font-bold text-4xl tracking-tight mb-2">S.D. DEADLINE</div>
                <div className="text-accent-fe font-mono text-sm mb-2 tracking-wider">SOFTWARE DEVELOPMENT DEADLINE</div>
                <div className="text-gray-400 text-sm">The Board Game</div>
              </div>

              {/* Center Feature Art */}
              <div className="flex-1 flex items-center justify-center">
                <div className="relative">
                  {/* Code Window */}
                  <div className="w-48 h-32 bg-gray-800 rounded border border-gray-600 shadow-xl">
                    <div className="h-6 bg-gray-700 rounded-t flex items-center px-3 gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="text-gray-400 text-xs ml-2 font-mono">main.js</div>
                    </div>
                    <div className="p-3 font-mono text-xs leading-relaxed">
                      <div className="text-accent-fe">function deploy() &#123;</div>
                      <div className="text-gray-400 ml-4">// Ship it!</div>
                      <div className="text-accent-do ml-4">return success;</div>
                      <div className="text-accent-fe">&#125;</div>
                    </div>
                  </div>
                  
                  {/* Floating Elements - Dual-Sided Tokens */}
                  <div className="absolute -top-2 -right-2 relative">
                    {/* Warning Side Token */}
                    <div className="w-6 h-6 bg-red-500 rounded-full border-2 border-red-400 flex items-center justify-center shadow-lg">
                      <div className="text-white text-[10px] font-bold">!</div>
                    </div>
                    <div className="absolute -bottom-1 -right-1 text-[6px] text-text-subtle font-mono">TECH DEBT</div>
                  </div>
                  <div className="absolute -bottom-2 -left-2 relative">
                    {/* Resource Side Token */}
                    <div className="w-6 h-6 bg-accent-fe rounded-full border-2 border-white/20 flex items-center justify-center shadow-lg">
                      <Layers className="w-3 h-3 text-bg" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 text-[6px] text-text-subtle font-mono">RESOURCE</div>
                  </div>
                </div>
              </div>

              {/* Bottom Info */}
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-white font-bold text-lg">2-6</div>
                  <div className="text-gray-400 text-xs">PLAYERS</div>
                </div>
                <div>
                  <div className="text-white font-bold text-lg">60-90</div>
                  <div className="text-gray-400 text-xs">MINUTES</div>
                </div>
                <div>
                  <div className="text-white font-bold text-lg">12+</div>
                  <div className="text-gray-400 text-xs">AGE</div>
                </div>
              </div>

            </div>

            {/* Box Edge */}
            <div className="absolute right-0 top-0 w-2 h-full bg-gradient-to-b from-gray-600 to-gray-800"></div>
            
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {COMPONENTS_LIST.map((item, i) => (
            <div key={i} className="flex flex-col p-4 rounded-lg bg-bg-card border border-white/5 hover:border-white/20 transition-colors">
              <span className="text-3xl font-heading font-bold text-white mb-1">{item.count}</span>
              <span className="text-accent-fe font-mono text-xs mb-1 uppercase tracking-wider">{item.name}</span>
              <span className="text-text-subtle text-sm">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

const HowToPlaySection: React.FC = () => {
  return (
    <Section id="how-to-play">
       <div className="text-center mb-16">
        <span className="font-mono text-accent-fe text-sm mb-2 block">06. DOCUMENTATION</span>
        <h2 className="text-3xl md:text-5xl font-heading font-bold">The Loop</h2>
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Connecting Line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent"></div>

        <div className="space-y-12">
          {STEPS.map((step, i) => (
            <div key={i} className={`relative flex flex-col md:flex-row gap-8 ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-bg border-4 border-bg-surface z-10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-accent-fe"></div>
              </div>

              {/* Content */}
              <div className="ml-12 md:ml-0 md:w-1/2 pl-0 md:px-8">
                 <div className={`p-6 rounded-xl bg-bg-card border border-white/5 hover:border-accent-fe/30 transition-colors duration-300 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className={`flex items-center gap-3 mb-4 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                       <step.icon className="w-5 h-5 text-accent-fe" />
                       <span className="font-mono text-xs text-text-subtle">STEP {step.step}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{step.desc}</p>
                 </div>
              </div>
              <div className="hidden md:block md:w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

const SocialProofSection: React.FC = () => {
  return (
    <Section className="bg-bg-surface/30">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Approved by Seniors</h2>
        <p className="text-text-secondary">Tested by 200+ developers, managers, and designers.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <div key={i} className="bg-bg-card p-8 rounded-xl border border-white/5 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
            <div className="mb-6">
              <div className="flex gap-1 mb-4 text-accent-fe">★★★★★</div>
              <p className="text-text-primary italic leading-relaxed">"{t.quote}"</p>
            </div>
            <div className="flex items-center gap-4 border-t border-white/5 pt-6">
              <img src={t.avatar} alt={t.author} className="w-10 h-10 rounded-full bg-bg-surface border border-white/10 transition-all hover:border-accent-fe/50" />
              <div>
                <div className="font-bold text-white text-sm">{t.author}</div>
                <div className="text-xs text-text-subtle font-mono">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

const CreatorSection: React.FC = () => {
  const handleSocialClick = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log("Navigating to social profile...");
  };

  return (
    <Section className="border-t border-white/5">
      <div className="max-w-4xl mx-auto bg-bg-card rounded-2xl overflow-hidden border border-white/5 flex flex-col md:flex-row">
        <div className="md:w-1/3 relative min-h-[300px] md:min-h-0 bg-gradient-to-br from-accent-fe to-accent-be flex items-center justify-center">
           <div className="w-32 h-32 rounded-full bg-white/10 border border-white/20 flex items-center justify-center backdrop-blur">
             <div className="text-6xl font-bold text-white">G</div>
           </div>
        </div>
        <div className="p-8 md:w-2/3 flex flex-col justify-center">
          <div className="inline-block px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono text-accent-fe mb-4 w-fit">
            // THE DESIGNER
          </div>
          <h3 className="text-2xl font-heading font-bold text-white mb-2">{CREATOR_INFO.name}</h3>
          <p className="text-sm font-mono text-text-subtle mb-4">{CREATOR_INFO.role}</p>
          <p className="text-text-secondary leading-relaxed mb-6">
            "{CREATOR_INFO.bio}"
          </p>
          <div className="flex gap-4">
            <a href="#" onClick={handleSocialClick} className="text-text-subtle hover:text-white transition-colors"><Twitter className="w-5 h-5"/></a>
            <a href="#" onClick={handleSocialClick} className="text-text-subtle hover:text-white transition-colors"><Linkedin className="w-5 h-5"/></a>
            <a href="#" onClick={handleSocialClick} className="text-text-subtle hover:text-white transition-colors"><Github className="w-5 h-5"/></a>
          </div>
        </div>
      </div>
    </Section>
  );
};

const FAQSection: React.FC = () => {
  return (
    <Section id="faq">
      <div className="grid md:grid-cols-12 gap-12">
        <div className="md:col-span-4">
           <h2 className="text-3xl font-heading font-bold mb-4">Questions?</h2>
           <p className="text-text-secondary mb-6">Can't find the answer? <a href="#" onClick={(e) => e.preventDefault()} className="text-accent-fe hover:underline">Check the wiki.</a></p>
        </div>
        <div className="md:col-span-8 space-y-4">
          {FAQS.map((faq, i) => (
            <FaqItem key={i} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </Section>
  );
};

const FaqItem: React.FC<{question: string, answer: string}> = ({question, answer}) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-white/10 rounded-lg bg-bg-card overflow-hidden">
      <button 
        className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-medium text-white">{question}</span>
        <ChevronDown className={`w-5 h-5 text-text-secondary transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="px-6 pb-6 pt-0 text-text-secondary leading-relaxed border-t border-white/5 bg-black/20 mt-4 pt-4">
          {answer}
        </div>
      )}
    </div>
  );
};

const CTASection: React.FC = () => {
  return (
    <section id="cta" className="py-24 px-4 bg-gradient-to-b from-bg to-bg-card relative overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 opacity-5" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '20px 20px'}}></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-accent-fe/5 blur-[100px] rounded-full pointer-events-none" />

      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
          Ready to Ship?
        </h2>
        <p className="text-xl text-text-secondary mb-10 max-w-2xl mx-auto">
          Join the sprint. Back DEADLINE today and get the exclusive "Legacy Code" expansion pack for free.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="w-full sm:w-auto h-14 text-lg px-10 shadow-[0_0_40px_-10px_rgba(16,185,129,0.5)] hover:shadow-[0_0_50px_-10px_rgba(16,185,129,0.7)]" onClick={() => window.open('https://kickstarter.com', '_blank')}>
            Pre-Order Now - $45
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto h-14">
            Join Waitlist
          </Button>
        </div>
        <p className="mt-6 text-xs text-text-subtle font-mono">
          Ships Worldwide • 100% Satisfaction Guarantee • No Merge Conflicts
        </p>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  const { scrollToId } = useSmoothScroll();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, action: string) => {
    e.preventDefault();
    if (action.startsWith('#')) {
      scrollToId(action);
    } else {
      let url = '';
      switch(action) {
        case 'twitter': url = 'https://twitter.com'; break;
        case 'website': url = 'https://deadlinegame.com'; break;
        case 'kickstarter': url = 'https://kickstarter.com'; break;
        case 'discord': url = 'https://discord.com'; break;
        case 'bgg': url = 'https://boardgamegeek.com'; break;
        case 'github': url = 'https://github.com'; break;
        default: console.log(`Navigating to ${action}`); return;
      }
      window.open(url, '_blank');
    }
  };

  return (
    <footer className="bg-bg border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <a href="#" onClick={(e) => handleLinkClick(e, '#')} className="text-2xl font-heading font-bold tracking-tighter text-white mb-4 block">
              S.D. DEADLINE<span className="text-accent-fe">_</span>
            </a>
            <p className="text-text-secondary max-w-xs mb-6">
              The board game that turns your 9-5 trauma into tabletop triumph. Designed by devs, for everyone.
            </p>
            <div className="flex gap-4">
               <a href="#" onClick={(e) => handleLinkClick(e, 'twitter')} className="w-10 h-10 rounded-full bg-bg-surface flex items-center justify-center text-text-secondary hover:text-white hover:bg-accent-be transition-all">
                  <Twitter className="w-5 h-5" />
               </a>
               <a href="#" onClick={(e) => handleLinkClick(e, 'kickstarter')} className="w-10 h-10 rounded-full bg-bg-surface flex items-center justify-center text-text-secondary hover:text-white hover:bg-accent-db transition-all">
                  <ExternalLink className="w-5 h-5" />
               </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-4">Product</h4>
            <ul className="space-y-2 text-text-secondary">
              <li><a href="#game" onClick={(e) => handleLinkClick(e, '#game')} className="hover:text-accent-fe transition-colors">The Game</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'pdf')} className="hover:text-accent-fe transition-colors">Rulebook (PDF)</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'press')} className="hover:text-accent-fe transition-colors">Press Kit</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'changelog')} className="hover:text-accent-fe transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Community</h4>
            <ul className="space-y-2 text-text-secondary">
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'discord')} className="hover:text-accent-fe transition-colors">Discord</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'kickstarter')} className="hover:text-accent-fe transition-colors">Kickstarter</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'bgg')} className="hover:text-accent-fe transition-colors">BoardGameGeek</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-accent-fe transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-text-subtle font-mono">
          <div className="flex items-center gap-1 mb-4 md:mb-0">
            <Copyright className="w-3 h-3" /> 2023 Deadline Games LLC. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" onClick={(e) => handleLinkClick(e, 'privacy')} className="hover:text-text-primary">Privacy Policy</a>
            <a href="#" onClick={(e) => handleLinkClick(e, 'terms')} className="hover:text-text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text-primary selection:bg-accent-fe selection:text-bg font-sans">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <GameMechanicsSection />
      <DeepDiveSection />
      <AllCardsSection />
      <RulesSection />
      <ComponentsSection />
      <HowToPlaySection />
      <SocialProofSection />
      <CreatorSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  );
}