
import React, { useState } from 'react';
import { getMealSuggestion } from '../services/geminiService';
import { MENU_ITEMS } from '../constants';

const MealSuggester: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [prompt, setPrompt] = useState('');
    const [suggestion, setSuggestion] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSuggestion = async () => {
        if (!prompt.trim()) return;
        setIsLoading(true);
        setSuggestion('');
        try {
            const result = await getMealSuggestion(prompt, MENU_ITEMS);
            setSuggestion(result);
        } catch (error) {
            setSuggestion('Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-amber-600 transition-transform transform hover:scale-110 z-50 flex items-center gap-2"
                aria-label="Open AI Meal Suggester"
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
                </svg>
                <span className="hidden sm:inline">Need a suggestion?</span>
            </button>
        );
    }

    return (
        <div className="fixed bottom-6 right-6 bg-white p-6 rounded-lg shadow-2xl z-50 w-full max-w-sm border border-gray-200">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-dark">AI Meal Suggester ✨</h3>
                <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-700">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <p className="text-sm text-gray-600 mb-4">Tell me what you're craving! (e.g., "something spicy" or "a light snack")</p>
            <div className="flex gap-2">
                <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSuggestion()}
                    placeholder="I'm in the mood for..."
                    className="flex-grow p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                    disabled={isLoading}
                />
                <button
                    onClick={handleSuggestion}
                    disabled={isLoading}
                    className="bg-primary text-white px-4 py-2 rounded-md hover:bg-amber-600 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isLoading ? (
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    ) : 'Ask'}
                </button>
            </div>
            {suggestion && (
                <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-md">
                    <p className="text-sm text-gray-800">
                        <span className="font-semibold">Suggestion:</span> {suggestion}
                    </p>
                </div>
            )}
        </div>
    );
};

export default MealSuggester;
