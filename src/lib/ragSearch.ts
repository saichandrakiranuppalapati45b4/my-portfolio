import { profileData, skillsData, projectsData, certificationsData, timelineData } from '@/data/portfolioData';

interface SearchResult {
  source: string;
  title: string;
  content: string;
  score: number;
}

export function searchPortfolio(query: string): { response: string; sources: SearchResult[] } {
  const q = query.toLowerCase().trim();
  const results: SearchResult[] = [];

  // 1. Check Profile Bio
  let profileScore = 0;
  if (q.includes('who') || q.includes('sai') || q.includes('chandra') || q.includes('kiran') || q.includes('about') || q.includes('bio')) {
    profileScore += 10;
  }
  const bioWords = profileData.bio.toLowerCase().split(/\s+/);
  bioWords.forEach(word => {
    if (word.length > 3 && q.includes(word)) {
      profileScore += 0.5;
    }
  });
  if (profileScore > 0) {
    results.push({
      source: 'Profile',
      title: `${profileData.name} - Summary`,
      content: profileData.bio,
      score: profileScore
    });
  }

  // 2. Check Skills
  skillsData.forEach(cat => {
    let skillScore = 0;
    if (q.includes('skill') || q.includes('know') || q.includes('language') || q.includes('tech') || q.includes('stack')) {
      skillScore += 2;
    }
    if (q.includes(cat.category.toLowerCase())) {
      skillScore += 5;
    }
    cat.items.forEach(skill => {
      if (q.includes(skill.toLowerCase())) {
        skillScore += 8;
      }
    });

    if (skillScore > 0) {
      results.push({
        source: 'Skills',
        title: `Skills: ${cat.category}`,
        content: `Sai is skilled in ${cat.category}: ${cat.items.join(', ')}.`,
        score: skillScore
      });
    }
  });

  // 3. Check Projects
  projectsData.forEach(proj => {
    let projScore = 0;
    const titleLower = proj.title.toLowerCase();
    if (q.includes('project') || q.includes('build') || q.includes('featured') || q.includes('make')) {
      projScore += 2;
    }
    if (titleLower.split(/\s+/).some(word => q.includes(word))) {
      projScore += 10;
    }
    if (proj.techStack.some(tech => q.includes(tech.toLowerCase()))) {
      projScore += 3;
    }
    if (proj.description.toLowerCase().split(/\s+/).some(word => word.length > 3 && q.includes(word))) {
      projScore += 1;
    }

    if (projScore > 0) {
      results.push({
        source: 'Projects',
        title: proj.title,
        content: `${proj.title} (Status: ${proj.status}) - ${proj.description} Built using: ${proj.techStack.join(', ')}. Case Study Overview: Problem: ${proj.caseStudy.problem} Solution: ${proj.caseStudy.solution}`,
        score: projScore
      });
    }
  });

  // 4. Check Certifications
  certificationsData.forEach(cert => {
    let certScore = 0;
    if (q.includes('cert') || q.includes('course') || q.includes('degree') || q.includes('qualification')) {
      certScore += 2;
    }
    if (cert.title.toLowerCase().split(/\s+/).some(word => q.includes(word))) {
      certScore += 6;
    }
    if (q.includes(cert.issuer.toLowerCase())) {
      certScore += 4;
    }
    if (q.includes(cert.category.toLowerCase())) {
      certScore += 3;
    }

    if (certScore > 0) {
      results.push({
        source: 'Certifications',
        title: cert.title,
        content: `Certified in ${cert.title} issued by ${cert.issuer} (${cert.date}) under category ${cert.category}.`,
        score: certScore
      });
    }
  });

  // 5. Check Timeline/Experience
  timelineData.forEach(item => {
    let timeScore = 0;
    if (q.includes('experience') || q.includes('timeline') || q.includes('job') || q.includes('career') || q.includes('education') || q.includes('graduat') || q.includes('history')) {
      timeScore += 2;
    }
    if (q.includes(item.year)) {
      timeScore += 8;
    }
    if (item.title.toLowerCase().split(/\s+/).some(word => q.includes(word))) {
      timeScore += 3;
    }

    if (timeScore > 0) {
      results.push({
        source: 'Experience',
        title: `Timeline ${item.year}: ${item.title}`,
        content: `${item.year} - ${item.title}: ${item.description}`,
        score: timeScore
      });
    }
  });

  // Sort results by score descending
  const sortedSources = results.sort((a, b) => b.score - a.score);

  // Generate natural language response based on best matches
  let response = "";

  if (sortedSources.length === 0) {
    response = `I couldn't find a direct answer to "${query}" in Sai's portfolio data. However, I can tell you that Sai is an AI Engineer and Agent Developer specializing in Next.js, Python, FastAPI, and Supabase. He has built projects like AI Agent Room and ChatIT. Let me know if you'd like to hear about those!`;
  } else {
    // Synthesize response based on top source
    const topResult = sortedSources[0];
    if (topResult.source === 'Profile') {
      response = `Sai Chandra Kiran Uppalapati is an ${profileData.title}. ${profileData.bio} His core philosophy is: "${profileData.headline}"`;
    } else if (topResult.source === 'Skills') {
      const allSkills = skillsData.map(cat => `${cat.category} (${cat.items.join(', ')})`).join('; ');
      response = `Sai has a strong technical skillset covering multiple areas: ${allSkills}. He is particularly focused on Python, TypeScript, FastAPI, RAG, and AI Agent development.`;
    } else if (topResult.source === 'Projects') {
      // Find matching project
      const matchProj = projectsData.find(p => p.title === topResult.title);
      if (matchProj) {
        response = `Sai is currently building "${matchProj.title}" (Status: ${matchProj.status}). It is ${matchProj.description.toLowerCase()} It is powered by ${matchProj.techStack.join(', ')}. In this project, he solved a key problem: ${matchProj.caseStudy.problem} The solution was: ${matchProj.caseStudy.solution}`;
      } else {
        response = `Sai has built several featured projects including AI Agent Room (multi-agent simulation), ChatIT (RAG documentation system), and Crucix Intelligence Engine. They demonstrate his capabilities in deploying generative AI applications, vector search, and custom system tools.`;
      }
    } else if (topResult.source === 'Certifications') {
      const certs = certificationsData.map(c => `"${c.title}" by ${c.issuer}`).join(', ');
      response = `Sai holds credentials including: ${certs}. These cover key topics in artificial intelligence, cloud infrastructure, development, and cybersecurity.`;
    } else if (topResult.source === 'Experience') {
      const experienceSummary = timelineData.map(t => `${t.year}: ${t.title}`).join(' -> ');
      response = `Sai's career and development roadmap follows this progression: ${experienceSummary}. He started his AI journey in 2025 and aims to graduate as a full-time AI Engineer in 2028.`;
    } else {
      response = `Here is some information about Sai: ${topResult.content}`;
    }
  }

  return {
    response,
    sources: sortedSources.slice(0, 3) // Return top 3 sources for context
  };
}
