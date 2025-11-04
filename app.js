// Data
const comparisonFeatures = [
  { feature: "Launch Date", aws: "October 2025 (GA)", azure: "December 2024/January 2025 (Preview)", aws_advantage: false, azure_advantage: false },
  { feature: "Service Name", aws: "Web Grounding", azure: "Grounding with Bing Search / Custom Search", aws_advantage: false, azure_advantage: false },
  { feature: "Platform Integration", aws: "Amazon Bedrock", azure: "Azure AI Foundry Agent Service", aws_advantage: false, azure_advantage: false },
  { feature: "Model Support", aws: "Nova Premier (other Nova models coming soon)", azure: "All Azure OpenAI models (GPT-4, GPT-4o, etc.)", aws_advantage: false, azure_advantage: true },
  { feature: "Pricing Model", aws: "Pay per token usage", azure: "Pay per transaction", aws_advantage: false, azure_advantage: false },
  { feature: "Cost per 1000 transactions", aws: "Included in model token pricing (~$2.50-12.50 depending on usage)", azure: "$35 per 1000 transactions", aws_advantage: true, azure_advantage: false },
  { feature: "Regional Availability", aws: "US East (N. Virginia), US East (Ohio), US West (Oregon) + cross-region inference", azure: "Global (where Azure AI Foundry is available)", aws_advantage: false, azure_advantage: true },
  { feature: "Authentication Method", aws: "AWS IAM / API Keys", azure: "Azure Entra ID / API Key", aws_advantage: false, azure_advantage: false },
  { feature: "Response Format", aws: "Integrated with model responses, citations included", azure: "Processed through LLM, no raw search results", aws_advantage: true, azure_advantage: false },
  { feature: "Citation Support", aws: "Yes - includes source citations with URLs", azure: "Yes - includes citations with links to sources", aws_advantage: false, azure_advantage: false },
  { feature: "Custom Domain Configuration", aws: "Not available (public web only)", azure: "Yes - via Grounding with Bing Custom Search", aws_advantage: false, azure_advantage: true },
  { feature: "Real-time Web Access", aws: "Yes - via Bedrock tool use API", azure: "Yes - via Azure AI Agents", aws_advantage: false, azure_advantage: false },
  { feature: "Direct API Access", aws: "Via Bedrock Converse API", azure: "No - must go through Azure AI Agent Service", aws_advantage: true, azure_advantage: false },
  { feature: "RAG Implementation", aws: "Turnkey RAG solution with automatic retrieval", azure: "Agent-based with Bing search integration", aws_advantage: true, azure_advantage: false },
  { feature: "Language Support", aws: "200+ languages (via Nova models)", azure: "Configurable (market, language, freshness)", aws_advantage: false, azure_advantage: false },
  { feature: "Market/Freshness Filters", aws: "Limited control (automatic)", azure: "Yes - market, language, freshness (7d, etc.)", aws_advantage: false, azure_advantage: true },
  { feature: "Rate Limits", aws: "Standard Bedrock API limits", azure: "150 TPS, 1M transactions/day", aws_advantage: false, azure_advantage: false },
  { feature: "Integration Complexity", aws: "Low - simple tool configuration", azure: "High - requires Azure AI Foundry project, agent setup", aws_advantage: true, azure_advantage: false },
  { feature: "Setup Requirements", aws: "Enable nova_grounding tool in Bedrock API", azure: "Create Grounding resource, AI Foundry project, agent, connection", aws_advantage: true, azure_advantage: false }
];

const useCases = {
  aws_nova: [
    { name: "Real-time Knowledge Chatbot", description: "Chat assistant providing current information about products, services, or events", complexity: "Low", best_for: "Customer service, information retrieval", example: "Q&A bot answering current AWS region availability" },
    { name: "Content Generation with Fact-Checking", description: "Generate articles, reports with automatic web research and citations", complexity: "Low", best_for: "Content creation, marketing, research", example: "Blog writer that researches and cites current trends" },
    { name: "Travel Information Assistant", description: "Provide up-to-date travel details, destinations, accommodations", complexity: "Low", best_for: "Travel apps, booking platforms", example: "Travel bot with current hotel availability and pricing" },
    { name: "Research Assistant", description: "Analyze and synthesize information from multiple web sources", complexity: "Medium", best_for: "Academic research, market analysis", example: "Research tool summarizing latest AI papers and trends" },
    { name: "Document Analysis with Web Context", description: "Analyze documents and enrich with current web information", complexity: "Medium", best_for: "Enterprise document processing", example: "Contract analyzer verifying current regulations" }
  ],
  azure_grounding: [
    { name: "Enterprise AI Agent with Domain-Specific Search", description: "AI agents searching specific corporate domains or industry websites", complexity: "High", best_for: "Enterprise applications, compliance-focused search", example: "HR agent searching company policies and industry regulations" },
    { name: "Multi-turn Conversational Assistant", description: "Complex agents maintaining context with web grounding", complexity: "High", best_for: "Customer support, virtual assistants", example: "Support agent tracking issues with real-time documentation" },
    { name: "Market Intelligence Dashboard", description: "Monitor specific competitors, industries with custom search", complexity: "High", best_for: "Business intelligence, competitive analysis", example: "Dashboard tracking competitor announcements from select sites" },
    { name: "Localized News and Events Agent", description: "Agents with market/language specific search configurations", complexity: "Medium", best_for: "Regional applications, multilingual support", example: "News agent providing region-specific updates in local language" },
    { name: "Compliance and Regulatory Monitor", description: "Track regulatory changes from government and industry sites", complexity: "High", best_for: "Legal, compliance, risk management", example: "Compliance bot monitoring FDA, SEC websites for updates" }
  ]
};

const prosConsData = {
  aws_nova: {
    advantages: [
      "Cost-effective - included in token pricing",
      "Simple setup - just enable tool in API call",
      "Direct API access via Bedrock",
      "Automatic decision on when to use grounding",
      "Low latency integration",
      "No separate agent infrastructure needed",
      "Supports 200+ languages via Nova models",
      "Citations automatically included",
      "Turnkey RAG solution"
    ],
    disadvantages: [
      "Limited to Nova models only (starting with Premier)",
      "No custom domain configuration",
      "Public web search only",
      "Limited regional availability (3 US regions)",
      "No control over search parameters",
      "Recently launched (limited production experience)",
      "Fewer customization options",
      "No market/freshness filters"
    ],
    best_for: [
      "Quick prototyping",
      "Cost-sensitive applications",
      "General web search needs",
      "Simple chatbot implementations",
      "AWS-native applications",
      "Applications requiring low latency"
    ]
  },
  azure_grounding: {
    advantages: [
      "Custom domain search capability (Custom Search)",
      "Market and language configuration",
      "Freshness filters (7d, etc.)",
      "Works with all Azure OpenAI models",
      "Global availability",
      "Advanced agent orchestration",
      "Fine-grained search control",
      "Enterprise-grade security",
      "Deep Microsoft ecosystem integration",
      "Standard/Basic agent options"
    ],
    disadvantages: [
      "Expensive - $35 per 1000 transactions",
      "Complex setup requiring multiple resources",
      "No direct access to raw search results",
      "Higher latency due to agent processing",
      "Requires Azure AI Foundry project",
      "Steep learning curve",
      "Authentication issues reported in preview",
      "Slower response times",
      "No image search capability",
      "Bing Search API shutdown forcing migration"
    ],
    best_for: [
      "Enterprise applications",
      "Custom domain search requirements",
      "Multi-turn conversational agents",
      "Microsoft ecosystem users",
      "Compliance-focused applications",
      "Regional/localized search needs",
      "Complex agent workflows"
    ]
  }
};

const decisionQuestions = [
  {
    question: "What is your monthly query volume?",
    options: [
      { value: "low", text: "Less than 10,000 queries/month", aws_score: 5, azure_score: 3 },
      { value: "medium", text: "10,000 - 100,000 queries/month", aws_score: 5, azure_score: 2 },
      { value: "high", text: "More than 100,000 queries/month", aws_score: 4, azure_score: 2 }
    ]
  },
  {
    question: "Do you need custom domain search?",
    options: [
      { value: "yes", text: "Yes, I need to search specific domains only", aws_score: 0, azure_score: 10 },
      { value: "no", text: "No, general web search is fine", aws_score: 10, azure_score: 5 }
    ]
  },
  {
    question: "What is your existing cloud infrastructure?",
    options: [
      { value: "aws", text: "Primarily AWS", aws_score: 8, azure_score: 2 },
      { value: "azure", text: "Primarily Azure", aws_score: 2, azure_score: 8 },
      { value: "multi", text: "Multi-cloud or cloud-agnostic", aws_score: 5, azure_score: 5 },
      { value: "none", text: "Just starting with cloud", aws_score: 7, azure_score: 4 }
    ]
  },
  {
    question: "How complex is your use case?",
    options: [
      { value: "simple", text: "Simple chatbot or Q&A", aws_score: 10, azure_score: 3 },
      { value: "moderate", text: "Multi-turn conversations with context", aws_score: 6, azure_score: 7 },
      { value: "complex", text: "Complex agents with orchestration", aws_score: 3, azure_score: 9 }
    ]
  },
  {
    question: "What is your budget constraint?",
    options: [
      { value: "tight", text: "Very cost-sensitive", aws_score: 10, azure_score: 2 },
      { value: "moderate", text: "Moderate budget", aws_score: 7, azure_score: 5 },
      { value: "flexible", text: "Flexible budget for enterprise features", aws_score: 5, azure_score: 8 }
    ]
  },
  {
    question: "Do you need market/language specific filtering?",
    options: [
      { value: "yes", text: "Yes, for localized content", aws_score: 3, azure_score: 10 },
      { value: "no", text: "No, global English content is fine", aws_score: 10, azure_score: 5 }
    ]
  },
  {
    question: "What is your technical expertise level?",
    options: [
      { value: "beginner", text: "Beginner - need simple setup", aws_score: 10, azure_score: 2 },
      { value: "intermediate", text: "Intermediate - comfortable with APIs", aws_score: 8, azure_score: 5 },
      { value: "expert", text: "Expert - can handle complex architectures", aws_score: 6, azure_score: 9 }
    ]
  }
];

// State management
let currentTheme = 'light';
let advantagesHighlight = true;
let currentPlatform = 'aws';
let decisionAnswers = {};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  populateComparisonTable();
  initPricingCalculator();
  populateUseCases();
  populateProsConsInitial();
  initDecisionMatrix();
  initTabs();
  initFAQ();
  initShare();
});

// Theme Management
function initTheme() {
  const savedTheme = getStoredTheme();
  if (savedTheme) {
    currentTheme = savedTheme;
    document.documentElement.setAttribute('data-theme', currentTheme);
  }

  const darkModeToggle = document.getElementById('darkModeToggle');
  if (darkModeToggle) {
    darkModeToggle.addEventListener('click', toggleTheme);
  }
}

function getStoredTheme() {
  try {
    return window.themePreference || null;
  } catch (e) {
    return null;
  }
}

function setStoredTheme(theme) {
  try {
    window.themePreference = theme;
  } catch (e) {
    // Silently fail
  }
}

function toggleTheme() {
  currentTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);
  setStoredTheme(currentTheme);
}

// Navigation
function initNavigation() {
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // Smooth scroll for nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (navMenu) navMenu.classList.remove('active');
      }
    });
  });
}

// Comparison Table
function populateComparisonTable() {
  const tbody = document.getElementById('comparisonBody');
  if (!tbody) return;

  tbody.innerHTML = comparisonFeatures.map(feature => {
    const awsClass = advantagesHighlight && feature.aws_advantage ? 'cell-advantage' : 'cell-neutral';
    const azureClass = advantagesHighlight && feature.azure_advantage ? 'cell-advantage' : 'cell-neutral';
    
    return `
      <tr>
        <td><strong>${feature.feature}</strong></td>
        <td class="${awsClass}">${feature.aws}</td>
        <td class="${azureClass}">${feature.azure}</td>
      </tr>
    `;
  }).join('');

  // Toggle advantages
  const toggleBtn = document.getElementById('toggleAdvantages');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      advantagesHighlight = !advantagesHighlight;
      populateComparisonTable();
    });
  }

  // Search functionality
  const searchInput = document.getElementById('featureSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const searchTerm = e.target.value.toLowerCase();
      const rows = tbody.querySelectorAll('tr');
      
      rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
      });
    });
  }
}

// Pricing Calculator
function initPricingCalculator() {
  const input = document.getElementById('monthlyQueries');
  const awsCostEl = document.getElementById('awsCost');
  const azureCostEl = document.getElementById('azureCost');
  const savingsEl = document.getElementById('savings');

  if (!input || !awsCostEl || !azureCostEl || !savingsEl) return;

  function calculate() {
    const queries = parseInt(input.value) || 0;
    
    // AWS calculation (token-based, estimated range)
    const awsLow = (queries / 1000) * 2.50;
    const awsHigh = (queries / 1000) * 12.50;
    
    // Azure calculation (transaction-based)
    const azure = (queries / 1000) * 35;
    
    awsCostEl.textContent = `$${awsLow.toFixed(2)} - $${awsHigh.toFixed(2)}`;
    azureCostEl.textContent = `$${azure.toFixed(2)}`;
    
    const savingsLow = azure - awsHigh;
    const savingsHigh = azure - awsLow;
    savingsEl.textContent = `$${savingsLow.toFixed(2)} - $${savingsHigh.toFixed(2)}/month`;
  }

  input.addEventListener('input', calculate);
  calculate();
}

// Use Cases
function populateUseCases() {
  const grid = document.getElementById('useCasesGrid');
  if (!grid) return;

  const allUseCases = [
    ...useCases.aws_nova.map(uc => ({ ...uc, platform: 'AWS' })),
    ...useCases.azure_grounding.map(uc => ({ ...uc, platform: 'Azure' }))
  ];

  grid.innerHTML = allUseCases.map(uc => `
    <div class="use-case-card" data-complexity="${uc.complexity}">
      <div class="use-case-header">
        <div>
          <h3>${uc.name}</h3>
          <span class="platform-badge platform-${uc.platform.toLowerCase()}">${uc.platform}</span>
        </div>
        <span class="complexity-tag complexity-${uc.complexity.toLowerCase()}">${uc.complexity}</span>
      </div>
      <p>${uc.description}</p>
      <div class="use-case-meta">
        <strong>Best For:</strong> ${uc.best_for}<br>
        <strong>Example:</strong> ${uc.example}
      </div>
    </div>
  `).join('');

  // Filter functionality
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.dataset.filter;
      document.querySelectorAll('.use-case-card').forEach(card => {
        if (filter === 'all' || card.dataset.complexity === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// Pros & Cons
function populateProsConsInitial() {
  populateProsCons('aws');
  
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentPlatform = btn.dataset.platform;
      populateProsCons(currentPlatform);
    });
  });
}

function populateProsCons(platform) {
  const grid = document.getElementById('prosConsGrid');
  if (!grid) return;

  const data = platform === 'aws' ? prosConsData.aws_nova : prosConsData.azure_grounding;
  const platformName = platform === 'aws' ? 'AWS Nova Web Grounding' : 'Azure Grounding Search';

  grid.innerHTML = `
    <div class="pros-cons-section">
      <h3>✓ Advantages</h3>
      <ul class="pros-list">
        ${data.advantages.map(adv => `<li>${adv}</li>`).join('')}
      </ul>
    </div>
    <div class="pros-cons-section">
      <h3>✗ Disadvantages</h3>
      <ul class="cons-list">
        ${data.disadvantages.map(dis => `<li>${dis}</li>`).join('')}
      </ul>
    </div>
    <div class="pros-cons-section">
      <h3>🎯 Best Suited For</h3>
      <ul class="pros-list">
        ${data.best_for.map(bf => `<li>${bf}</li>`).join('')}
      </ul>
    </div>
  `;
}

// Decision Matrix
function initDecisionMatrix() {
  const form = document.getElementById('decisionForm');
  if (!form) return;

  form.innerHTML = decisionQuestions.map((q, idx) => `
    <div class="decision-question">
      <h3>${idx + 1}. ${q.question}</h3>
      <div class="decision-options">
        ${q.options.map((opt, optIdx) => `
          <div class="decision-option">
            <input type="radio" id="q${idx}_opt${optIdx}" name="question${idx}" value="${opt.value}" data-aws="${opt.aws_score}" data-azure="${opt.azure_score}">
            <label for="q${idx}_opt${optIdx}">${opt.text}</label>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  // Listen for changes
  form.addEventListener('change', calculateDecision);
}

function calculateDecision() {
  let awsScore = 0;
  let azureScore = 0;
  let answeredCount = 0;

  decisionQuestions.forEach((q, idx) => {
    const selected = document.querySelector(`input[name="question${idx}"]:checked`);
    if (selected) {
      answeredCount++;
      awsScore += parseInt(selected.dataset.aws);
      azureScore += parseInt(selected.dataset.azure);
    }
  });

  if (answeredCount === decisionQuestions.length) {
    showDecisionResult(awsScore, azureScore);
  }
}

function showDecisionResult(awsScore, azureScore) {
  const resultEl = document.getElementById('decisionResult');
  if (!resultEl) return;

  const winner = awsScore > azureScore ? 'AWS Nova Web Grounding' : 'Azure Grounding Search';
  const winnerPlatform = awsScore > azureScore ? 'AWS' : 'Azure';
  const difference = Math.abs(awsScore - azureScore);
  const confidence = difference > 20 ? 'Strong' : difference > 10 ? 'Moderate' : 'Weak';

  resultEl.innerHTML = `
    <h3>Your Recommendation</h3>
    <div class="recommendation">
      <h4>${winner}</h4>
      <p>Based on your answers, ${winner} is the better fit for your needs.</p>
      <p><strong>Confidence Level:</strong> ${confidence} (${difference} point difference)</p>
    </div>
    <div class="score-breakdown">
      <div class="score-item">
        <div class="label">AWS Nova Score</div>
        <div class="score">${awsScore}</div>
      </div>
      <div class="score-item">
        <div class="label">Azure Grounding Score</div>
        <div class="score">${azureScore}</div>
      </div>
    </div>
    <p style="margin-top: 24px; text-align: center; color: var(--color-text-secondary);">
      Scroll up to review the detailed ${winnerPlatform === 'AWS' ? 'AWS' : 'Azure'} features and pricing.
    </p>
  `;
  resultEl.classList.add('show');
}

// Tabs
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;
      
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));
      
      btn.classList.add('active');
      const targetPane = document.getElementById(`tab-${tabId}`);
      if (targetPane) targetPane.classList.add('active');
    });
  });
}

// FAQ
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all FAQs
        faqItems.forEach(i => i.classList.remove('active'));
        
        // Open clicked one if it wasn't active
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });
}

// Share
function initShare() {
  const shareBtn = document.getElementById('shareBtn');
  if (!shareBtn) return;

  shareBtn.addEventListener('click', () => {
    if (navigator.share) {
      navigator.share({
        title: 'AWS Nova vs Azure Grounding Comparison',
        text: 'Check out this comprehensive comparison of AWS Nova Web Grounding and Azure Grounding Search',
        url: window.location.href
      }).catch(() => {});
    } else {
      // Fallback: copy to clipboard
      const url = window.location.href;
      navigator.clipboard.writeText(url).then(() => {
        alert('Link copied to clipboard!');
      }).catch(() => {
        alert('Unable to share. Please copy the URL manually.');
      });
    }
  });
}