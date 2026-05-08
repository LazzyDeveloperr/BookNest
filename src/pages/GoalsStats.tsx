import { Card, CardPadding } from "@/components/ui/Card";
import { genresData } from "@/data/mock";
import { useAppContext } from "@/context/AppContext";
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, Tooltip, XAxis } from "recharts";

const monthsData = [
  { name: 'Jan', books: 2 }, { name: 'Feb', books: 3 }, { name: 'Mar', books: 5 }, { name: 'Apr', books: 8 },
  { name: 'May', books: 12 }, { name: 'Jun', books: 15 }, { name: 'Jul', books: 18 }, { name: 'Aug', books: 20 }, { name: 'Dec', books: 24 }
];

const readingTimeMonths = [
  { name: 'W1', time: 10 }, { name: 'W2', time: 14 }, { name: 'W3', time: 12 }, { name: 'W4', time: 18 }
];

export default function GoalsStats() {
  const { user, books } = useAppContext();
  const readBooks = books.filter(b => b.status === "Read").length;
  const goal = user.readingGoal || 50;
  const progressPercent = Math.min(Math.round((readBooks / goal) * 100), 100);

  return (
    <div className="space-y-8 pb-12 w-full max-w-5xl">
      <div>
        <h1 className="text-3xl font-serif font-medium text-nest-text mb-1">Goals & Stats</h1>
        <p className="text-nest-text-light">Track your reading goals and view insights.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
        <Card>
          <CardPadding>
            <div className="space-y-6">
               <h2 className="text-sm font-medium text-nest-text-light">Yearly Goal</h2>
               
               <div className="flex items-end justify-between">
                  <div>
                     <span className="text-3xl font-serif font-semibold">{readBooks}</span>
                     <span className="text-nest-text-light ml-2">of {goal} books</span>
                  </div>
                  <span className="text-sm font-medium">{progressPercent}%</span>
               </div>
               
               <div className="w-full h-2 bg-nest-surface rounded-full overflow-hidden">
                  <div className="h-full bg-nest-sage rounded-full" style={{ width: `${progressPercent}%` }} />
               </div>
               
               <div className="flex items-center gap-2 text-sm text-nest-text-light pt-2">
                  <span>{progressPercent >= 100 ? "Goal reached! 🎉" : "You're on track! 🎉"}</span>
               </div>
            </div>
          </CardPadding>
        </Card>

        <Card>
          <CardPadding className="h-full flex flex-col">
            <div className="flex justify-between items-start mb-4">
               <div>
                  <h2 className="text-sm font-medium text-nest-text-light mb-1">Reading Time</h2>
                  <span className="text-2xl font-serif font-semibold">18h 45m</span>
                  <p className="text-xs text-nest-text-light">This month</p>
               </div>
            </div>
            
            <div className="flex-1 min-h-[100px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={readingTimeMonths} barSize={20}>
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#7A7A7A' }} />
                    <Bar dataKey="time" fill="#A7C4A0" radius={[4, 4, 0, 0]} />
                 </BarChart>
               </ResponsiveContainer>
            </div>
          </CardPadding>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
         <Card>
            <CardPadding className="h-full flex flex-col">
               <h2 className="text-sm font-medium text-nest-text-light mb-6">Books Read This Year</h2>
               <span className="text-3xl font-serif font-semibold mb-2">{readBooks}</span>
               <div className="flex-1 min-h-[150px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthsData}>
                       <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                       <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#7A7A7A' }} />
                       <Line type="monotone" dataKey="books" stroke="#6CBF6B" strokeWidth={3} dot={{ r: 3, fill: '#6CBF6B' }} />
                    </LineChart>
                  </ResponsiveContainer>
               </div>
            </CardPadding>
         </Card>

         <Card>
            <CardPadding className="h-full">
               <h2 className="text-sm font-medium text-nest-text-light mb-6">Top Genres</h2>
               <div className="flex flex-col sm:flex-row items-center gap-8 h-full">
                  <div className="w-40 h-40 shrink-0">
                     <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                           <Pie
                              data={genresData}
                              cx="50%"
                              cy="50%"
                              innerRadius={55}
                              outerRadius={75}
                              paddingAngle={2}
                              dataKey="value"
                           >
                           {genresData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                           ))}
                           </Pie>
                        </PieChart>
                     </ResponsiveContainer>
                  </div>
                  
                  <div className="flex flex-col gap-3 flex-1 w-full text-sm">
                     {genresData.map((genre) => (
                        <div key={genre.name} className="flex flex-col gap-1 w-full">
                           <div className="flex items-center justify-between">
                              <span className="text-nest-text-light">{genre.name}</span>
                              <span className="font-medium text-nest-text">{genre.value}%</span>
                           </div>
                           <div className="w-full h-1 bg-nest-surface rounded-full overflow-hidden">
                              <div className="h-full rounded-full" style={{ width: `${genre.value}%`, backgroundColor: genre.color }} />
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </CardPadding>
         </Card>
      </div>

    </div>
  );
}
