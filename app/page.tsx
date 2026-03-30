'use client';
import { useState } from 'react';

const EMBASSIES = ['United States (US)', 'United Kingdom (UK)', 'Canada', 'Australia', 'Germany', 'France', 'Japan', 'South Korea', 'Netherlands', 'Spain', 'Italy', 'Singapore', 'UAE', 'Saudi Arabia', 'India'];
const VISA_TYPES = ['Tourist / Visitor Visa', 'Student Visa', 'Work / Employment Visa', 'Business Visa', 'Dependent Visa', 'Transit Visa', 'Journalist / Media Visa', 'Research / Academic Visa', 'Medical Treatment Visa', 'Immigrant / Family Visa'];

export default function EmbassyInterview() {
  const [embassy, setEmbassy] = useState('');
  const [visaType, setVisaType] = useState('');
  const [purpose, setPurpose] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    if (!embassy || !visaType) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are an expert visa and immigration interview coach. Generate a comprehensive embassy interview preparation guide.

**Embassy:** ${embassy}
**Visa Type:** ${visaType}
**Purpose of Travel:** ${purpose || 'General travel purposes'}

Provide a detailed guide in markdown format with:

## 🎤 Most Common Interview Questions
Top 15-20 questions likely asked at ${embassy} ${visaType} interviews, organized by category:
- Purpose & Intent questions
- Financial questions
- Ties to home country questions
- Previous travel history questions
- Family/relationship questions

## ✅ Model Answers & Response Strategies
For each category, provide:
- What consular officers are looking for
- What NOT to say
- Supporting documents to bring
- Body language tips

## 📋 Documents to Bring
Complete document checklist for ${embassy} ${visaType} interview:
- Required documents
- Supporting documents that strengthen your case
- Documents that raise red flags and how to address them
- Digital vs. physical document preferences

## ⚠️ Top Reasons for Visa Denial
Common reasons ${visaType} visas are denied at ${embassy} and how to avoid them:
- 214(b) inadmissibility
- Documentation issues
- Financial insufficiency
- Ties to home country concerns
- Misrepresentation

## 🗣️ Practice Interview Simulation
A mock interview dialogue with a consular officer asking tough questions about ${purpose || visaType}, with ideal responses and explanations

## 💡 Day-of-Interview Tips
Practical advice for the day of your ${embassy} interview:
- What time to arrive
- Security screening procedures
- What you can and cannot bring
- How to dress appropriately
- How to handle nerves

Format with clear markdown headers, bullet points, and emoji.`
        })
      });
      const data = await res.json();
      setOutput(data.output || 'No output generated.');
    } catch { setOutput('Error generating report. Please try again.'); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="text-5xl mb-3">🏛️</div>
          <h1 className="text-3xl font-bold text-green-400 mb-2">AI Embassy Interview Prep</h1>
          <p className="text-gray-400">Prepare for your visa interview with confidence — questions, answers, and strategies</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Embassy / Consulate</label>
              <select value={embassy} onChange={e => setEmbassy(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-green-500">
                <option value="">Select embassy...</option>
                {EMBASSIES.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Visa Type</label>
              <select value={visaType} onChange={e => setVisaType(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-green-500">
                <option value="">Select visa type...</option>
                {VISA_TYPES.map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Purpose of Travel</label>
              <input type="text" value={purpose} onChange={e => setPurpose(e.target.value)} placeholder="Brief description of your travel purpose"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
            <button onClick={generate} disabled={loading || !embassy || !visaType}
              className="w-full bg-green-600 hover:bg-green-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold py-3 rounded-xl transition-colors">
              {loading ? '⏳ Generating...' : '🏛️ Generate Interview Guide'}
            </button>
          </div>
          <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-green-300 mb-4">📄 Interview Guide</h2>
            {loading && <div className="flex items-center justify-center h-64 text-gray-400"><div className="text-center"><div className="animate-spin text-3xl mb-3">⚙️</div><p>Generating your guide...</p></div></div>}
            {!loading && !output && <div className="flex items-center justify-center h-64 text-gray-500"><p>Your interview guide will appear here</p></div>}
            {output && <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap overflow-auto max-h-[600px]">{output}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
