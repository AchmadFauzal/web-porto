const achievements = [
  "1st Place, National SKKSI Tourism Promotion Video Competition (2021)",
  "1st Runner-Up, National SaKKSI Tourism Promotion Video Competition (2021)",
  "1st Place, Scientific Writing Competition, HIMABK, PGRI University Kediri (2025)",
  "Gold Medal, Business Plan (Technology Category), Cipta Nusantara Fest, University of Riau (2025)",
  "Favorite Winner, Videography Competition, CSSMora UIN Sunan Kalijaga (2025)",
  "The 7 Habits of Highly Effective College Student (2023)",
  "Automation Explorer v2023.10, UiPath (2025)",
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Achievements & <span className="text-blue-400">Certificates</span>
          </h2>

          <p className="text-gray-400 mt-4">
            Recognition I have earned through academic, creative, and professional activities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((item) => (
            <div key={item} className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
              <p className="text-gray-200 leading-7">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}