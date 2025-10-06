// Data from the application
const dashboardData = {
  companies: ["Freshworks", "Salesforce", "Zendesk", "HubSpot", "Zoho", "ServiceNow"],
  pricing_data: [
    {"Company": "Freshworks", "Free_Plan": "Yes (2 agents)", "Basic_Plan_Price": 15, "Pro_Plan_Price": 49, "Enterprise_Price": 79, "AI_Add_on_Cost": "29"},
    {"Company": "Salesforce", "Free_Plan": "No", "Basic_Plan_Price": 25, "Pro_Plan_Price": 165, "Enterprise_Price": 330, "AI_Add_on_Cost": "Included"},
    {"Company": "Zendesk", "Free_Plan": "No", "Basic_Plan_Price": 19, "Pro_Plan_Price": 55, "Enterprise_Price": 115, "AI_Add_on_Cost": "Separate"},
    {"Company": "HubSpot", "Free_Plan": "Yes (limited)", "Basic_Plan_Price": 20, "Pro_Plan_Price": 100, "Enterprise_Price": 1200, "AI_Add_on_Cost": "Included"},
    {"Company": "Zoho", "Free_Plan": "Yes (3 users)", "Basic_Plan_Price": 14, "Pro_Plan_Price": 35, "Enterprise_Price": 50, "AI_Add_on_Cost": "Included"},
    {"Company": "ServiceNow", "Free_Plan": "No", "Basic_Plan_Price": "Quote-based", "Pro_Plan_Price": "Quote-based", "Enterprise_Price": "10K-500K+", "AI_Add_on_Cost": "Extra"}
  ],
  features_data: [
    {"Company": "Freshworks", "Ticketing_Rating": 4.4, "CRM_Integration": 4.3, "AI_Automation": 4.2, "Omnichannel_Support": 4.3, "Integration_Count": "1000+"},
    {"Company": "Salesforce", "Ticketing_Rating": 4.2, "CRM_Integration": 4.8, "AI_Automation": 4.6, "Omnichannel_Support": 4.4, "Integration_Count": "5000+"},
    {"Company": "Zendesk", "Ticketing_Rating": 4.5, "CRM_Integration": 3.8, "AI_Automation": 4.3, "Omnichannel_Support": 4.6, "Integration_Count": "1000+"},
    {"Company": "HubSpot", "Ticketing_Rating": 4.1, "CRM_Integration": 4.7, "AI_Automation": 4.5, "Omnichannel_Support": 4.2, "Integration_Count": "1000+"},
    {"Company": "Zoho", "Ticketing_Rating": 4.0, "CRM_Integration": 4.2, "AI_Automation": 3.9, "Omnichannel_Support": 4.0, "Integration_Count": "500+"},
    {"Company": "ServiceNow", "Ticketing_Rating": 4.3, "CRM_Integration": 4.4, "AI_Automation": 4.7, "Omnichannel_Support": 4.5, "Integration_Count": "2000+"}
  ],
  satisfaction_data: [
    {"Company": "Freshworks", "G2_Rating": 4.4, "Capterra_Rating": 4.7, "Gartner_Position": "Not Listed", "NPS_Score": 52, "CSAT_Score": 88},
    {"Company": "Salesforce", "G2_Rating": 4.4, "Capterra_Rating": 4.4, "Gartner_Position": "Leader", "NPS_Score": 31, "CSAT_Score": 82},
    {"Company": "Zendesk", "G2_Rating": 4.3, "Capterra_Rating": 4.4, "Gartner_Position": "Visionary", "NPS_Score": 45, "CSAT_Score": 86},
    {"Company": "HubSpot", "G2_Rating": 4.6, "Capterra_Rating": 4.7, "Gartner_Position": "Niche Player", "NPS_Score": 77, "CSAT_Score": 91},
    {"Company": "Zoho", "G2_Rating": 4.2, "Capterra_Rating": 4.3, "Gartner_Position": "Not Listed", "NPS_Score": 38, "CSAT_Score": 84},
    {"Company": "ServiceNow", "G2_Rating": 4.2, "Capterra_Rating": 4.4, "Gartner_Position": "Leader", "NPS_Score": 28, "CSAT_Score": 80}
  ],
  market_data: [
    {"Company": "Freshworks", "Customer_Count": "50K+", "Revenue_2024_Million": 720, "Market_Share_Percent": 3.6, "Growth_Rate_Percent": 21, "Employee_Count": "5K+"},
    {"Company": "Salesforce", "Customer_Count": "150K+", "Revenue_2024_Million": 34800, "Market_Share_Percent": 19.8, "Growth_Rate_Percent": 11, "Employee_Count": "73K+"},
    {"Company": "Zendesk", "Customer_Count": "100K+", "Revenue_2024_Million": 2140, "Market_Share_Percent": 16.7, "Growth_Rate_Percent": 23, "Employee_Count": "6K+"},
    {"Company": "HubSpot", "Customer_Count": "135K+", "Revenue_2024_Million": 2306, "Market_Share_Percent": 12.4, "Growth_Rate_Percent": 20, "Employee_Count": "8K+"},
    {"Company": "Zoho", "Customer_Count": "75K+", "Revenue_2024_Million": 1000, "Market_Share_Percent": 5.2, "Growth_Rate_Percent": 18, "Employee_Count": "14K+"},
    {"Company": "ServiceNow", "Customer_Count": "7K+", "Revenue_2024_Million": 9900, "Market_Share_Percent": 4.8, "Growth_Rate_Percent": 22, "Employee_Count": "22K+"}
  ],
  operational_data: [
    {"Company": "Freshworks", "Uptime_SLA": "99.5%", "API_Performance": 4.2, "Security_Compliance": "SOC2, GDPR", "Resolution_Speed_Hours": 4.2, "First_Response_Time_Hours": 0.8},
    {"Company": "Salesforce", "Uptime_SLA": "99.9%", "API_Performance": 4.7, "Security_Compliance": "SOC2, GDPR, HIPAA, FedRAMP", "Resolution_Speed_Hours": 8.5, "First_Response_Time_Hours": 2.1},
    {"Company": "Zendesk", "Uptime_SLA": "99.9%", "API_Performance": 4.4, "Security_Compliance": "SOC2, GDPR, HIPAA", "Resolution_Speed_Hours": 3.8, "First_Response_Time_Hours": 0.6},
    {"Company": "HubSpot", "Uptime_SLA": "99.9%", "API_Performance": 4.5, "Security_Compliance": "SOC2, GDPR, HIPAA", "Resolution_Speed_Hours": 6.2, "First_Response_Time_Hours": 1.5},
    {"Company": "Zoho", "Uptime_SLA": "99.5%", "API_Performance": 4.1, "Security_Compliance": "SOC2, GDPR", "Resolution_Speed_Hours": 5.1, "First_Response_Time_Hours": 1.2},
    {"Company": "ServiceNow", "Uptime_SLA": "99.95%", "API_Performance": 4.6, "Security_Compliance": "SOC2, GDPR, FedRAMP, FISMA", "Resolution_Speed_Hours": 12.0, "First_Response_Time_Hours": 4.0}
  ],
  financial_data: [
    {"Company": "Freshworks", "Revenue_Growth_Percent": 21, "Operating_Margin_Percent": 14, "R_D_Investment_Percent": 25, "Recent_Acquisitions": "Device42", "Market_Cap_Billion": 3.2},
    {"Company": "Salesforce", "Revenue_Growth_Percent": 11, "Operating_Margin_Percent": 18, "R_D_Investment_Percent": 15, "Recent_Acquisitions": "Multiple", "Market_Cap_Billion": 266.0},
    {"Company": "Zendesk", "Revenue_Growth_Percent": 23, "Operating_Margin_Percent": 12, "R_D_Investment_Percent": 20, "Recent_Acquisitions": "Tymeshift", "Market_Cap_Billion": 8.9},
    {"Company": "HubSpot", "Revenue_Growth_Percent": 20, "Operating_Margin_Percent": 15, "R_D_Investment_Percent": 22, "Recent_Acquisitions": "PieSync", "Market_Cap_Billion": 34.2},
    {"Company": "Zoho", "Revenue_Growth_Percent": 18, "Operating_Margin_Percent": 16, "R_D_Investment_Percent": 18, "Recent_Acquisitions": "Multiple", "Market_Cap_Billion": 7.1},
    {"Company": "ServiceNow", "Revenue_Growth_Percent": 22, "Operating_Margin_Percent": 25, "R_D_Investment_Percent": 12, "Recent_Acquisitions": "Moveworks", "Market_Cap_Billion": 180.0}
  ],
  swot_analysis: {
    strengths: [
      "Competitive pricing across all segments",
      "Balanced feature set with no major gaps", 
      "Strong customer satisfaction (88% CSAT)",
      "Fast growing revenue (21% YoY)",
      "Good operational performance (4.2hr resolution)",
      "Strong in mid-market segment",
      "AI integration (Freddy AI) driving value"
    ],
    weaknesses: [
      "Lower market share (3.6% vs leaders 16-20%)",
      "Smaller customer base (50K vs 100K+ competitors)",
      "Limited enterprise-grade features vs ServiceNow/Salesforce",
      "Lower NPS (52) compared to HubSpot (77)",
      "Fewer integrations (1000+) vs Salesforce (5000+)",
      "Less brand recognition in enterprise segment"
    ],
    opportunities: [
      "Mid-market customer migration from expensive enterprise solutions",
      "AI-powered automation driving new customer acquisition",
      "International expansion in underserved markets",
      "Cross-selling additional products to existing customers",
      "Industry-specific solutions development",
      "Strategic acquisitions for capability expansion"
    ],
    threats: [
      "Price wars with Zoho and HubSpot in SMB segment",
      "Enterprise vendors moving downmarket with stripped versions",
      "Market consolidation reducing independent options",
      "Economic downturn affecting SMB technology spending",
      "Large competitors matching AI capabilities",
      "Customer churn to specialized point solutions"
    ]
  },
  recommendations: [
    {"Priority": "High", "Recommendation": "Strengthen enterprise features to compete with Salesforce/ServiceNow", "Expected_Impact": "Increase enterprise market share from 3.6% to 6%+", "Investment_Required": "High - R&D, sales team expansion"},
    {"Priority": "High", "Recommendation": "Improve NPS through enhanced customer success programs", "Expected_Impact": "Improve NPS from 52 to 65+ (industry benchmark)", "Investment_Required": "Medium - Customer success team, training"},
    {"Priority": "Medium", "Recommendation": "Expand integration marketplace to match larger competitors", "Expected_Impact": "Reduce integration-related churn by 30%", "Investment_Required": "Medium - API development, partner management"},
    {"Priority": "Medium", "Recommendation": "Develop industry-specific solutions for healthcare/finance", "Expected_Impact": "Capture 15% of vertical-specific market segments", "Investment_Required": "Low - Solution customization, vertical marketing"},
    {"Priority": "Low", "Recommendation": "Consider strategic acquisition of complementary technologies", "Expected_Impact": "Accelerate feature development and market expansion", "Investment_Required": "High - Acquisition costs, integration expenses"}
  ]
};

// Freshworks brand colors for charts
const chartColors = ['#4FD1C7', '#2E8B8B', '#00D4AA', '#ECEBD5', '#5D878F', '#DB4545'];

// Global variables to store chart instances
let chartInstances = {};

// Navigation handling
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing dashboard...');
  initializeNavigation();
  initializeCharts();
  populateTables();
  populateCards();
  populateSWOT();
  populateRecommendations();
});

function initializeNavigation() {
  console.log('Initializing navigation...');
  const tabs = document.querySelectorAll('.nav__tab');
  const sections = document.querySelectorAll('.section');

  console.log('Found tabs:', tabs.length);
  console.log('Found sections:', sections.length);

  tabs.forEach((tab, index) => {
    console.log(`Tab ${index}:`, tab.dataset.tab);
    tab.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      const targetSection = this.dataset.tab;
      console.log('Tab clicked:', targetSection);
      
      // Update active tab
      tabs.forEach(t => {
        t.classList.remove('nav__tab--active');
      });
      this.classList.add('nav__tab--active');
      
      // Update active section
      sections.forEach(s => {
        s.classList.remove('section--active');
        s.style.display = 'none';
      });
      
      const targetElement = document.getElementById(targetSection);
      if (targetElement) {
        targetElement.classList.add('section--active');
        targetElement.style.display = 'block';
        console.log('Section activated:', targetSection);
        
        // Re-render charts if needed for the active section
        setTimeout(() => {
          initializeChartsForSection(targetSection);
        }, 100);
      } else {
        console.error('Target section not found:', targetSection);
      }
    });
  });
}

function initializeChartsForSection(sectionId) {
  switch(sectionId) {
    case 'pricing':
      if (!chartInstances.pricingChart) {
        createPricingChart();
      }
      break;
    case 'features':
      if (!chartInstances.featuresChart) {
        createFeaturesChart();
      }
      break;
    case 'satisfaction':
      if (!chartInstances.satisfactionChart) {
        createSatisfactionChart();
      }
      break;
    case 'market':
      if (!chartInstances.marketShareChart) {
        createMarketShareChart();
      }
      if (!chartInstances.revenueGrowthChart) {
        createRevenueGrowthChart();
      }
      break;
    case 'operational':
      if (!chartInstances.operationalChart) {
        createOperationalChart();
      }
      break;
    case 'financial':
      if (!chartInstances.revenueGrowthComparisonChart) {
        createRevenueGrowthComparisonChart();
      }
      if (!chartInstances.rdInvestmentChart) {
        createRDInvestmentChart();
      }
      break;
  }
}

function initializeCharts() {
  console.log('Initializing charts...');
  // Only initialize charts that are visible on load (Executive Summary)
  // Other charts will be initialized when their tabs are clicked
}

function createPricingChart() {
  const ctx = document.getElementById('pricingChart');
  if (!ctx) return;
  
  const companies = dashboardData.pricing_data.filter(item => 
    typeof item.Basic_Plan_Price === 'number' && 
    typeof item.Pro_Plan_Price === 'number' && 
    typeof item.Enterprise_Price === 'number'
  );
  
  chartInstances.pricingChart = new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: {
      labels: companies.map(item => item.Company),
      datasets: [
        {
          label: 'Basic Plan ($)',
          data: companies.map(item => item.Basic_Plan_Price),
          backgroundColor: chartColors[0],
          borderRadius: 4,
          borderWidth: 0
        },
        {
          label: 'Pro Plan ($)',
          data: companies.map(item => item.Pro_Plan_Price),
          backgroundColor: chartColors[1],
          borderRadius: 4,
          borderWidth: 0
        },
        {
          label: 'Enterprise ($)',
          data: companies.map(item => item.Enterprise_Price),
          backgroundColor: chartColors[2],
          borderRadius: 4,
          borderWidth: 0
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'Monthly Pricing Comparison Across Plans',
          font: { size: 16, weight: '600' },
          color: '#2D3748'
        },
        legend: {
          position: 'top',
          labels: {
            font: { size: 12, weight: '500' },
            color: '#2D3748'
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Monthly Price (USD)',
            font: { size: 12, weight: '500' },
            color: '#2D3748'
          },
          ticks: {
            color: '#718096'
          },
          grid: {
            color: '#E2E8F0'
          }
        },
        x: {
          ticks: {
            color: '#718096'
          },
          grid: {
            display: false
          }
        }
      }
    }
  });
}

function createFeaturesChart() {
  const ctx = document.getElementById('featuresChart');
  if (!ctx) return;
  
  chartInstances.featuresChart = new Chart(ctx.getContext('2d'), {
    type: 'radar',
    data: {
      labels: ['Ticketing', 'CRM Integration', 'AI Automation', 'Omnichannel Support'],
      datasets: dashboardData.features_data.map((company, index) => ({
        label: company.Company,
        data: [
          company.Ticketing_Rating,
          company.CRM_Integration,
          company.AI_Automation,
          company.Omnichannel_Support
        ],
        backgroundColor: `${chartColors[index % chartColors.length]}20`,
        borderColor: chartColors[index % chartColors.length],
        borderWidth: company.Company === 'Freshworks' ? 3 : 2,
        pointBackgroundColor: chartColors[index % chartColors.length],
        pointBorderColor: '#fff',
        pointBorderWidth: 2
      }))
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'Feature Ratings Comparison (1-5 Scale)',
          font: { size: 16, weight: '600' },
          color: '#2D3748'
        },
        legend: {
          position: 'bottom',
          labels: {
            font: { size: 11 },
            color: '#2D3748'
          }
        }
      },
      scales: {
        r: {
          beginAtZero: true,
          max: 5,
          min: 0,
          ticks: {
            stepSize: 1,
            color: '#718096',
            backdropColor: 'transparent'
          },
          grid: {
            color: '#E2E8F0'
          },
          angleLines: {
            color: '#E2E8F0'
          },
          pointLabels: {
            color: '#2D3748',
            font: { size: 11, weight: '500' }
          }
        }
      }
    }
  });
}

function createSatisfactionChart() {
  const ctx = document.getElementById('satisfactionChart');
  if (!ctx) return;
  
  chartInstances.satisfactionChart = new Chart(ctx.getContext('2d'), {
    type: 'scatter',
    data: {
      datasets: dashboardData.satisfaction_data.map((company, index) => ({
        label: company.Company,
        data: [{
          x: company.NPS_Score,
          y: company.CSAT_Score
        }],
        backgroundColor: chartColors[index % chartColors.length],
        borderColor: chartColors[index % chartColors.length],
        pointRadius: company.Company === 'Freshworks' ? 10 : 8,
        pointHoverRadius: company.Company === 'Freshworks' ? 12 : 10
      }))
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'NPS vs Customer Satisfaction Scores',
          font: { size: 16, weight: '600' },
          color: '#2D3748'
        },
        legend: {
          position: 'bottom',
          labels: {
            font: { size: 11 },
            color: '#2D3748'
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Net Promoter Score (NPS)',
            font: { size: 12, weight: '500' },
            color: '#2D3748'
          },
          ticks: {
            color: '#718096'
          },
          grid: {
            color: '#E2E8F0'
          }
        },
        y: {
          title: {
            display: true,
            text: 'Customer Satisfaction (%)',
            font: { size: 12, weight: '500' },
            color: '#2D3748'
          },
          ticks: {
            color: '#718096'
          },
          grid: {
            color: '#E2E8F0'
          }
        }
      }
    }
  });
}

function createMarketShareChart() {
  const ctx = document.getElementById('marketShareChart');
  if (!ctx) return;
  
  chartInstances.marketShareChart = new Chart(ctx.getContext('2d'), {
    type: 'pie',
    data: {
      labels: dashboardData.market_data.map(item => item.Company),
      datasets: [{
        data: dashboardData.market_data.map(item => item.Market_Share_Percent),
        backgroundColor: chartColors,
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            font: { size: 11 },
            color: '#2D3748'
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.label + ': ' + context.parsed + '%';
            }
          }
        }
      }
    }
  });
}

function createRevenueGrowthChart() {
  const ctx = document.getElementById('revenueGrowthChart');
  if (!ctx) return;
  
  chartInstances.revenueGrowthChart = new Chart(ctx.getContext('2d'), {
    type: 'bubble',
    data: {
      datasets: dashboardData.market_data.map((company, index) => ({
        label: company.Company,
        data: [{
          x: company.Revenue_2024_Million,
          y: company.Growth_Rate_Percent,
          r: Math.sqrt(company.Market_Share_Percent) * 8
        }],
        backgroundColor: `${chartColors[index % chartColors.length]}60`,
        borderColor: chartColors[index % chartColors.length],
        borderWidth: company.Company === 'Freshworks' ? 3 : 2
      }))
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            font: { size: 11 },
            color: '#2D3748'
          }
        }
      },
      scales: {
        x: {
          type: 'logarithmic',
          title: {
            display: true,
            text: 'Revenue 2024 (Million USD)',
            font: { size: 12, weight: '500' },
            color: '#2D3748'
          },
          ticks: {
            color: '#718096'
          },
          grid: {
            color: '#E2E8F0'
          }
        },
        y: {
          title: {
            display: true,
            text: 'Growth Rate (%)',
            font: { size: 12, weight: '500' },
            color: '#2D3748'
          },
          ticks: {
            color: '#718096'
          },
          grid: {
            color: '#E2E8F0'
          }
        }
      }
    }
  });
}

function createOperationalChart() {
  const ctx = document.getElementById('operationalChart');
  if (!ctx) return;
  
  chartInstances.operationalChart = new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: {
      labels: dashboardData.operational_data.map(item => item.Company),
      datasets: [
        {
          label: 'API Performance (1-5)',
          data: dashboardData.operational_data.map(item => item.API_Performance),
          backgroundColor: chartColors[0],
          borderRadius: 4,
          yAxisID: 'y'
        },
        {
          label: 'Resolution Speed (Hours)',
          data: dashboardData.operational_data.map(item => item.Resolution_Speed_Hours),
          backgroundColor: chartColors[1],
          borderRadius: 4,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: 'Operational Performance Metrics',
          font: { size: 16, weight: '600' },
          color: '#2D3748'
        },
        legend: {
          position: 'top',
          labels: {
            font: { size: 12 },
            color: '#2D3748'
          }
        }
      },
      scales: {
        y: {
          type: 'linear',
          display: true,
          position: 'left',
          title: {
            display: true,
            text: 'API Performance Rating',
            font: { size: 12, weight: '500' },
            color: '#2D3748'
          },
          ticks: {
            color: '#718096'
          },
          grid: {
            color: '#E2E8F0'
          }
        },
        y1: {
          type: 'linear',
          display: true,
          position: 'right',
          title: {
            display: true,
            text: 'Resolution Speed (Hours)',
            font: { size: 12, weight: '500' },
            color: '#2D3748'
          },
          ticks: {
            color: '#718096'
          },
          grid: {
            drawOnChartArea: false,
            color: '#E2E8F0'
          }
        },
        x: {
          ticks: {
            color: '#718096'
          },
          grid: {
            display: false
          }
        }
      }
    }
  });
}

function createRevenueGrowthComparisonChart() {
  const ctx = document.getElementById('revenueGrowthComparisonChart');
  if (!ctx) return;
  
  chartInstances.revenueGrowthComparisonChart = new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: {
      labels: dashboardData.financial_data.map(item => item.Company),
      datasets: [{
        label: 'Revenue Growth (%)',
        data: dashboardData.financial_data.map(item => item.Revenue_Growth_Percent),
        backgroundColor: chartColors[0],
        borderRadius: 4,
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: 'Growth Rate (%)',
            font: { size: 12, weight: '500' },
            color: '#2D3748'
          },
          ticks: {
            color: '#718096'
          },
          grid: {
            color: '#E2E8F0'
          }
        },
        x: {
          ticks: {
            color: '#718096'
          },
          grid: {
            display: false
          }
        }
      }
    }
  });
}

function createRDInvestmentChart() {
  const ctx = document.getElementById('rdInvestmentChart');
  if (!ctx) return;
  
  chartInstances.rdInvestmentChart = new Chart(ctx.getContext('2d'), {
    type: 'doughnut',
    data: {
      labels: dashboardData.financial_data.map(item => item.Company),
      datasets: [{
        data: dashboardData.financial_data.map(item => item.R_D_Investment_Percent),
        backgroundColor: chartColors,
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            font: { size: 11 },
            color: '#2D3748'
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return context.label + ': ' + context.parsed + '% of revenue';
            }
          }
        }
      }
    }
  });
}

function populateTables() {
  populatePricingTable();
  populateOperationalTable();
  populateFinancialTable();
}

function populatePricingTable() {
  const tbody = document.getElementById('pricingTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  
  dashboardData.pricing_data.forEach(item => {
    const row = document.createElement('tr');
    if (item.Company === 'Freshworks') {
      row.classList.add('freshworks-row');
    }
    
    row.innerHTML = `
      <td><strong>${item.Company}</strong></td>
      <td>${item.Free_Plan}</td>
      <td>$${typeof item.Basic_Plan_Price === 'number' ? item.Basic_Plan_Price : item.Basic_Plan_Price}</td>
      <td>$${typeof item.Pro_Plan_Price === 'number' ? item.Pro_Plan_Price : item.Pro_Plan_Price}</td>
      <td>$${typeof item.Enterprise_Price === 'number' ? item.Enterprise_Price : item.Enterprise_Price}</td>
      <td>${item.AI_Add_on_Cost === '29' ? '$' + item.AI_Add_on_Cost : item.AI_Add_on_Cost}</td>
    `;
    tbody.appendChild(row);
  });
}

function populateOperationalTable() {
  const tbody = document.getElementById('operationalTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  
  dashboardData.operational_data.forEach(item => {
    const row = document.createElement('tr');
    if (item.Company === 'Freshworks') {
      row.classList.add('freshworks-row');
    }
    
    row.innerHTML = `
      <td><strong>${item.Company}</strong></td>
      <td>${item.Uptime_SLA}</td>
      <td>${item.API_Performance}/5.0</td>
      <td>${item.Security_Compliance}</td>
      <td>${item.Resolution_Speed_Hours}h</td>
      <td>${item.First_Response_Time_Hours}h</td>
    `;
    tbody.appendChild(row);
  });
}

function populateFinancialTable() {
  const tbody = document.getElementById('financialTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  
  dashboardData.financial_data.forEach(item => {
    const row = document.createElement('tr');
    if (item.Company === 'Freshworks') {
      row.classList.add('freshworks-row');
    }
    
    row.innerHTML = `
      <td><strong>${item.Company}</strong></td>
      <td>${item.Revenue_Growth_Percent}%</td>
      <td>${item.Operating_Margin_Percent}%</td>
      <td>${item.R_D_Investment_Percent}%</td>
      <td>$${item.Market_Cap_Billion}B</td>
      <td>${item.Recent_Acquisitions}</td>
    `;
    tbody.appendChild(row);
  });
}

function populateCards() {
  populateIntegrationStats();
  populateRatingsOverview();
  populateRatingPlatforms();
  populateNPSCSATAnalysis();
  populateMarketStats();
}

function populateIntegrationStats() {
  const container = document.getElementById('integrationStats');
  if (!container) return;
  container.innerHTML = '';
  
  dashboardData.features_data.forEach(item => {
    const div = document.createElement('div');
    div.className = 'integration-stat';
    div.innerHTML = `
      <span>${item.Company}</span>
      <span class="integration-count">${item.Integration_Count}</span>
    `;
    container.appendChild(div);
  });
}

function populateRatingsOverview() {
  const container = document.getElementById('ratingsOverview');
  if (!container) return;
  const freshworks = dashboardData.features_data.find(item => item.Company === 'Freshworks');
  
  container.innerHTML = `
    <div class="rating-stat">
      <span>Ticketing Rating</span>
      <span class="rating-score">${freshworks.Ticketing_Rating}/5.0</span>
    </div>
    <div class="rating-stat">
      <span>CRM Integration</span>
      <span class="rating-score">${freshworks.CRM_Integration}/5.0</span>
    </div>
    <div class="rating-stat">
      <span>AI Automation</span>
      <span class="rating-score">${freshworks.AI_Automation}/5.0</span>
    </div>
    <div class="rating-stat">
      <span>Omnichannel Support</span>
      <span class="rating-score">${freshworks.Omnichannel_Support}/5.0</span>
    </div>
  `;
}

function populateRatingPlatforms() {
  const container = document.getElementById('ratingPlatforms');
  if (!container) return;
  const freshworks = dashboardData.satisfaction_data.find(item => item.Company === 'Freshworks');
  
  container.innerHTML = `
    <div class="rating-platform">
      <span>G2 Rating</span>
      <span class="rating-score">${freshworks.G2_Rating}/5.0</span>
    </div>
    <div class="rating-platform">
      <span>Capterra Rating</span>
      <span class="rating-score">${freshworks.Capterra_Rating}/5.0</span>
    </div>
    <div class="rating-platform">
      <span>Gartner Position</span>
      <span class="rating-score">${freshworks.Gartner_Position}</span>
    </div>
  `;
}

function populateNPSCSATAnalysis() {
  const container = document.getElementById('npsCSATAnalysis');
  if (!container) return;
  const freshworks = dashboardData.satisfaction_data.find(item => item.Company === 'Freshworks');
  
  container.innerHTML = `
    <div class="rating-platform">
      <span>NPS Score</span>
      <span class="rating-score">${freshworks.NPS_Score}</span>
    </div>
    <div class="rating-platform">
      <span>CSAT Score</span>
      <span class="rating-score">${freshworks.CSAT_Score}%</span>
    </div>
  `;
}

function populateMarketStats() {
  const container = document.getElementById('marketStats');
  if (!container) return;
  const freshworks = dashboardData.market_data.find(item => item.Company === 'Freshworks');
  
  container.innerHTML = `
    <div class="market-stat">
      <div class="market-stat__value">${freshworks.Customer_Count}</div>
      <div class="market-stat__label">Customers</div>
    </div>
    <div class="market-stat">
      <div class="market-stat__value">$${freshworks.Revenue_2024_Million}M</div>
      <div class="market-stat__label">Revenue 2024</div>
    </div>
    <div class="market-stat">
      <div class="market-stat__value">${freshworks.Market_Share_Percent}%</div>
      <div class="market-stat__label">Market Share</div>
    </div>
    <div class="market-stat">
      <div class="market-stat__value">${freshworks.Growth_Rate_Percent}%</div>
      <div class="market-stat__label">Growth Rate</div>
    </div>
    <div class="market-stat">
      <div class="market-stat__value">${freshworks.Employee_Count}</div>
      <div class="market-stat__label">Employees</div>
    </div>
  `;
}

function populateSWOT() {
  const strengthsList = document.getElementById('strengthsList');
  const weaknessesList = document.getElementById('weaknessesList');
  const opportunitiesList = document.getElementById('opportunitiesList');
  const threatsList = document.getElementById('threatsList');
  
  if (strengthsList) {
    strengthsList.innerHTML = dashboardData.swot_analysis.strengths.map(item => `<li>${item}</li>`).join('');
  }
  
  if (weaknessesList) {
    weaknessesList.innerHTML = dashboardData.swot_analysis.weaknesses.map(item => `<li>${item}</li>`).join('');
  }
  
  if (opportunitiesList) {
    opportunitiesList.innerHTML = dashboardData.swot_analysis.opportunities.map(item => `<li>${item}</li>`).join('');
  }
  
  if (threatsList) {
    threatsList.innerHTML = dashboardData.swot_analysis.threats.map(item => `<li>${item}</li>`).join('');
  }
}

function populateRecommendations() {
  const container = document.getElementById('recommendationsGrid');
  if (!container) return;
  container.innerHTML = '';
  
  dashboardData.recommendations.forEach(rec => {
    const div = document.createElement('div');
    div.className = `recommendation-card recommendation-card--${rec.Priority.toLowerCase()}`;
    
    div.innerHTML = `
      <div class="recommendation-header">
        <div class="recommendation-title">${rec.Recommendation}</div>
        <div class="recommendation-priority recommendation-priority--${rec.Priority.toLowerCase()}">${rec.Priority}</div>
      </div>
      <div class="recommendation-impact"><strong>Expected Impact:</strong> ${rec.Expected_Impact}</div>
      <div class="recommendation-investment"><strong>Investment Required:</strong> ${rec.Investment_Required}</div>
    `;
    
    container.appendChild(div);
  });
}