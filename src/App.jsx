import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './components/ui/card';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Loader2, Copy, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import { generateQuestions } from './lib/openrouter';

function App() {
  const [jobTitle, setJobTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!jobTitle.trim()) return;

    setLoading(true);
    setError(null);
    setQuestions([]);
    
    try {
      const results = await generateQuestions(jobTitle);
      setQuestions(results);
    } catch (err) {
      console.error(err);
      setError('Failed to generate questions. Please try again later. ' + (err.message || ''));
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-slate-100 via-gray-50 to-zinc-100 flex items-center justify-center p-4 sm:p-8 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <div className="w-full max-w-3xl">
        <Card className="shadow-2xl shadow-indigo-100/50 border border-white/60 bg-white/70 backdrop-blur-2xl rounded-3xl overflow-hidden">
          <CardHeader className="text-center pb-8 pt-10 px-8">
            <div className="mx-auto w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg shadow-indigo-200 flex items-center justify-center mb-6 transform rotate-3 hover:rotate-6 transition-transform duration-300">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <CardTitle className="text-3xl md:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-slate-800 to-gray-900">
              AI Interview Question Generator
            </CardTitle>
            <p className="text-slate-500 mt-3 text-lg max-w-lg mx-auto leading-relaxed">
              Generate thoughtful, high-signal behavioral questions for any role in seconds.
            </p>
          </CardHeader>
          <CardContent className="px-8 pb-10">
            <form onSubmit={handleGenerate} className="space-y-4 mb-10">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                <div className="relative flex flex-col sm:flex-row gap-3 bg-white p-2 rounded-2xl shadow-sm border border-gray-100">
                  <Input
                    id="jobTitle"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g., Senior Full Stack Engineer"
                    className="flex-1 text-base md:text-lg px-4 py-4 md:py-6 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-gray-400"
                    disabled={loading}
                    autoComplete="off"
                  />
                  <Button 
                    type="submit" 
                    disabled={!jobTitle.trim() || loading}
                    className="h-auto px-8 py-4 sm:py-0 rounded-xl bg-gray-900 text-white font-medium text-base shadow-md hover:bg-gray-800 hover:shadow-lg transition-all duration-200 disabled:opacity-70 disabled:hover:bg-gray-900"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Generating
                      </>
                    ) : (
                      'Generate'
                    )}
                  </Button>
                </div>
              </div>
            </form>

            {error && (
              <div className="bg-red-50/80 backdrop-blur-sm border border-red-100 rounded-2xl p-4 mb-8 flex items-start text-red-600 animate-in fade-in slide-in-from-bottom-2">
                <AlertCircle className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {questions.length > 0 && (
              <div className="space-y-6 pt-4 border-t border-gray-100">
                <h3 className="font-semibold text-gray-900 text-lg flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  Interview Questions
                </h3>
                <div className="space-y-4">
                  {questions.map((q, index) => (
                    <div 
                      key={index} 
                      className="group relative bg-white/60 hover:bg-white border border-gray-100 hover:border-indigo-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both"
                      style={{ animationDelay: `${index * 150}ms` }}
                    >
                      <div className="flex items-start gap-5">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center text-sm shadow-inner overflow-hidden relative">
                          <span className="relative z-10">{index + 1}</span>
                        </div>
                        <div className="flex-1 pr-12 pt-1">
                          <p className="text-slate-700 leading-relaxed font-medium">{q}</p>
                        </div>
                        <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-opacity md:opacity-100">
                          <button
                            onClick={() => handleCopy(q, index)}
                            className="p-2.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50/80 rounded-xl transition-all"
                            title="Copy to clipboard"
                          >
                            {copiedId === index ? (
                              <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                            ) : (
                              <Copy className="w-5 h-5" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default App;
