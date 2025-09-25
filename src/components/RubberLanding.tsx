import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu, ChevronRight, Play, Network, ArrowRight, Brain, Target, Layers } from 'lucide-react';

interface RubberLandingProps {
  onNavigateToDemo?: () => void;
}

export default function RubberLanding({ onNavigateToDemo }: RubberLandingProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Platform', href: '#platform' },
    { name: 'Models', href: '#models' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Developers', href: '#developers' },
    { name: 'Pricing', href: '#pricing' }
  ];

  const features = [
    {
      icon: Brain,
      title: 'Intelligent Model Selection',
      description: 'RUBBER automatically analyzes your task and selects the optimal LLM from GPT-4, Claude, Gemini, and more for peak performance.'
    },
    {
      icon: Target,
      title: 'Task-Specific Optimization',
      description: 'Each request is routed to specialized models - coding tasks to CodeLlama, creative work to GPT-4, analysis to Claude.'
    },
    {
      icon: Network,
      title: 'Multi-Model Orchestration',
      description: 'Seamlessly coordinate multiple LLMs for complex projects, combining their unique strengths in a single workflow.'
    },
    {
      icon: Layers,
      title: 'Unified API Interface',
      description: 'One API call access to 15+ world-class LLMs with automatic fallbacks, load balancing, and cost optimization.'
    }
  ];

  const supportedModels = [
    { name: 'GPT-4 Turbo', specialty: 'General Intelligence', color: 'from-green-500 to-emerald-600' },
    { name: 'Claude 3 Opus', specialty: 'Complex Reasoning', color: 'from-orange-500 to-red-500' },
    { name: 'Gemini Ultra', specialty: 'Multimodal Tasks', color: 'from-blue-500 to-indigo-600' },
    { name: 'CodeLlama', specialty: 'Code Generation', color: 'from-purple-500 to-violet-600' },
    { name: 'Llama 2', specialty: 'Open Source', color: 'from-cyan-500 to-blue-500' },
    { name: 'PaLM 2', specialty: 'Mathematical Reasoning', color: 'from-pink-500 to-rose-500' }
  ];

  const stats = [
    { value: '15+', label: 'LLM Models Integrated' },
    { value: '99.9%', label: 'Model Availability' },
    { value: '200ms', label: 'Avg. Routing Time' },
    { value: '40%', label: 'Cost Reduction vs Direct API' }
  ];

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      {/* Background patterns */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.5), transparent)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(148, 163, 184, 0.15) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />

    
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-lg shadow-sm border-b border-slate-200/50' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-9 h-9 bg-gradient-to-r from-violet-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
                  <Network className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              <div>
                <span className="text-2xl font-bold text-slate-900 tracking-tight">RUBBER</span>
                <div className="text-xs text-violet-600 font-semibold tracking-wider">INTELLIGENT ROUTING</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-slate-700 hover:text-slate-900 px-3 py-2 text-sm font-medium transition-colors duration-200 relative group"
                >
                  {item.name}
                  <div className="absolute bottom-0 left-3 right-3 h-0.5 bg-violet-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"></div>
                </a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-3">
              <button className="text-slate-700 hover:text-slate-900 px-4 py-2 text-sm font-medium transition-colors duration-200">
                Sign In
              </button>
              <button className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow-md flex items-center space-x-2">
                <span>Try RUBBER</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-slate-700 hover:text-slate-900 p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-slate-200 bg-white">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block px-3 py-2 text-base font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                ))}
                <div className="px-3 py-3 border-t border-slate-200 mt-3 space-y-2">
                  <button className="w-full text-left px-3 py-2 text-base font-medium text-slate-700">
                    Sign In
                  </button>
                  <button className="w-full bg-gradient-to-r from-violet-600 to-purple-600 text-white px-6 py-3 rounded-lg text-sm font-semibold">
                    Try RUBBER
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center bg-violet-50 text-violet-700 px-4 py-2 rounded-full text-sm font-medium mb-8 border border-violet-200">
              <Cpu className="w-4 h-4 mr-2" />
              Intelligent LLM Router • Always Selects the Perfect Model
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-600 tracking-tight">
                RUBBER
              </span>
              <span className="block text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-700 mt-2">
                Routes Your Tasks to the Right LLM
              </span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-10 max-w-3xl mx-auto">
              Stop guessing which AI model to use. RUBBER intelligently analyzes your project requirements and 
              automatically connects you with the optimal LLM from GPT-4, Claude, Gemini, and 12+ other world-class models.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <button className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl flex items-center space-x-2 group">
                <span>Start Routing</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <button
                onClick={onNavigateToDemo} // <- this line
                className="flex items-center space-x-3 text-slate-700 hover:text-slate-900 px-8 py-4 rounded-xl border-2 border-slate-200 hover:border-slate-300 transition-all duration-200 group">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-violet-50 transition-colors duration-200">
                    <Play className="w-4 h-4 ml-1 text-slate-600 group-hover:text-violet-600" />
                </div>
                <span className="text-lg font-medium">See Demo</span>
                </button>

            </div>

            {/* Trust indicators */}
            <div className="text-center">
              <p className="text-sm text-slate-500 mb-6">Trusted performance metrics</p>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 items-center">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                    <div className="text-sm text-slate-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Models Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-4">
              World-Class LLMs at Your Fingertips
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              RUBBER connects to the industrys most powerful language models
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {supportedModels.map((model, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 border border-slate-200 group">
                <div className={`w-10 h-10 bg-gradient-to-r ${model.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <Cpu className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {model.name}
                </h3>
                <p className="text-slate-600 text-sm">
                  Optimized for {model.specialty}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
              How RUBBER Works
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Intelligent task analysis and model selection in milliseconds
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-violet-100 to-purple-100 rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-200">
                    <Icon className="w-8 h-8 text-violet-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-violet-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Stop Model Guesswork. Start Smart Routing.
          </h2>
          <p className="text-xl text-violet-100 mb-10">
            Let RUBBER automatically select the perfect LLM for every task. 
            Better results, lower costs, zero configuration.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-violet-600 hover:bg-gray-50 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl">
              Start Free Trial
            </button>
            <button className="text-white border-2 border-white/30 hover:border-white/50 hover:bg-white/10 px-8 py-4 rounded-xl text-lg font-medium transition-all duration-200">
              View Documentation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}