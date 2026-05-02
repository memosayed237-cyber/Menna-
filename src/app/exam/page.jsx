export default function ExamPage() {
  return (
    <div className="max-w-3xl mx-auto text-center py-20 px-4">
      <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-12 rounded-[2.5rem] shadow-2xl">
        <h2 className="text-4xl font-black mb-6 text-white uppercase">الاختبار النهائي</h2>
        <div className="h-1 w-20 bg-blue-500 mx-auto mb-8"></div>
        <p className="text-xl text-blue-100/80 mb-12 leading-relaxed">
          هذا الاختبار مصمم لقياس مدى استيعابك للمهارات التي تعلمتها في الدروس السبعة السابقة.
        </p>
        <button className="w-full md:w-auto px-16 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-black rounded-2xl hover:scale-105 transition-all shadow-xl shadow-blue-900/20">
          ابدأ الإجابة الآن
        </button>
      </div>
    </div>
  );
}