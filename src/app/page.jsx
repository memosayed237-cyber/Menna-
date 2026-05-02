export default function HomePage() {
  const lessons = [
    { id: 1, title: "الدرس الأول: تعريف البرنامج وأهميته", path: "/Lessons/Lesson1" },
    { id: 2, title: "الدرس الثاني: واجهة البرنامج والقوائم", path: "/Lessons/Lesson2" },
    { id: 3, title: "الدرس الثالث: إنشاء وحفظ المستندات", path: "/Lessons/Lesson3" },
    { id: 4, title: "الدرس الرابع: تنسيق النصوص والفقرات", path: "/Lessons/Lesson4" },
    { id: 5, title: "الدرس الخامس: إدراج الجداول والصور", path: "/Lessons/Lesson5" },
    { id: 6, title: "الدرس السادس: إعدادات الصفحة والطباعة", path: "/Lessons/Lesson6" },
    { id: 7, title: "الدرس السابع: مراجعة وتدقيق المستندات", path: "/Lessons/Lesson7" },
  ];

  return (
    <div className="max-w-5xl mx-auto text-center py-12 px-4">
      <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-8 md:p-12 rounded-[2.5rem] shadow-2xl">
        <h1 className="text-5xl font-black mb-4 text-white">برنامج Microsoft Word</h1>
        <p className="text-xl text-blue-100/70 mb-10">الدورة التعليمية الشاملة لطلاب تكنولوجيا التعليم</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-right" dir="rtl">
          {lessons.map((lesson) => (
            <a key={lesson.id} href={lesson.path} className="group p-5 bg-white/5 border border-white/10 rounded-2xl hover:bg-blue-600/20 transition-all">
              <div className="flex items-center justify-between">
                <span className="text-white font-bold group-hover:text-blue-200">{lesson.title}</span>
                <span className="text-blue-400">←</span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-white/10">
          <a href="/exam" className="inline-block px-12 py-4 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-500 transition-all shadow-lg">
            انتقل إلى الاختبار النهائي
          </a>
        </div>
      </div>
    </div>
  );
}