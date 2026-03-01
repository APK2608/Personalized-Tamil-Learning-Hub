import { Link } from 'react-router-dom';

function Dashboard() {
    return (
        <div className="max-w-4xl mx-auto mt-8">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome Back, Karthik! 🌟</h2>
                <div className="flex space-x-4 mt-4">
                    <div className="bg-orange-100 text-orange-800 px-4 py-2 rounded-lg font-semibold flex items-center">
                        🔥 5 Day Streak
                    </div>
                    <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg font-semibold flex items-center">
                        ⭐ 1450 XP
                    </div>
                </div>
            </div>

            <h3 className="text-xl font-bold text-gray-800 mb-4">Your Learning Paths</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link to="/uyir-ezhuthukkal" className="block cursor-pointer hover:-translate-y-1 transition-transform">
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-6 text-white shadow-md relative overflow-hidden">
                        <h4 className="text-xl font-bold mb-2 z-10 relative">Uyir Ezhuthukkal</h4>
                        <p className="text-indigo-100 z-10 relative mb-4">Learn the 12 primary vowels of Tamil.</p>
                        <div className="w-full bg-indigo-900/40 rounded-full h-2.5">
                            <div className="bg-green-400 h-2.5 rounded-full" style={{ width: '45%' }}></div>
                        </div>
                        <p className="text-xs mt-2 font-medium">45% Complete</p>

                        <div className="absolute -bottom-4 -right-4 text-8xl opacity-10">அ</div>
                    </div>
                </Link>

                <div className="bg-gray-200 rounded-xl p-6 text-gray-500 opacity-70 relative overflow-hidden cursor-not-allowed">
                    <h4 className="text-xl font-bold mb-2 relative">Mei Ezhuthukkal</h4>
                    <p className="mb-4 relative">Learn the 18 consonants.</p>
                    <div className="inline-flex items-center px-3 py-1 bg-gray-300 text-gray-600 rounded-full text-xs font-bold">
                        🔒 Locked
                    </div>
                    <div className="absolute -bottom-4 -right-4 text-8xl opacity-10">க்</div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
