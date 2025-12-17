// src/pages/HomePage.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Terminal, Code2, ArrowRight, Zap, Target, Award, ChevronRight, Activity, Wifi, Server, Eye, Lock, CheckCircle2 } from 'lucide-react';
import { StorageService } from '../services/storageService';

function HomePage({ darkMode }) {
  const profile = StorageService.getProfile();
  const stats = StorageService.getStats();
  const skills = StorageService.getSkills().slice(0, 8);
  const achievements = StorageService.getAchievements().slice(0, 3);

  // Mouse tracking for glow effect
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Animated Background - Binary Rain Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const binary = '01';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    let animationFrame;

    const draw = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0ff';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = binary.charAt(Math.floor(Math.random() * binary.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      animationFrame = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className={`relative ${darkMode ? 'bg-black' : 'bg-gray-50'}`}>
      {/* Animated Binary Rain Background */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none opacity-5 z-0"
      />

      {/* Mouse Glow Effect - BEHIND everything */}
      <div 
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(6, 181, 212, 0.25), transparent 80%)`
        }}
      />

      {/* HERO SECTION - Terminal Style */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Side - Main Content */}
            <div className="lg:col-span-7 space-y-8">
              {/* Status Bar */}
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2 px-3 py-1 bg-green-500 bg-opacity-10 border border-green-500 rounded-full">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-green-400 font-mono">ONLINE</span>
                </div>
                <div className={`flex items-center space-x-2 font-mono text-xs ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                  <Activity className="w-4 h-4" />
                  <span>Status: Active Hunting</span>
                </div>
              </div>

              {/* Main Title */}
              <div>
                <h1 className={`text-5xl sm:text-6xl lg:text-7xl font-black mb-4 leading-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  <span className="text-cyan-400">&gt;_</span> {profile.name}
                </h1>
                <p className={`text-2xl sm:text-3xl font-semibold mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {profile.title}
                </p>
                <p className={`text-lg max-w-2xl leading-relaxed ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                  Penetration testing specialist with expertise in web application security. 
                  Actively hunting vulnerabilities on bug bounty platforms.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/projects"
                  className="group px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded font-bold text-lg flex items-center justify-center space-x-2 transition-all"
                >
                  <Terminal className="w-5 h-5" />
                  <span>View Projects</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className={`px-8 py-4 border rounded font-bold text-lg transition-all ${
                    darkMode 
                      ? 'bg-gray-900 border-gray-700 hover:border-cyan-500 text-white' 
                      : 'bg-white border-gray-300 hover:border-cyan-500 text-gray-900'
                  }`}
                >
                  Hire Me
                </Link>
              </div>
            </div>

            {/* Right Side - Terminal Window */}
            <div className="lg:col-span-5">
              <div className={`rounded-lg border overflow-hidden shadow-2xl ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
                {/* Terminal Header */}
                <div className={`px-4 py-3 flex items-center justify-between border-b ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-100 border-gray-200'}`}>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className={`text-sm font-mono ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>security@terminal</span>
                  <Terminal className={`w-4 h-4 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
                </div>

                {/* Terminal Content */}
                <div className="p-6 font-mono text-sm space-y-3">
                  <div className="text-green-400">$ cat hacker.info</div>
                  <div className={`space-y-1 pl-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    <div>Name: <span className={darkMode ? 'text-white' : 'text-gray-900'}>{profile.name}</span></div>
                    <div>Role: <span className="text-cyan-400">Ethical Hacker</span></div>
                    <div>Location: <span className={darkMode ? 'text-white' : 'text-gray-900'}>{profile.location}</span></div>
                    <div>Status: <span className="text-green-400">Active</span></div>
                  </div>

                  <div className="text-green-400 mt-4">$ ./stats.sh --bounty</div>
                  <div className={`space-y-1 pl-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    <div className="flex justify-between">
                      <span>Total Reports:</span>
                      <span className="text-purple-400">{stats.totalReports}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Valid Findings:</span>
                      <span className="text-green-400">{stats.validReports}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Bounty Earned:</span>
                      <span className="text-yellow-400">${stats.totalBounty}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Platforms:</span>
                      <span className="text-cyan-400">{stats.platforms}</span>
                    </div>
                  </div>

                  <div className="text-green-400 mt-4">$ cat specialties.txt</div>
                  <div className={`pl-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {['XSS', 'SQLi', 'IDOR', 'SSRF'].map(vuln => (
                        <span key={vuln} className="px-2 py-1 bg-cyan-500 bg-opacity-10 border border-cyan-500 text-cyan-400 rounded text-xs">
                          {vuln}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 mt-4">
                    <span className="text-green-400">$</span>
                    <span className={`animate-pulse ${darkMode ? 'text-white' : 'text-gray-900'}`}>_</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS DASHBOARD */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-4">
              <Server className="w-8 h-8 text-cyan-400" />
              <h2 className={`text-3xl sm:text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>System Dashboard</h2>
            </div>
            <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'TOTAL_REPORTS', value: stats.totalReports, icon: Target, status: 'SUBMITTED', color: 'purple' },
              { label: 'VALID_FINDINGS', value: stats.validReports, icon: CheckCircle2, status: 'ACCEPTED', color: 'green' },
              { label: 'BOUNTY_EARNED', value: `$${stats.totalBounty}`, icon: Award, status: 'TOTAL', color: 'yellow' },
              { label: 'ACTIVE_PLATFORMS', value: stats.platforms, icon: Wifi, status: 'CONNECTED', color: 'cyan' }
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className={`border rounded-lg p-6 hover:border-cyan-500 transition-all group relative overflow-hidden ${
                  darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'
                }`}>
                  <div className="flex items-center justify-between mb-4">
                    <Icon className={`w-8 h-8 group-hover:text-cyan-400 transition-colors ${darkMode ? 'text-gray-600' : 'text-gray-400'}`} />
                    <span className={`text-xs font-mono ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>{stat.status}</span>
                  </div>
                  
                  <div className={`text-4xl font-black mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{stat.value}</div>
                  <div className={`text-sm font-mono ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>{stat.label}</div>
                  
                  <div className={`mt-4 h-1 rounded overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
                    <div className={`h-full bg-${stat.color}-500 rounded animate-pulse`} style={{ width: '70%' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`rounded-lg border overflow-hidden ${darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
            <div className={`px-6 py-3 flex items-center justify-between border-b ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-100 border-gray-200'}`}>
              <div className="flex items-center space-x-4">
                <Code2 className="w-5 h-5 text-cyan-400" />
                <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>skills.json</span>
              </div>
              <div className={`flex items-center space-x-2 text-xs font-mono ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                <Eye className="w-4 h-4" />
                <span>{skills.length} items</span>
              </div>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {skills.map((skill) => (
                  <div key={skill.id} className={`group p-4 border rounded hover:border-cyan-500 transition-all ${
                    darkMode ? 'bg-black border-gray-800' : 'bg-gray-50 border-gray-200'
                  }`}>
                    <div className="flex items-center space-x-2 mb-3">
                      <Zap className="w-4 h-4 text-cyan-400" />
                      <span className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-gray-900'}`}>{skill.name}</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className={`font-mono ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>{skill.category}</span>
                        <span className={`font-mono ${
                          skill.proficiency === 'Expert' ? 'text-green-400' :
                          skill.proficiency === 'Advanced' ? 'text-blue-400' : 'text-gray-400'
                        }`}>
                          {skill.proficiency === 'Expert' ? '100%' : skill.proficiency === 'Advanced' ? '75%' : '50%'}
                        </span>
                      </div>
                      <div className={`h-1 rounded overflow-hidden ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
                        <div 
                          className={`h-full rounded ${
                            skill.proficiency === 'Expert' ? 'bg-green-500' :
                            skill.proficiency === 'Advanced' ? 'bg-blue-500' : 'bg-gray-500'
                          }`}
                          style={{ width: skill.proficiency === 'Expert' ? '100%' : skill.proficiency === 'Advanced' ? '75%' : '50%' }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Link 
                  to="/skills"
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white rounded font-semibold transition-all"
                >
                  <span>View All Skills</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS SECTION */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center space-x-3 mb-4">
              <Award className="w-8 h-8 text-yellow-400" />
              <h2 className={`text-3xl sm:text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Achievement Log</h2>
            </div>
            <div className="h-1 w-20 bg-gradient-to-r from-yellow-500 to-transparent" />
          </div>

          <div className="space-y-4">
            {achievements.map((achievement) => (
              <div key={achievement.id} className={`border rounded-lg p-6 hover:border-yellow-500 transition-all group ${
                darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'
              }`}>
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-yellow-500 bg-opacity-10 border border-yellow-500 flex items-center justify-center flex-shrink-0">
                      <Award className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-900'}`}>{achievement.title}</h3>
                      <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{achievement.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 lg:ml-auto text-sm">
                    <span className="px-3 py-1 bg-cyan-500 bg-opacity-10 border border-cyan-500 text-cyan-400 rounded font-mono">
                      {achievement.platform}
                    </span>
                    <span className={`font-mono ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                      {new Date(achievement.date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link 
              to="/achievements"
              className={`inline-flex items-center space-x-2 px-6 py-3 border rounded font-semibold transition-all ${
                darkMode 
                  ? 'border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white' 
                  : 'border-cyan-600 text-cyan-600 hover:bg-cyan-600 hover:text-white'
              }`}
            >
              <span>View All Achievements</span>
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-2xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-black opacity-10" />
            <div className="relative z-10">
              <Lock className="w-16 h-16 mx-auto mb-6 text-white" />
              <h2 className="text-3xl sm:text-5xl font-black text-white mb-6">
                Let's Secure Your Systems
              </h2>
              <p className="text-xl text-cyan-100 mb-8">
                Available for penetration testing, security audits, and bug bounty programs.
              </p>
              <Link 
                to="/contact"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-cyan-600 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all"
              >
                <span>Get In Touch</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;