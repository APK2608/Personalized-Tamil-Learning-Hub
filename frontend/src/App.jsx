import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import UyirEzhuthukkal from './pages/UyirEzhuthukkal';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
                <header className="bg-indigo-600 text-white p-4 shadow-md flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Personalized Tamil Learning Hub</h1>
                    <div className="text-sm font-semibold bg-indigo-800 px-3 py-1 rounded-full cursor-pointer hover:bg-indigo-700">Student: Karthik</div>
                </header>
                <main className="p-4">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/uyir-ezhuthukkal" element={<UyirEzhuthukkal />} />
                    </Routes>
                </main>
            </div>
        </Router>
    )
}

export default App
