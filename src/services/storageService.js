// src/services/storageService.js
// Data storage service using localStorage

export const StorageService = {
  // ============================================================================
  // PROFILE
  // ============================================================================
  getProfile: () => {
    const stored = localStorage.getItem('profile_data');
    return stored ? JSON.parse(stored) : {
      name: 'Om Gulhane',
      title: 'Ethical Hacker & Bug Bounty Hunter',
      location: 'Surat, Gujarat, India',
      email: 'gulhaneom333@gmail.com',
      phone: '7405744421',
      bio: "I'm an ethical hacker, bug bounty hunter, and cybersecurity enthusiast specializing in web application security, penetration testing, and vulnerability research. My journey started with curiosity to understand how systems break, and that curiosity turned into a passion for helping organizations find and fix security weaknesses before attackers can exploit them. I focus on manual deep testing, recon automation, exploit research, and continuous learning through platforms like TryHackMe, HackTheBox, Bugcrowd and HackerOne.",
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Om',
      resumeUrl: ''
    };
  },
  
  saveProfile: (data) => {
    localStorage.setItem('profile_data', JSON.stringify(data));
  },

  // ============================================================================
  // SKILLS
  // ============================================================================
  getSkills: () => {
    const stored = localStorage.getItem('skills_data');
    return stored ? JSON.parse(stored) : [
      { id: '1', name: 'Burp Suite', category: 'Security Tools', proficiency: 'Expert' },
      { id: '2', name: 'Nmap', category: 'Security Tools', proficiency: 'Expert' },
      { id: '3', name: 'OWASP ZAP', category: 'Security Tools', proficiency: 'Advanced' },
      { id: '4', name: 'Metasploit', category: 'Security Tools', proficiency: 'Intermediate' },
      { id: '5', name: 'Gobuster', category: 'Security Tools', proficiency: 'Advanced' },
      { id: '6', name: 'Subfinder', category: 'Security Tools', proficiency: 'Advanced' },
      { id: '7', name: 'Amass', category: 'Security Tools', proficiency: 'Advanced' },
      { id: '8', name: 'Dirb', category: 'Security Tools', proficiency: 'Advanced' },
      { id: '9', name: 'XSS Detection', category: 'Pentesting', proficiency: 'Expert' },
      { id: '10', name: 'SQL Injection', category: 'Pentesting', proficiency: 'Expert' },
      { id: '11', name: 'IDOR Testing', category: 'Pentesting', proficiency: 'Advanced' },
      { id: '12', name: 'SSRF', category: 'Pentesting', proficiency: 'Advanced' },
      { id: '13', name: 'Authentication Testing', category: 'Pentesting', proficiency: 'Expert' },
      { id: '14', name: 'API Security', category: 'Pentesting', proficiency: 'Advanced' },
      { id: '15', name: 'Logic Bypass', category: 'Pentesting', proficiency: 'Advanced' },
      { id: '16', name: 'Access Control', category: 'Pentesting', proficiency: 'Expert' },
      { id: '17', name: 'Linux Administration', category: 'Systems', proficiency: 'Advanced' },
      { id: '18', name: 'Windows Security', category: 'Systems', proficiency: 'Intermediate' },
      { id: '19', name: 'Networking (TCP/IP)', category: 'Systems', proficiency: 'Advanced' },
      { id: '20', name: 'Routing & Switching', category: 'Systems', proficiency: 'Advanced' },
      { id: '21', name: 'Python Scripting', category: 'Programming', proficiency: 'Intermediate' },
      { id: '22', name: 'Bash Scripting', category: 'Programming', proficiency: 'Advanced' },
      { id: '23', name: 'JavaScript', category: 'Programming', proficiency: 'Intermediate' }
    ];
  },
  
  saveSkills: (data) => {
    localStorage.setItem('skills_data', JSON.stringify(data));
  },

  // ============================================================================
  // CERTIFICATES
  // ============================================================================
  getCertificates: () => {
    const stored = localStorage.getItem('certificates_data');
    return stored ? JSON.parse(stored) : [
      {
        id: '1',
        title: 'Cisco Introduction to Ethical Hacking',
        issuer: 'Cisco',
        issueDate: '2024-08-15',
        credentialId: 'CISCO-ETH-2024-001',
        description: 'Comprehensive introduction to ethical hacking methodologies, penetration testing techniques, and security best practices.',
        imageUrl: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?w=400&h=300&fit=crop',
        pdfUrl: ''
      },
      {
        id: '2',
        title: 'Cybersecurity Essentials',
        issuer: 'Cisco',
        issueDate: '2024-06-10',
        credentialId: 'CISCO-SEC-2024-002',
        description: 'Fundamentals of cybersecurity including network security, risk management, and threat mitigation strategies.',
        imageUrl: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=400&h=300&fit=crop',
        pdfUrl: ''
      }
    ];
  },
  
  saveCertificates: (data) => {
    localStorage.setItem('certificates_data', JSON.stringify(data));
  },

  // ============================================================================
  // ACHIEVEMENTS
  // ============================================================================
  getAchievements: () => {
    const stored = localStorage.getItem('achievements_data');
    return stored ? JSON.parse(stored) : [
      {
        id: '1',
        title: 'HackerOne Recognition',
        description: 'Recognized for valid vulnerability reports and responsible disclosure. Found multiple security issues in web applications.',
        date: '2024-09-20',
        platform: 'HackerOne'
      },
      {
        id: '2',
        title: 'Bugcrowd Active Contributor',
        description: 'Active contributor finding critical vulnerabilities in various bug bounty programs. Consistently submitting high-quality reports.',
        date: '2024-07-15',
        platform: 'Bugcrowd'
      },
      {
        id: '3',
        title: 'TryHackMe Top Performer',
        description: 'Completed 50+ hands-on security labs and challenges. Achieved high rankings in multiple CTF competitions.',
        date: '2024-10-05',
        platform: 'TryHackMe'
      },
      {
        id: '4',
        title: 'HackTheBox Active Member',
        description: 'Regular participation in CTF challenges and machine exploits. Successfully compromised multiple boxes.',
        date: '2024-08-01',
        platform: 'HackTheBox'
      }
    ];
  },
  
  saveAchievements: (data) => {
    localStorage.setItem('achievements_data', JSON.stringify(data));
  },

  // ============================================================================
  // PROJECTS
  // ============================================================================
  getProjects: () => {
    const stored = localStorage.getItem('projects_data');
    return stored ? JSON.parse(stored) : [
      {
        id: '1',
        title: 'Recon Automation Framework',
        description: 'Custom Python-based reconnaissance automation tool for bug bounty hunting. Automates subdomain enumeration, port scanning, and vulnerability detection with integrated reporting.',
        technologies: ['Python', 'Bash', 'APIs', 'Subfinder', 'Amass'],
        status: 'Completed',
        githubUrl: 'https://github.com/OmGulhane',
        imageUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=300&fit=crop'
      },
      {
        id: '2',
        title: 'Web Security Lab Environment',
        description: 'Personal lab environment for testing web vulnerabilities. Includes DVWA, bWAPP, and custom vulnerable applications for practicing penetration testing techniques.',
        technologies: ['Docker', 'DVWA', 'OWASP', 'VirtualBox', 'Linux'],
        status: 'In Progress',
        githubUrl: '',
        imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop'
      },
      {
        id: '3',
        title: 'XSS Detection & Exploitation Tool',
        description: 'Automated script to detect reflected and stored XSS vulnerabilities in web applications. Features payload generation and POC automation.',
        technologies: ['Python', 'Selenium', 'BeautifulSoup', 'Requests'],
        status: 'Completed',
        githubUrl: 'https://github.com/OmGulhane',
        imageUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=300&fit=crop'
      }
    ];
  },
  
  saveProjects: (data) => {
    localStorage.setItem('projects_data', JSON.stringify(data));
  },

  // ============================================================================
  // SOCIAL LINKS
  // ============================================================================
  getSocialLinks: () => {
    const stored = localStorage.getItem('social_links');
    return stored ? JSON.parse(stored) : [
      { id: '1', platform: 'GitHub', url: 'https://github.com/OmGulhane', icon: 'Github' },
      { id: '2', platform: 'LinkedIn', url: 'https://linkedin.com/in/omgulhane', icon: 'Linkedin' },
      { id: '3', platform: 'HackerOne', url: 'https://hackerone.com/omgulhane', icon: 'Shield' },
      { id: '4', platform: 'Bugcrowd', url: 'https://bugcrowd.com/omgulhane', icon: 'Bug' },
      { id: '5', platform: 'TryHackMe', url: 'https://tryhackme.com/p/omgulhane', icon: 'Target' },
      { id: '6', platform: 'HackTheBox', url: 'https://hackthebox.com/omgulhane', icon: 'Server' }
    ];
  },
  
  saveSocialLinks: (data) => {
    localStorage.setItem('social_links', JSON.stringify(data));
  },

  // ============================================================================
  // BUG BOUNTY STATS
  // ============================================================================
  getStats: () => {
    const stored = localStorage.getItem('stats_data');
    return stored ? JSON.parse(stored) : {
      totalReports: 25,
      validReports: 18,
      totalBounty: 5000,
      platforms: 4
    };
  },
  
  saveStats: (data) => {
    localStorage.setItem('stats_data', JSON.stringify(data));
  },

  // ============================================================================
  // CONTACT MESSAGES
  // ============================================================================
  getMessages: () => {
    const stored = localStorage.getItem('contact_messages');
    return stored ? JSON.parse(stored) : [];
  },
  
  saveMessage: (message) => {
    const messages = StorageService.getMessages();
    const newMessage = {
      ...message,
      id: Date.now().toString(),
      date: new Date().toISOString(),
      read: false
    };
    messages.unshift(newMessage);
    localStorage.setItem('contact_messages', JSON.stringify(messages));
    return newMessage;
  },
  
  updateMessage: (id, updates) => {
    const messages = StorageService.getMessages();
    const updatedMessages = messages.map(msg => 
      msg.id === id ? { ...msg, ...updates } : msg
    );
    localStorage.setItem('contact_messages', JSON.stringify(updatedMessages));
  },
  
  deleteMessage: (id) => {
    const messages = StorageService.getMessages();
    const filteredMessages = messages.filter(msg => msg.id !== id);
    localStorage.setItem('contact_messages', JSON.stringify(filteredMessages));
  }
};