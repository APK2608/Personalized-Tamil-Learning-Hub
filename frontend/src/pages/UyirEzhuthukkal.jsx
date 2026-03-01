import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const VOWELS = [
    { char: 'அ', sound: 'a', example: 'அம்மா (Amma)' },
    { char: 'ஆ', sound: 'aa', example: 'ஆடு (Aadu)' },
];

function UyirEzhuthukkal() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const navigate = useNavigate();

    const handleNext = () => {
        if (currentIndex < VOWELS.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            navigate('/');
        }
    };

    const currentVowel = VOWELS[currentIndex];

    return (
        <div className="max-w-2xl mx-auto mt-12 bg-white rounded-2xl shadow-xl overflow-hidden text-center">
            <div className="bg-indigo-600 p-4 flex justify-between items-center text-white">
                <button onClick={() => navigate('/')} className="hover:text-indigo-200">&larr; Back</button>
                <div className="font-bold">Uyir Ezhuthukkal - Level 1</div>
                <div className="font-bold">{currentIndex + 1} / {VOWELS.length}</div>
            </div>

            <div className="p-12">
                <div className="text-9xl text-indigo-600 font-bold mb-6 drop-shadow-sm">
                    {currentVowel.char}
                </div>

                <div className="text-2xl text-gray-600 mb-8 font-medium">
                    Sounds like "<span className="text-indigo-500 font-bold">{currentVowel.sound}</span>"
                </div>

                <div className="bg-indigo-50 rounded-xl p-6 inline-block mb-10 border border-indigo-100">
                    <span className="text-gray-500 text-sm font-semibold uppercase tracking-wider block mb-2">Example</span>
                    <span className="text-2xl font-bold text-gray-800">{currentVowel.example}</span>
                </div>

                <div className="flex justify-center flex-col gap-4">
                    <button className="bg-purple-100 text-purple-700 py-3 px-6 rounded-xl font-bold text-lg hover:bg-purple-200 transition-colors flex items-center justify-center gap-2">
                        🎤 Tap to Pronounce
                    </button>

                    <button
                        onClick={handleNext}
                        className="bg-indigo-600 text-white py-4 px-8 rounded-xl font-bold text-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                    >
                        {currentIndex < VOWELS.length - 1 ? 'Next Letter' : 'Finish Module'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default UyirEzhuthukkal;
