/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Leaf, 
  Dna, 
  Microscope, 
  Search, 
  MessageSquare, 
  X, 
  Send,
  ChevronRight,
  Menu,
  GraduationCap,
  Network
} from 'lucide-react';
import { BIOLOGY_DATA } from './constants';
import { GradeLevel, Topic, MindMapNode } from './types';
import { askBiologyQuestion } from './services/geminiService';
import { MindMapItem } from './components/MindMap';

export default function App() {
  const [view, setView] = useState<'home' | 'learning'>('home');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(10);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(BIOLOGY_DATA[10].topics[0]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('Nội dung');
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Quiz States
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, any>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<string, boolean>>({});
  const [shuffledQuizzes, setShuffledQuizzes] = useState<{ multipleChoice: any[] } | null>(null);

  // Update selected topic when grade changes
  useEffect(() => {
    const gradeData = BIOLOGY_DATA[selectedGrade];
    if (gradeData && gradeData.topics && gradeData.topics.length > 0) {
      setSelectedTopic(gradeData.topics[0]);
    } else {
      setSelectedTopic(null);
    }
    setActiveTab('Nội dung');
    setSelectedAnswers({});
    setQuizSubmitted({});
    setShuffledQuizzes(null);
  }, [selectedGrade]);

  useEffect(() => {
    setActiveTab('Nội dung');
    setSelectedAnswers({});
    setQuizSubmitted({});
    setShuffledQuizzes(null);
  }, [selectedTopic]);

  const handleShuffleOptions = (topicId: string) => {
    if (!selectedTopic) return;
    const mc = [...selectedTopic.quizzes.multipleChoice].map(q => ({
      ...q,
      options: [...q.options].sort(() => Math.random() - 0.5)
    }));
    // Note: This logic needs to carefully track the correct answer index if it moves.
    // For simplicity, let's just shuffle the questions order first or keep the correct mapping.
    // Refined shuffle:
    const shuffledMc = selectedTopic.quizzes.multipleChoice.map(q => {
      const originalOptions = q.options.map((opt, idx) => ({ text: opt, isCorrect: idx === q.correctAnswer }));
      const shuffled = [...originalOptions].sort(() => Math.random() - 0.5);
      return {
        ...q,
        shuffledOptions: shuffled.map(s => s.text),
        newCorrectIndex: shuffled.findIndex(s => s.isCorrect)
      };
    });
    setShuffledQuizzes({ multipleChoice: shuffledMc });
    setSelectedAnswers({});
    setQuizSubmitted({});
  };

  const handleQuizSubmit = (section: string) => {
    setQuizSubmitted(prev => ({ ...prev, [section]: true }));
  };

  const handleAskAi = async (e: FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;

    setIsAiLoading(true);
    setAiResponse('');
    const response = await askBiologyQuestion(aiQuery, selectedGrade);
    setAiResponse(response || 'Không có phản hồi từ AI.');
    setIsAiLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-bio-earth selection:bg-bio-green-100">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => setView('home')}
          >
            <div className="w-10 h-10 bg-bio-green-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-bio-green-600/20">
              <Leaf size={24} />
            </div>
            <h1 className="text-2xl font-serif font-bold text-bio-green-800 tracking-tight">HỌC TẬP SINH HỌC</h1>
          </div>

          <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            {[10, 11, 12, 'HSG', 'THPT'].map((grade) => (
              <button
                key={grade}
                onClick={() => {
                  setSelectedGrade(grade as GradeLevel);
                  setView('learning');
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedGrade === grade 
                    ? 'bg-white text-bio-green-700 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700 hover:bg-white/50'
                }`}
              >
                {typeof grade === 'number' ? `Lớp ${grade}` : grade === 'HSG' ? 'Thi HSG' : 'Thi THPT'}
              </button>
            ))}
          </nav>

          <button 
            onClick={() => setIsAiOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-bio-green-700 text-white rounded-full hover:bg-bio-green-800 transition-colors shadow-md"
          >
            <MessageSquare size={18} />
            <span className="hidden sm:inline text-sm font-medium">Hỏi AI</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      {view === 'home' ? (
        <main className="flex-1 overflow-y-auto">
          {/* Hero Section */}
          <section className="relative py-20 overflow-hidden">
            <div className="absolute inset-0 bg-bio-green-50/50 -z-10" />
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-bio-green-100/50 to-transparent -z-10" />
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-bio-green-700 uppercase bg-bio-green-100 rounded-full">
                    Nền tảng học tập Sinh học 4.0
                  </span>
                  <h2 className="text-5xl md:text-6xl font-serif font-bold text-slate-900 leading-tight mb-6">
                    Khám phá vẻ đẹp của <span className="text-bio-green-600">Sự sống</span>
                  </h2>
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl">
                    Hệ thống học tập Sinh học toàn diện bám sát chương trình "Kết nối tri thức với cuộc sống". 
                    Tích hợp sơ đồ tư duy, kho câu hỏi luyện tập đa dạng và trợ lý AI thông minh.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={() => {
                        setSelectedGrade(10);
                        setView('learning');
                      }}
                      className="px-8 py-4 bg-bio-green-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-bio-green-600/20 hover:bg-bio-green-700 transition-all hover:-translate-y-1"
                    >
                      Bắt đầu học ngay
                    </button>
                    <button 
                      onClick={() => setIsAiOpen(true)}
                      className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all"
                    >
                      Hỏi trợ lý AI
                    </button>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative"
                >
                  <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                    <img 
                      src="https://picsum.photos/seed/biology/800/600" 
                      alt="Biology Learning" 
                      className="w-full h-auto"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -top-6 -right-6 w-32 h-32 bg-bio-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
                  <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
                </motion.div>
              </div>
            </div>
          </section>

          {/* Grade Selection Cards */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h3 className="text-3xl font-serif font-bold text-slate-900 mb-4">Chương trình học phổ thông</h3>
                <p className="text-slate-500">Hệ thống bài học bám sát chương trình SGK</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {[10, 11, 12].map((grade) => (
                  <motion.div
                    key={grade}
                    whileHover={{ y: -10 }}
                    className="group cursor-pointer"
                    onClick={() => {
                      setSelectedGrade(grade as GradeLevel);
                      setView('learning');
                    }}
                  >
                    <div className="h-full p-8 bg-slate-50 rounded-3xl border border-slate-100 transition-all group-hover:bg-white group-hover:shadow-2xl group-hover:border-bio-green-200">
                      <div className={`w-16 h-16 mb-6 rounded-2xl flex items-center justify-center text-white transition-transform group-hover:rotate-12 ${
                        grade === 10 ? 'bg-blue-500' : grade === 11 ? 'bg-bio-green-600' : 'bg-purple-600'
                      }`}>
                        {grade === 10 ? <BookOpen size={32} /> : grade === 11 ? <Leaf size={32} /> : <Dna size={32} />}
                      </div>
                      <h4 className="text-2xl font-bold text-slate-900 mb-4">Sinh học {grade}</h4>
                      <p className="text-slate-600 mb-6 leading-relaxed">
                        {grade === 10 
                          ? 'Khám phá thế giới sống từ cấp độ phân tử, tế bào đến các phương pháp nghiên cứu sinh học hiện đại.' 
                          : grade === 11 
                          ? 'Tìm hiểu về quá trình trao đổi chất, năng lượng và các hoạt động sống cơ bản của thực vật và động vật.' 
                          : 'Nghiên cứu về di truyền học, tiến hóa và các quy luật di truyền phức tạp của thế giới sống.'}
                      </p>
                      <div className="flex items-center text-bio-green-600 font-bold gap-2 group-hover:gap-4 transition-all">
                        Khám phá ngay <ChevronRight size={20} />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Exam Prep Section */}
          <section className="py-20 bg-bio-green-50/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h3 className="text-3xl font-serif font-bold text-slate-900 mb-4">Luyện thi chuyên sâu</h3>
                <p className="text-slate-500">Chinh phục các kỳ thi quan trọng với lộ trình bài bản</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {[
                  { id: 'HSG', title: 'Bồi dưỡng Học sinh giỏi', desc: 'Hệ thống chuyên đề nâng cao, các dạng bài tập khó và đề thi HSG các cấp.', icon: <GraduationCap size={32} />, color: 'bg-amber-500' },
                  { id: 'THPT', title: 'Ôn thi Tốt nghiệp THPT', desc: 'Tổng ôn kiến thức trọng tâm, luyện đề bám sát cấu trúc của Bộ GD&ĐT.', icon: <Search size={32} />, color: 'bg-rose-500' }
                ].map((exam) => (
                  <motion.div
                    key={exam.id}
                    whileHover={{ y: -10 }}
                    className="group cursor-pointer"
                    onClick={() => {
                      setSelectedGrade(exam.id as GradeLevel);
                      setView('learning');
                    }}
                  >
                    <div className="h-full p-8 bg-white rounded-3xl border border-slate-100 transition-all group-hover:shadow-2xl group-hover:border-bio-green-200">
                      <div className={`w-16 h-16 mb-6 rounded-2xl flex items-center justify-center text-white transition-transform group-hover:rotate-12 ${exam.color}`}>
                        {exam.icon}
                      </div>
                      <h4 className="text-2xl font-bold text-slate-900 mb-4">{exam.title}</h4>
                      <p className="text-slate-600 mb-6 leading-relaxed">
                        {exam.desc}
                      </p>
                      <div className="flex items-center text-bio-green-600 font-bold gap-2 group-hover:gap-4 transition-all">
                        Bắt đầu ôn luyện <ChevronRight size={20} />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="order-2 md:order-1">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                      <div className="w-12 h-12 bg-bio-green-100 text-bio-green-600 rounded-xl flex items-center justify-center mb-4">
                        <Network size={24} />
                      </div>
                      <h5 className="font-bold text-slate-900 mb-2">Sơ đồ tư duy</h5>
                      <p className="text-sm text-slate-500">Hệ thống hóa kiến thức trực quan, dễ nhớ.</p>
                    </div>
                    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                      <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                        <GraduationCap size={24} />
                      </div>
                      <h5 className="font-bold text-slate-900 mb-2">Luyện tập</h5>
                      <p className="text-sm text-slate-500">Hàng trăm câu hỏi đa dạng các loại hình.</p>
                    </div>
                    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                      <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                        <MessageSquare size={24} />
                      </div>
                      <h5 className="font-bold text-slate-900 mb-2">Trợ lý AI</h5>
                      <p className="text-sm text-slate-500">Giải đáp thắc mắc Sinh học tức thì 24/7.</p>
                    </div>
                    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
                      <div className="w-12 h-12 bg-yellow-100 text-yellow-600 rounded-xl flex items-center justify-center mb-4">
                        <Microscope size={24} />
                      </div>
                      <h5 className="font-bold text-slate-900 mb-2">Nội dung chuẩn</h5>
                      <p className="text-sm text-slate-500">Bám sát chương trình Kết nối tri thức.</p>
                    </div>
                  </div>
                </div>
                <div className="order-1 md:order-2">
                  <h3 className="text-4xl font-serif font-bold text-slate-900 mb-6">Trải nghiệm học tập <br/><span className="text-bio-green-600">Hoàn toàn mới</span></h3>
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    Chúng tôi mang đến một phương pháp tiếp cận Sinh học hiện đại, không còn những trang sách khô khan. 
                    Mọi bài học đều được tối ưu hóa để bạn có thể nắm bắt kiến thức nhanh nhất và hiệu quả nhất.
                  </p>
                  <ul className="space-y-4">
                    {[
                      'Giao diện thân thiện, dễ sử dụng trên mọi thiết bị.',
                      'Nội dung được cập nhật thường xuyên, chính xác.',
                      'Hỗ trợ học tập cá nhân hóa với trợ lý AI.'
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-700">
                        <div className="w-6 h-6 bg-bio-green-100 text-bio-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                          <ChevronRight size={14} />
                        </div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-12 bg-white border-t border-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="flex items-center justify-center gap-2 mb-6">
                <Leaf className="text-bio-green-600" size={24} />
                <span className="text-xl font-serif font-bold text-bio-green-800">BioLearn VN</span>
              </div>
              <p className="text-slate-500 text-sm">
                © 2026 BioLearn VN - Nền tảng học tập Sinh học trực tuyến. <br/>
                Thiết kế cho chương trình Kết nối tri thức với cuộc sống.
              </p>
            </div>
          </footer>
        </main>
      ) : (
        <main className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside 
          className={`fixed inset-y-0 left-0 z-30 w-72 bg-white border-r border-slate-200 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="h-full flex flex-col p-6">
            <div className="flex items-center justify-between mb-8 md:hidden">
              <span className="font-serif font-bold text-xl">Danh mục</span>
              <button onClick={() => setIsSidebarOpen(false)}><X size={20} /></button>
            </div>

            <div className="space-y-6 overflow-y-auto">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                  <BookOpen size={14} />
                  Chương trình học
                </h3>
                <div className="space-y-1">
                    {BIOLOGY_DATA[selectedGrade]?.topics?.map((topic) => (
                    <button
                      key={topic.id}
                      onClick={() => setSelectedTopic(topic)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all flex items-center justify-between group ${
                        selectedTopic?.id === topic.id
                          ? 'bg-bio-green-50 text-bio-green-700 font-medium border border-bio-green-100'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="line-clamp-1">{topic.title}</span>
                      <ChevronRight size={14} className={`transition-transform ${selectedTopic?.id === topic.id ? 'translate-x-0' : '-translate-x-1 opacity-0 group-hover:opacity-100'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100">
                <div className="bg-gradient-to-br from-bio-green-600 to-bio-green-800 rounded-2xl p-5 text-white shadow-xl shadow-bio-green-600/20">
                  <GraduationCap className="mb-3 opacity-80" size={24} />
                  <h4 className="font-serif font-bold text-lg mb-1">Học tập hiệu quả</h4>
                  <p className="text-xs text-bio-green-50 leading-relaxed opacity-90">
                    Sử dụng sơ đồ tư duy và ôn tập thường xuyên để ghi nhớ kiến thức lâu hơn.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <section className="flex-1 overflow-y-auto p-6 md:p-12">
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              {selectedTopic ? (
                <motion.div
                  key={selectedTopic.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-bio-green-100 text-bio-green-700 text-xs font-bold rounded-full uppercase tracking-wider">
                      Lớp {selectedGrade}
                    </span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full" />
                    <span className="text-slate-500 text-sm">Chủ đề học tập</span>
                  </div>

                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 leading-tight">
                    {selectedTopic.title}
                  </h2>

                  {/* Tabs for Content Sections */}
                  <div className="flex items-center gap-4 mb-8 border-b border-slate-200 overflow-x-auto pb-px">
                    {['Nội dung', 'Trọng tâm', 'Sơ đồ', 'Luyện tập'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 text-sm font-medium transition-all relative whitespace-nowrap ${
                          activeTab === tab 
                            ? 'text-bio-green-700' 
                            : 'text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        {tab}
                        {activeTab === tab && (
                          <motion.div 
                            layoutId="activeTab"
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-bio-green-600"
                          />
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="prose prose-slate max-w-none">
                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 leading-relaxed text-slate-700">
                      <AnimatePresence mode="wait">
                        {activeTab === 'Nội dung' && (
                          <motion.div
                            key="content"
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                          >
                            <p className="text-xl text-slate-600 font-serif italic mb-8 border-l-4 border-bio-green-600 pl-6 py-2">
                              {selectedTopic.description}
                            </p>
                            <div className="whitespace-pre-wrap text-slate-700 space-y-4">
                              {selectedTopic.content.split('\n\n').map((paragraph, pIdx) => (
                                <p key={pIdx}>{paragraph}</p>
                              ))}
                            </div>
                            
                            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                                  <Microscope size={18} className="text-bio-green-600" />
                                  Thực hành
                                </h4>
                                <p className="text-sm text-slate-600">Quan sát mẫu vật dưới kính hiển vi để hiểu rõ hơn về cấu trúc.</p>
                              </div>
                              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                                  <Dna size={18} className="text-bio-green-600" />
                                  Ghi chú
                                </h4>
                                <p className="text-sm text-slate-600">Tập trung vào các từ khóa quan trọng và mối liên hệ giữa các quá trình.</p>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {activeTab === 'Trọng tâm' && (
                          <motion.div
                            key="keypoints"
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                          >
                            <h3 className="text-xl font-bold text-slate-900 mb-6">Kiến thức trọng tâm</h3>
                            <ul className="space-y-4">
                              {selectedTopic.keyPoints.map((point, idx) => (
                                <li key={idx} className="flex items-start gap-3 p-4 bg-bio-green-50 rounded-2xl border border-bio-green-100">
                                  <div className="w-6 h-6 bg-bio-green-600 text-white rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">
                                    {idx + 1}
                                  </div>
                                  <span className="text-slate-700">{point}</span>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}

                        {activeTab === 'Sơ đồ' && (
                          <motion.div
                            key="mindmap"
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            className="relative flex flex-col items-center py-12 px-4 rounded-[3rem] bg-gradient-to-b from-bio-green-50/50 to-white overflow-x-auto min-h-[600px]"
                          >
                            {/* Decorative background elements */}
                            <div className="absolute top-10 left-10 w-64 h-64 bg-bio-green-100/30 rounded-full blur-3xl -z-10 animate-blob" />
                            <div className="absolute bottom-10 right-10 w-64 h-64 bg-yellow-100/30 rounded-full blur-3xl -z-10 animate-blob animation-delay-2000" />
                            
                            <div className="text-center mb-16">
                              <span className="inline-block px-4 py-1 bg-bio-green-600 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full mb-4 shadow-lg shadow-bio-green-600/20">
                                Visual Learning
                              </span>
                              <h3 className="text-3xl font-serif font-black text-slate-900 flex items-center justify-center gap-3">
                                <Network size={28} className="text-bio-green-600" />
                                Infographic kiến thức
                              </h3>
                              <p className="text-slate-500 text-sm mt-2 max-w-md mx-auto">
                                Sơ đồ thông minh giúp bạn hệ thống hóa toàn bộ kiến thức của bài học một cách trực quan nhất.
                              </p>
                            </div>

                            <div className="min-w-max p-10 bg-white/40 backdrop-blur-sm rounded-[2.5rem] border border-white/50 shadow-inner">
                              <MindMapItem node={selectedTopic.mindMap} />
                            </div>

                            <div className="mt-16 flex items-center gap-8 px-8 py-4 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-100 shadow-sm text-xs font-medium text-slate-500">
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full border-2 border-bio-green-600" /> Chủ đề chính
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-bio-green-600" /> Nội dung quan trọng
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full border border-slate-200" /> Chi tiết bổ sung
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {activeTab === 'Luyện tập' && (
                          <motion.div
                            key="quizzes"
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                            className="space-y-12 pb-20"
                          >
                            <div className="flex justify-between items-center bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-slate-100 mb-8 sticky top-0 z-10">
                              <h3 className="text-lg font-bold text-slate-900 hidden sm:block">Ôn luyện kiến thức</h3>
                              <div className="flex gap-2 w-full sm:w-auto">
                                <button
                                  onClick={() => handleShuffleOptions(selectedTopic.id)}
                                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-all text-sm font-bold active:scale-95"
                                >
                                  <Network size={16} /> Trộn đáp án
                                </button>
                                <button
                                  onClick={() => {
                                    setSelectedAnswers({});
                                    setQuizSubmitted({});
                                    setShuffledQuizzes(null);
                                  }}
                                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 rounded-xl hover:bg-slate-200 transition-all text-sm font-bold active:scale-95"
                                >
                                  Làm lại
                                </button>
                                <button
                                  onClick={() => handleQuizSubmit('all')}
                                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2 bg-bio-green-600 text-white rounded-xl hover:bg-bio-green-700 transition-all text-sm font-bold shadow-lg shadow-bio-green-600/20 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                                  disabled={quizSubmitted['all']}
                                >
                                  Nộp bài
                                </button>
                              </div>
                            </div>

                            {/* Multiple Choice Section */}
                            <section>
                              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <div className="w-2 h-8 bg-bio-green-600 rounded-full" />
                                I. Trắc nghiệm nhiều lựa chọn
                              </h3>
                              <div className="space-y-8">
                                {(shuffledQuizzes?.multipleChoice || selectedTopic.quizzes.multipleChoice).map((q, idx) => {
                                  const isSubmitted = quizSubmitted['all'];
                                  const selectedIdx = selectedAnswers[`mc-${idx}`];
                                  const correctIdx = q.newCorrectIndex ?? q.correctAnswer;
                                  const options = q.shuffledOptions ?? q.options;

                                  return (
                                    <div key={idx} className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                      <div className="flex justify-between items-start mb-4">
                                        <p className="font-medium text-slate-800">
                                          <span className="text-bio-green-600 font-bold mr-1">Câu {idx + 1}:</span> {q.question}
                                        </p>
                                        {q.level && (
                                          <span className="text-[10px] px-2 py-0.5 bg-slate-200 text-slate-600 rounded-full font-bold uppercase shrink-0 ml-4">
                                            {q.level}
                                          </span>
                                        )}
                                      </div>
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {options.map((opt: string, optIdx: number) => {
                                          let buttonClass = "text-left p-4 rounded-xl border-2 transition-all text-sm ";
                                          if (isSubmitted) {
                                            if (optIdx === correctIdx) buttonClass += "bg-bio-green-100 border-bio-green-500 text-bio-green-800 font-bold";
                                            else if (optIdx === selectedIdx) buttonClass += "bg-red-100 border-red-500 text-red-800";
                                            else buttonClass += "bg-white border-slate-100 opacity-60";
                                          } else {
                                            buttonClass += selectedIdx === optIdx 
                                              ? "bg-white border-bio-green-600 text-bio-green-700 font-bold shadow-md ring-2 ring-bio-green-600/20" 
                                              : "bg-white border-slate-200 hover:border-bio-green-400 hover:bg-bio-green-50/50 text-slate-600";
                                          }

                                          return (
                                            <button
                                              key={optIdx}
                                              disabled={isSubmitted}
                                              onClick={() => setSelectedAnswers(prev => ({ ...prev, [`mc-${idx}`]: optIdx }))}
                                              className={buttonClass}
                                            >
                                              <span className="font-bold mr-2 uppercase">{String.fromCharCode(65 + optIdx)}.</span>
                                              {opt}
                                            </button>
                                          );
                                        })}
                                      </div>
                                      {isSubmitted && selectedIdx !== undefined && (
                                        <div className={`mt-4 p-3 rounded-xl text-sm font-medium ${selectedIdx === correctIdx ? 'bg-bio-green-100 text-bio-green-800' : 'bg-red-100 text-red-800'}`}>
                                          {selectedIdx === correctIdx ? 'Chính xác! 🎉' : `Chưa đúng. Đáp án đúng là ${String.fromCharCode(65 + correctIdx)}. 💡`}
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </section>

                            {/* True/False Section */}
                            <section>
                              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <div className="w-2 h-8 bg-bio-green-600 rounded-full" />
                                II. Trắc nghiệm Đúng/Sai
                              </h3>
                              <div className="space-y-4">
                                {selectedTopic.quizzes.trueFalse.map((q, idx) => {
                                  const isSubmitted = quizSubmitted['all'];
                                  const selectedVal = selectedAnswers[`tf-${idx}`];
                                  const isCorrect = q.correctAnswer;

                                  return (
                                    <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100 gap-4">
                                      <p className="font-medium text-slate-800">
                                        <span className="text-bio-green-600 font-bold mr-1">Câu {idx + 1}:</span> {q.question}
                                      </p>
                                      <div className="flex gap-2 shrink-0">
                                        {[true, false].map((val) => {
                                          let btnClass = "px-6 py-2 rounded-xl border-2 font-bold transition-all ";
                                          if (isSubmitted) {
                                            if (val === isCorrect) btnClass += "bg-bio-green-500 border-bio-green-600 text-white";
                                            else if (val === selectedVal) btnClass += "bg-red-500 border-red-600 text-white";
                                            else btnClass += "bg-white border-slate-200 opacity-40 text-slate-300";
                                          } else {
                                            btnClass += selectedVal === val
                                              ? (val ? "bg-bio-green-600 border-bio-green-700 text-white ring-4 ring-bio-green-100" : "bg-red-600 border-red-700 text-white ring-4 ring-red-100")
                                              : "bg-white border-slate-200 hover:border-slate-300 text-slate-600";
                                          }

                                          return (
                                            <button
                                              key={val ? 'T' : 'F'}
                                              disabled={isSubmitted}
                                              onClick={() => setSelectedAnswers(prev => ({ ...prev, [`tf-${idx}`]: val }))}
                                              className={btnClass}
                                            >
                                              {val ? 'Đúng' : 'Sai'}
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </section>

                            {/* Short Answer Section */}
                            <section>
                              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <div className="w-2 h-8 bg-bio-green-600 rounded-full" />
                                III. Câu hỏi trả lời ngắn
                              </h3>
                              <div className="space-y-6">
                                {selectedTopic.quizzes.shortAnswer.map((q, idx) => (
                                  <div key={idx} className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                    <p className="font-medium text-slate-800 mb-4">Câu {idx + 1}: {q.question}</p>
                                    <div className="flex flex-col gap-3">
                                      <input 
                                        type="text" 
                                        placeholder="Nhập câu trả lời của bạn..."
                                        className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-bio-green-500 bg-white"
                                      />
                                      <details className="group">
                                        <summary className="text-sm font-bold text-bio-green-600 cursor-pointer hover:underline list-none flex items-center gap-2">
                                          <ChevronRight size={16} className="group-open:rotate-90 transition-transform" />
                                          Xem đáp án
                                        </summary>
                                        <div className="mt-3 p-4 bg-bio-green-50 rounded-xl border border-bio-green-100 text-sm text-bio-green-800 font-medium">
                                          Đáp án: {q.correctAnswer}
                                        </div>
                                      </details>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </section>

                            {/* Essay Section */}
                            <section>
                              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <div className="w-2 h-8 bg-bio-green-600 rounded-full" />
                                IV. Câu hỏi tự luận
                              </h3>
                              <div className="space-y-6">
                                {selectedTopic.quizzes.essay.map((q, idx) => (
                                  <div key={idx} className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                    <p className="font-medium text-slate-800 mb-4">Câu {idx + 1}: {q.question}</p>
                                    <div className="flex flex-col gap-3">
                                      <textarea 
                                        rows={3}
                                        placeholder="Trình bày câu trả lời của bạn..."
                                        className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-bio-green-500 bg-white resize-none"
                                      />
                                      <details className="group">
                                        <summary className="text-sm font-bold text-bio-green-600 cursor-pointer hover:underline list-none flex items-center gap-2">
                                          <ChevronRight size={16} className="group-open:rotate-90 transition-transform" />
                                          Gợi ý trả lời
                                        </summary>
                                        <div className="mt-3 p-4 bg-bio-green-50 rounded-xl border border-bio-green-100 text-sm text-slate-700 whitespace-pre-wrap">
                                          {q.suggestedAnswer}
                                        </div>
                                      </details>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </section>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-6">
                    <Search size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Chọn một chủ đề</h3>
                  <p className="text-slate-500">Hãy chọn một bài học từ danh sách bên trái để bắt đầu.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>
      )}

      {/* AI Assistant Modal */}
      <AnimatePresence>
        {isAiOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAiOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-x-4 bottom-4 md:inset-auto md:right-8 md:bottom-8 md:w-[450px] bg-white rounded-3xl shadow-2xl z-50 overflow-hidden flex flex-col max-h-[80vh]"
            >
              <div className="p-6 bg-bio-green-700 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold">Trợ lý Sinh học AI</h3>
                    <p className="text-xs text-bio-green-100 opacity-80">Hỏi bất cứ điều gì về Sinh học</p>
                  </div>
                </div>
                <button onClick={() => setIsAiOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 min-h-[300px]">
                {aiResponse ? (
                  <div className="bg-slate-50 rounded-2xl p-4 text-sm text-slate-700 leading-relaxed border border-slate-100">
                    <div className="font-bold text-bio-green-700 mb-2">Phản hồi:</div>
                    <div className="whitespace-pre-wrap">{aiResponse}</div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center opacity-50 py-10">
                    <MessageSquare size={40} className="mb-4 text-slate-300" />
                    <p className="text-sm">Tôi có thể giúp bạn giải đáp các thắc mắc về bài học, bài tập hoặc các hiện tượng sinh học.</p>
                  </div>
                )}
                {isAiLoading && (
                  <div className="flex items-center gap-2 text-bio-green-600 text-sm font-medium animate-pulse">
                    <div className="w-2 h-2 bg-current rounded-full" />
                    <div className="w-2 h-2 bg-current rounded-full" />
                    <div className="w-2 h-2 bg-current rounded-full" />
                    <span>Đang suy nghĩ...</span>
                  </div>
                )}
              </div>

              <form onSubmit={handleAskAi} className="p-4 border-t border-slate-100 bg-slate-50">
                <div className="relative">
                  <input
                    type="text"
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    placeholder="Ví dụ: Cấu trúc của DNA là gì?"
                    className="w-full pl-4 pr-12 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-bio-green-600 focus:border-transparent transition-all shadow-sm"
                  />
                  <button
                    type="submit"
                    disabled={isAiLoading || !aiQuery.trim()}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-bio-green-700 text-white rounded-xl hover:bg-bio-green-800 disabled:opacity-50 transition-all"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Menu Toggle */}
      <button 
        onClick={() => setIsSidebarOpen(true)}
        className="fixed bottom-8 left-8 p-4 bg-white shadow-xl rounded-full text-slate-900 md:hidden z-20 border border-slate-100"
      >
        <Menu size={24} />
      </button>
    </div>
  );
}
