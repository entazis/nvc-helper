// NVC Helper - Transform communication to Non-Violent Communication format

// Pattern recognition for different message types
const patterns = {
  criticism: [
    /this (code|function|method|class|module) is (a mess|terrible|bad|awful|ugly|horrible)/i,
    /you (always|never|should|shouldn't|must)/i,
    /why (didn't|can't|won't|haven't) you/i,
    /you need to/i,
    /this is (wrong|incorrect|broken|stupid)/i,
    /what were you thinking/i,
    /how could you/i,
  ],
  frustration: [
    /waste of time/i,
    /so frustrating/i,
    /can't believe/i,
    /ridiculous/i,
    /makes no sense/i,
    /tired of/i,
    /sick of/i,
    /annoying/i,
  ],
  blame: [
    /your fault/i,
    /you broke/i,
    /you caused/i,
    /because of you/i,
    /you didn't/i,
    /you forgot/i,
  ],
  demand: [
    /you must/i,
    /you have to/i,
    /do it now/i,
    /immediately/i,
    /right away/i,
    /asap/i,
  ]
};

// Feelings vocabulary
const feelings = {
  unmet: [
    'frustrated', 'concerned', 'worried', 'confused', 'overwhelmed',
    'disappointed', 'anxious', 'uncertain', 'discouraged', 'uneasy'
  ],
  met: [
    'grateful', 'hopeful', 'confident', 'relieved', 'curious',
    'optimistic', 'appreciative', 'satisfied', 'peaceful'
  ]
};

// Needs vocabulary by category
const needs = {
  clarity: ['understanding', 'clarity', 'to understand the reasoning'],
  efficiency: ['efficiency', 'effective use of time', 'streamlined processes'],
  quality: ['quality', 'reliability', 'code that\'s maintainable'],
  collaboration: ['collaboration', 'teamwork', 'shared understanding'],
  respect: ['to be heard', 'respect', 'consideration'],
  autonomy: ['autonomy', 'choice in how to approach this', 'independence'],
  predictability: ['predictability', 'consistency', 'knowing what to expect'],
  contribution: ['to contribute meaningfully', 'to add value', 'to make a difference'],
  growth: ['learning', 'growth', 'improvement'],
  connection: ['connection', 'being on the same page', 'alignment']
};

// Example transformations
const examples = {
  'code-review-1': {
    original: "This function is way too long and hard to read.",
    context: 'code-review'
  },
  'deadline': {
    original: "You're always late with your deliverables.",
    context: 'team-feedback'
  },
  'meeting': {
    original: "These meetings are a waste of time.",
    context: 'team-feedback'
  },
  'documentation': {
    original: "Why is there no documentation for this?",
    context: 'code-review'
  }
};

// Context-specific transformations
const contextTransformations = {
  'code-review': {
    observations: [
      'When I look at this code',
      'I noticed that',
      'Looking at this implementation',
      'I see that this function/code'
    ],
    feelings: ['concerned', 'curious', 'uncertain', 'puzzled'],
    needs: ['clarity', 'quality', 'growth'],
    requests: [
      'Would you be open to discussing',
      'Could we explore together',
      'I\'d appreciate if we could review',
      'Would you consider'
    ]
  },
  'team-feedback': {
    observations: [
      'When I think about our recent',
      'I\'ve noticed that',
      'Reflecting on',
      'Over the past [time period]'
    ],
    feelings: ['frustrated', 'concerned', 'disappointed', 'worried'],
    needs: ['collaboration', 'predictability', 'respect', 'connection'],
    requests: [
      'Would you be willing to',
      'Could we find a way to',
      'I\'d like to understand',
      'Can we discuss how to'
    ]
  },
  'project-discussion': {
    observations: [
      'Looking at the current state of',
      'As I review the project',
      'Considering where we are with',
      'When I assess'
    ],
    feelings: ['uncertain', 'eager', 'cautious', 'hopeful'],
    needs: ['clarity', 'efficiency', 'contribution', 'predictability'],
    requests: [
      'Could we align on',
      'Would it help if we',
      'I suggest we consider',
      'What if we'
    ]
  },
  'personal': {
    observations: [
      'When',
      'I noticed that',
      'Earlier today/yesterday',
      'The other day when'
    ],
    feelings: ['hurt', 'sad', 'lonely', 'anxious', 'worried'],
    needs: ['connection', 'respect', 'autonomy', 'contribution'],
    requests: [
      'Would you be open to',
      'I would appreciate if',
      'Could we talk about',
      'I\'m wondering if you\'d be willing to'
    ]
  },
  'general': {
    observations: [
      'When I observe',
      'I noticed that',
      'When',
      'Looking at'
    ],
    feelings: ['concerned', 'uncertain', 'curious', 'puzzled'],
    needs: ['clarity', 'connection', 'respect', 'efficiency'],
    requests: [
      'Would you be willing to',
      'Could we',
      'I\'d appreciate if',
      'What do you think about'
    ]
  }
};

// Extract the core issue from a message
function extractCoreIssue(message) {
  // Remove common filler words and extract key concepts
  const cleaned = message
    .toLowerCase()
    .replace(/[!?.]+/g, '')
    .replace(/you're|you are|you/g, '')
    .replace(/always|never|should|shouldn't|must|have to/g, '')
    .replace(/this is|it's|that's|is a|are/g, '')
    .replace(/way too|so|very|really|just/g, '')
    .trim();
  
  return cleaned;
}

// Analyze message patterns
function analyzeMessage(message) {
  const results = {
    hasCriticism: false,
    hasFrustration: false,
    hasBlame: false,
    hasDemand: false,
    keywords: []
  };
  
  for (const pattern of patterns.criticism) {
    if (pattern.test(message)) {
      results.hasCriticism = true;
      break;
    }
  }
  
  for (const pattern of patterns.frustration) {
    if (pattern.test(message)) {
      results.hasFrustration = true;
      break;
    }
  }
  
  for (const pattern of patterns.blame) {
    if (pattern.test(message)) {
      results.hasBlame = true;
      break;
    }
  }
  
  for (const pattern of patterns.demand) {
    if (pattern.test(message)) {
      results.hasDemand = true;
      break;
    }
  }
  
  // Extract keywords
  const keywordPatterns = [
    /code|function|method|class|module|api|endpoint/gi,
    /meeting|standup|retro|review/gi,
    /deadline|deliverable|task|project/gi,
    /documentation|docs|readme/gi,
    /test|testing|coverage/gi,
    /bug|issue|error|broken/gi
  ];
  
  for (const pattern of keywordPatterns) {
    const matches = message.match(pattern);
    if (matches) {
      results.keywords.push(...matches.map(m => m.toLowerCase()));
    }
  }
  
  return results;
}

// Generate NVC transformation
function transformToNVC(message, context = 'general') {
  const analysis = analyzeMessage(message);
  const contextData = contextTransformations[context] || contextTransformations.general;
  const coreIssue = extractCoreIssue(message);
  
  // Pick random elements from context-appropriate options
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  
  // Generate observation
  let observation = pick(contextData.observations);
  
  // Make observation specific based on the message content
  if (message.toLowerCase().includes('code') || message.toLowerCase().includes('function')) {
    observation += ' has ' + (message.match(/\d+/) ? message.match(/\d+/)[0] + '+ ' : '') + 
      'lines and multiple responsibilities';
  } else if (message.toLowerCase().includes('late') || message.toLowerCase().includes('deadline')) {
    observation += ' the timeline wasn\'t met on the last few occasions';
  } else if (message.toLowerCase().includes('meeting')) {
    observation += ' our meetings sometimes run over without clear outcomes';
  } else if (message.toLowerCase().includes('documentation') || message.toLowerCase().includes('docs')) {
    observation += ' there\'s limited documentation for this part of the codebase';
  } else {
    observation += ' ' + coreIssue.substring(0, 50);
  }
  
  // Generate feeling
  let feeling;
  if (analysis.hasFrustration || analysis.hasCriticism) {
    feeling = pick(['frustrated', 'concerned', 'uncertain']);
  } else if (analysis.hasBlame) {
    feeling = pick(['worried', 'disappointed', 'confused']);
  } else if (analysis.hasDemand) {
    feeling = pick(['anxious', 'overwhelmed', 'pressured']);
  } else {
    feeling = pick(contextData.feelings);
  }
  
  // Generate need based on context and keywords
  let needCategory;
  if (analysis.keywords.some(k => ['code', 'function', 'method', 'documentation'].includes(k))) {
    needCategory = pick(['quality', 'clarity', 'efficiency']);
  } else if (analysis.keywords.some(k => ['meeting', 'standup', 'retro'].includes(k))) {
    needCategory = pick(['efficiency', 'collaboration', 'predictability']);
  } else if (analysis.keywords.some(k => ['deadline', 'deliverable', 'task'].includes(k))) {
    needCategory = pick(['predictability', 'collaboration', 'respect']);
  } else {
    needCategory = pick(Object.keys(needs));
  }
  
  const need = pick(needs[needCategory]);
  
  // Generate request
  let request = pick(contextData.requests);
  
  // Make request specific
  if (message.toLowerCase().includes('code') || message.toLowerCase().includes('function')) {
    request += ' breaking this into smaller, focused functions?';
  } else if (message.toLowerCase().includes('late') || message.toLowerCase().includes('deadline')) {
    request += ' talking about what might help us meet deadlines more consistently?';
  } else if (message.toLowerCase().includes('meeting')) {
    request += ' adding an agenda and time-boxing our discussions?';
  } else if (message.toLowerCase().includes('documentation')) {
    request += ' pairing on adding some documentation together?';
  } else {
    request += ' discussing this further so I can understand your perspective?';
  }
  
  return {
    observation: observation.charAt(0).toUpperCase() + observation.slice(1),
    feeling: `I feel ${feeling}`,
    need: `because I have a need for ${need}`,
    request: request.charAt(0).toUpperCase() + request.slice(1),
    combined: `${observation.charAt(0).toUpperCase() + observation.slice(1)}, I feel ${feeling} because I have a need for ${need}. ${request.charAt(0).toUpperCase() + request.slice(1)}`
  };
}

// DOM elements
const originalInput = document.getElementById('original-message');
const contextSelect = document.getElementById('context-select');
const transformBtn = document.getElementById('transform-btn');
const outputArea = document.getElementById('output-area');
const outputObservation = document.getElementById('output-observation');
const outputFeeling = document.getElementById('output-feeling');
const outputNeed = document.getElementById('output-need');
const outputRequest = document.getElementById('output-request');
const outputCombined = document.getElementById('output-combined');
const copyBtn = document.getElementById('copy-btn');
const tabBtns = document.querySelectorAll('.tab-btn');
const exampleCards = document.querySelectorAll('.example-card');

// Event listeners
transformBtn.addEventListener('click', () => {
  const message = originalInput.value.trim();
  if (!message) {
    originalInput.focus();
    return;
  }
  
  const context = contextSelect.value;
  const result = transformToNVC(message, context);
  
  outputObservation.textContent = result.observation;
  outputFeeling.textContent = result.feeling;
  outputNeed.textContent = result.need;
  outputRequest.textContent = result.request;
  outputCombined.textContent = result.combined;
  
  outputArea.classList.remove('hidden');
  outputArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  
  // Track transformation
  trackEvent('transform', context);
});

copyBtn.addEventListener('click', () => {
  const text = outputCombined.textContent;
  navigator.clipboard.writeText(text).then(() => {
    showToast('Copied to clipboard!');
    trackEvent('copy', 'combined');
  });
});

// Tab switching
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.tab;
    
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.remove('active');
    });
    document.getElementById(`${tab}-tab`).classList.add('active');
  });
});

// Example cards
exampleCards.forEach(card => {
  card.querySelector('.try-btn').addEventListener('click', () => {
    const exampleId = card.dataset.example;
    const example = examples[exampleId];
    
    if (example) {
      originalInput.value = example.original;
      contextSelect.value = example.context;
      transformBtn.click();
      originalInput.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Toast notification
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

// Track custom events
function trackEvent(action, category = 'interaction') {
  fetch('/api/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      metrics: [{
        name: 'web_events',
        type: 'counter',
        value: 1,
        labels: { 
          site: 'nvc-helper',
          action,
          category
        }
      }]
    })
  }).catch(() => {});
}

// Allow Enter key in textarea to trigger transform (with Ctrl/Cmd)
originalInput.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    transformBtn.click();
  }
});
