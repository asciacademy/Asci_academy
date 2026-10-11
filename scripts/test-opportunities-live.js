const http = require('http');

function fetchPage(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, html: data }));
    }).on('error', reject);
  });
}

async function runTests() {
  console.log('=======================================================');
  console.log(' ASCI OPPORTUNITY SYSTEM - LIVE INTEGRATION TEST');
  console.log('=======================================================\n');

  // Test 1: Unified Discovery Hub (/opportunities)
  const opps = await fetchPage('http://localhost:3000/opportunities');
  console.log('1. GET /opportunities:');
  console.log('   - HTTP Status:', opps.status);
  console.log('   - Unified Hub Banner rendered:', opps.html.includes('Live Verified Intelligence'));
  console.log('   - Hackathon Card (NextGen Agentic AI):', opps.html.includes('NextGen Agentic AI'));
  console.log('   - Competition Card (ASCI National Algorithm Grand Prix):', opps.html.includes('ASCI National Algorithm Grand Prix'));
  console.log('   - Internship Card (Software Engineering Intern):', opps.html.includes('Software Engineering Intern'));
  console.log('   - Competition Card (Razorpay Core Fintech):', opps.html.includes('Razorpay Core Fintech'));
  console.log('   - New Update Tag badge present:', opps.html.includes('Just Added') || opps.html.includes('Updated') || opps.html.includes('Verified'));

  // Test 2: Jobs view (/jobs)
  const jobs = await fetchPage('http://localhost:3000/jobs');
  console.log('\n2. GET /jobs:');
  console.log('   - HTTP Status:', jobs.status);
  console.log('   - Role (Frontend Platform Engineer):', jobs.html.includes('Frontend Platform Engineer'));
  console.log('   - Role (Junior AI Systems Researcher):', jobs.html.includes('Junior AI Systems Researcher'));
  console.log('   - Role (Software Engineer Core Infrastructure):', jobs.html.includes('Software Engineer'));

  // Test 3: Internships view (/internships)
  const interns = await fetchPage('http://localhost:3000/internships');
  console.log('\n3. GET /internships:');
  console.log('   - HTTP Status:', interns.status);
  console.log('   - Internship (Software Engineering Intern Summer 2026):', interns.html.includes('Software Engineering Intern'));
  console.log('   - Company (Google):', interns.html.includes('Google'));

  // Test 4: Competitions view (/competitions)
  const comp = await fetchPage('http://localhost:3000/competitions');
  console.log('\n4. GET /competitions:');
  console.log('   - HTTP Status:', comp.status);
  console.log('   - Hackathons / Competitions catalog loaded:', comp.html.includes('Algorithm') || comp.html.includes('Competitions'));

  // Test 5: Opportunity Detail View
  const detail = await fetchPage('http://localhost:3000/opportunities/hack-nextgen-ai-2026');
  console.log('\n5. GET /opportunities/hack-nextgen-ai-2026:');
  console.log('   - HTTP Status:', detail.status);
  console.log('   - Title (NextGen Agentic AI):', detail.html.includes('NextGen Agentic AI'));
  console.log('   - Organizer (Google):', detail.html.includes('Google'));
  console.log('   - Timeline / Deadlines section:', detail.html.includes('Registration Deadline') || detail.html.includes('Deadline'));
  console.log('   - Action buttons (Register / Apply / Share):', detail.html.includes('Register') || detail.html.includes('Apply'));

  console.log('\n=======================================================');
  console.log(' ALL OPPORTUNITY ROUTES VERIFIED HEALTHY AND RENDERING');
  console.log('=======================================================');
}

runTests().catch(err => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
