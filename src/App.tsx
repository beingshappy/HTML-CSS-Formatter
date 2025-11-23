import { useState } from 'react';
import { Code2, Copy, CheckCheck, AlertCircle } from 'lucide-react';
import { formatHTML, formatCSS } from './lib/formatter';

function App() {
  const [htmlInput, setHtmlInput] = useState('');
  const [cssInput, setCssInput] = useState('');
  const [htmlOutput, setHtmlOutput] = useState('');
  const [cssOutput, setCssOutput] = useState('');
  const [htmlError, setHtmlError] = useState('');
  const [cssError, setCssError] = useState('');
  const [htmlCopied, setHtmlCopied] = useState(false);
  const [cssCopied, setCssCopied] = useState(false);

  const handleFormatHTML = () => {
    try {
      setHtmlError('');
      const formatted = formatHTML(htmlInput);
      setHtmlOutput(formatted);
    } catch (error) {
      setHtmlError(error instanceof Error ? error.message : 'Invalid HTML markup');
      setHtmlOutput('');
    }
  };

  const handleFormatCSS = () => {
    try {
      setCssError('');
      const formatted = formatCSS(cssInput);
      setCssOutput(formatted);
    } catch (error) {
      setCssError(error instanceof Error ? error.message : 'Invalid CSS syntax');
      setCssOutput('');
    }
  };

  const copyToClipboard = async (text: string, type: 'html' | 'css') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'html') {
        setHtmlCopied(true);
        setTimeout(() => setHtmlCopied(false), 2000);
      } else {
        setCssCopied(true);
        setTimeout(() => setCssCopied(false), 2000);
      }
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Code2 className="w-8 h-8 text-emerald-400" />
          <h1 className="text-3xl font-bold">Code Formatter</h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="bg-slate-900 rounded-lg border border-slate-800 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
                <h2 className="font-semibold text-sm text-slate-300">HTML Input</h2>
                <button
                  onClick={handleFormatHTML}
                  disabled={!htmlInput.trim()}
                  className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-700 disabled:text-slate-500 text-white text-sm font-medium rounded transition-colors"
                >
                  Format
                </button>
              </div>
              <textarea
                value={htmlInput}
                onChange={(e) => setHtmlInput(e.target.value)}
                placeholder="Paste your HTML here..."
                className="w-full h-64 px-4 py-3 bg-slate-900 text-slate-100 font-mono text-sm resize-none focus:outline-none placeholder:text-slate-600"
              />
            </div>

            <div className="bg-slate-900 rounded-lg border border-slate-800 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
                <h2 className="font-semibold text-sm text-slate-300">CSS Input</h2>
                <button
                  onClick={handleFormatCSS}
                  disabled={!cssInput.trim()}
                  className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-700 disabled:text-slate-500 text-white text-sm font-medium rounded transition-colors"
                >
                  Format
                </button>
              </div>
              <textarea
                value={cssInput}
                onChange={(e) => setCssInput(e.target.value)}
                placeholder="Paste your CSS here..."
                className="w-full h-64 px-4 py-3 bg-slate-900 text-slate-100 font-mono text-sm resize-none focus:outline-none placeholder:text-slate-600"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-900 rounded-lg border border-slate-800 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
                <h2 className="font-semibold text-sm text-slate-300">HTML Output</h2>
                {htmlOutput && (
                  <button
                    onClick={() => copyToClipboard(htmlOutput, 'html')}
                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded transition-colors"
                  >
                    {htmlCopied ? (
                      <>
                        <CheckCheck className="w-4 h-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy
                      </>
                    )}
                  </button>
                )}
              </div>
              {htmlError ? (
                <div className="px-4 py-3 bg-red-950/50 border-l-4 border-red-500 m-4 rounded">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-red-400 text-sm">Error</p>
                      <p className="text-red-300 text-sm mt-1">{htmlError}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <textarea
                  value={htmlOutput}
                  readOnly
                  placeholder="Formatted HTML will appear here..."
                  className="w-full h-64 px-4 py-3 bg-slate-900 text-slate-100 font-mono text-sm resize-none focus:outline-none placeholder:text-slate-600"
                />
              )}
            </div>

            <div className="bg-slate-900 rounded-lg border border-slate-800 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
                <h2 className="font-semibold text-sm text-slate-300">CSS Output</h2>
                {cssOutput && (
                  <button
                    onClick={() => copyToClipboard(cssOutput, 'css')}
                    className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium rounded transition-colors"
                  >
                    {cssCopied ? (
                      <>
                        <CheckCheck className="w-4 h-4" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy
                      </>
                    )}
                  </button>
                )}
              </div>
              {cssError ? (
                <div className="px-4 py-3 bg-red-950/50 border-l-4 border-red-500 m-4 rounded">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-red-400 text-sm">Error</p>
                      <p className="text-red-300 text-sm mt-1">{cssError}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <textarea
                  value={cssOutput}
                  readOnly
                  placeholder="Formatted CSS will appear here..."
                  className="w-full h-64 px-4 py-3 bg-slate-900 text-slate-100 font-mono text-sm resize-none focus:outline-none placeholder:text-slate-600"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
