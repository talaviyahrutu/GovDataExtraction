
import React, { useState } from 'react';
import Header from './components/Header';
import ExtractionResults from './components/ExtractionResults';
import AIAssistant from './components/AIAssistant';
import { ExtractionType } from './types';
import { TEMPLATES } from './constants';
import { extractData } from './services/geminiService';

const App: React.FC = () => {
  const [selectedType, setSelectedType] = useState<ExtractionType>(ExtractionType.WEB);
  const [webInput, setWebInput] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleProcess = async () => {
    const input = selectedType === ExtractionType.MANUAL ? file : webInput;
    if (!input) {
      setError('Please fill in the input first.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await extractData(selectedType, input);
      setResult(data);
    } catch (err: any) {
      setError(`Error: ${err.message || 'Something went wrong. Try again.'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setWebInput('');
    setResult(null);
    setError(null);
  };

  if (result) {
    return (
      <div className="min-h-screen bg-gray-100 pb-10">
        <Header />
        <div className="max-w-4xl mx-auto p-4 space-y-6">
          <button onClick={handleReset} className="bg-gray-500 text-white px-4 py-2 rounded mb-4">← Start Over</button>
          <ExtractionResults data={result} onReset={handleReset} />
          <div className="bg-white p-4 border border-gray-300 rounded">
            <h2 className="font-bold border-b pb-2 mb-4 text-lg">Talk to AI about this data</h2>
            <AIAssistant contextData={result} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="max-w-2xl mx-auto p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Extract Data from Files or Links</h2>
          <p className="text-gray-600">Choose an option below and click the button to start.</p>
        </div>

        <div className="border border-gray-300 rounded-lg p-6 bg-gray-50">
          <div className="flex space-x-2 mb-6 justify-center">
            {TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                onClick={() => setSelectedType(tpl.id)}
                className={`px-4 py-2 border rounded ${selectedType === tpl.id ? 'bg-blue-600 text-white' : 'bg-white text-black'}`}
              >
                {tpl.title}
              </button>
            ))}
          </div>

          <div className="mb-6">
            {selectedType === ExtractionType.WEB ? (
              <div>
                <label className="block text-sm font-bold mb-1">Website URL:</label>
                <input
                  type="text"
                  value={webInput}
                  onChange={(e) => setWebInput(e.target.value)}
                  placeholder="http://example-gov-link.com"
                  className="w-full p-2 border border-gray-400 rounded"
                />
              </div>
            ) : (
              <div className="text-center p-6 border-2 border-dashed border-gray-300 bg-white">
                <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                {file && <p className="mt-2 text-green-600 font-bold">File: {file.name}</p>}
              </div>
            )}
          </div>

          {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

          <button
            onClick={handleProcess}
            disabled={loading}
            className={`w-full py-3 rounded font-bold text-white ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600'}`}
          >
            {loading ? 'Processing... please wait' : 'Get Structured Data'}
          </button>
        </div>
      </main>
    </div>
  );
};

export default App;
