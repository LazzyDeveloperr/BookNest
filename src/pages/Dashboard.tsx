import { readingProgress, genresData, weeklyReadingTime } from "@/data/mock";
import { useAppContext } from "@/context/AppContext";
import { Card, CardPadding } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Flame, FileText, ChevronRight } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, Tooltip, PieChart, Pie, Cell } from "recharts";
import { Link } from "react-router-dom";

function CircularProgress({ percentage, label }: { percentage: number, label?: string }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center w-24 h-24">
      <svg className="w-full h-full transform -rotate-90">
        <circle cx="48" cy="48" r={radius} stroke="currentColor" strokeWidth="8" fill="transparent" className="text-nest-surface" />
        <circle
          cx="48" cy="48" r={radius} stroke="currentColor" strokeWidth="8" fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="text-nest-sage"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-serif font-bold text-nest-text">{percentage}%</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user, books, activity } = useAppContext();
  const currentlyReading = books.find(b => b.status === "Reading");
  const wantToRead = books.filter(b => b.status === "Want to Read").slice(0, 3);

  const readBooks = books.filter(b => b.status === "Read").length;
  const computedProgress = {
    ...readingProgress,
    read: readBooks,
    goal: user.readingGoal || readingProgress.goal,
    totalGoal: user.readingGoal || readingProgress.totalGoal
  };

  return (
    <div className="space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-serif font-medium text-nest-text">Good morning, {user.name}! ☀️</h1>
        <p className="text-nest-text-light mt-1">What's your next adventure?</p>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardPadding className="flex items-center gap-6">
            <CircularProgress percentage={Math.round((computedProgress.read / computedProgress.goal) * 100)} />
            <div>
              <p className="text-sm font-medium text-nest-text-light mb-1">Reading Progress</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-serif font-semibold">{computedProgress.read} of {computedProgress.goal}</span>
              </div>
              <p className="text-xs text-nest-text-light">books this year</p>
            </div>
          </CardPadding>
        </Card>

        <Card>
          <CardPadding className="flex flex-col justify-center h-full">
            <p className="text-sm font-medium text-nest-text-light mb-1">Reading Goal</p>
            <div className="flex items-end justify-between">
               <div>
                  <span className="text-3xl font-serif font-semibold">{computedProgress.goal}</span>
                  <span className="text-sm text-nest-text-light ml-2">books</span>
                  <p className="text-xs text-nest-text-light mt-1">of {computedProgress.totalGoal} books</p>
               </div>
               {/* Decorative little illustration or bars could go here. Let's use simple div bars for now */}
               <div className="flex items-end gap-1 h-12">
                  <div className="w-3 bg-nest-sage rounded-t-sm h-full" />
                  <div className="w-3 bg-nest-terracotta rounded-t-sm h-3/4" />
                  <div className="w-3 bg-nest-sand rounded-t-sm h-1/2" />
               </div>
            </div>
          </CardPadding>
        </Card>

        <Card>
          <CardPadding className="flex flex-col justify-center h-full relative">
            <p className="text-sm font-medium text-nest-text-light mb-1">Current Streak</p>
            <div>
              <span className="text-3xl font-serif font-semibold">{computedProgress.streak}</span>
              <span className="text-sm text-nest-text-light ml-2">days</span>
            </div>
            <p className="text-xs text-nest-text-light mt-1">Keep it going! 🔥</p>
            
            <div className="absolute right-6 bottom-6 opacity-20">
              <Flame className="w-12 h-12 text-nest-terracotta" />
            </div>
          </CardPadding>
        </Card>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-serif font-semibold">Currently Reading</h2>
          </div>
          
          <Card>
            <CardPadding className="flex gap-6">
              {currentlyReading && (
                <>
                  <img src={currentlyReading.cover} alt={currentlyReading.title} className="w-24 h-36 object-cover rounded-lg shadow-sm" />
                  <div className="flex-1 flex flex-col justify-center py-2">
                    <h3 className="text-xl font-serif font-medium">{currentlyReading.title}</h3>
                    <p className="text-sm text-nest-text-light">{currentlyReading.author}</p>
                    
                    <div className="mt-6 flex items-center justify-between text-xs text-nest-text-light mb-2">
                       <span>Progress</span>
                       <span>{currentlyReading.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-nest-surface rounded-full overflow-hidden mb-6">
                      <div className="h-full bg-nest-sage rounded-full" style={{ width: `${currentlyReading.progress}%` }} />
                    </div>
                    
                    <div>
                      <Link to={`/books/${currentlyReading.id}`}>
                        <Button size="sm">Continue Reading</Button>
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </CardPadding>
          </Card>

          <div className="flex flex-col gap-8">
             <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-serif font-semibold">Want to Read</h2>
                  <button className="text-sm text-nest-text-light hover:text-nest-text">See all</button>
                </div>
                <div className="flex gap-4">
                  {wantToRead.map(book => (
                     <img key={book.id} src={book.cover} alt={book.title} className="w-20 h-28 object-cover rounded-md shadow-sm" />
                  ))}
                </div>
             </div>

             <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-serif font-semibold">Reading Time</h2>
                  <span className="text-sm text-nest-text-light">This week</span>
                </div>
                <Card className="h-[120px] bg-transparent border-none shadow-none">
                   <div className="flex items-end justify-between mb-2">
                      <span className="text-2xl font-serif">{computedProgress.timeThisWeek}</span>
                   </div>
                   <div className="h-[60px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                         <LineChart data={weeklyReadingTime}>
                            <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            <Line type="monotone" dataKey="time" stroke="#A7C4A0" strokeWidth={3} dot={{ r: 4, fill: '#A7C4A0' }} activeDot={{ r: 6 }} />
                         </LineChart>
                      </ResponsiveContainer>
                   </div>
                   <div className="flex justify-between mt-2 text-xs text-nest-text-light px-2">
                      {weeklyReadingTime.map((d, index) => <span key={index}>{d.name}</span>)}
                   </div>
                </Card>
             </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <Card>
            <CardPadding>
              <h2 className="text-lg font-serif font-semibold mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {activity.map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-nest-surface flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4 text-nest-text-light" />
                    </div>
                    <div>
                      <p className="text-sm text-nest-text">{item.text}</p>
                      <p className="text-xs text-nest-text-light">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardPadding>
          </Card>

          <Card>
            <CardPadding>
              <h2 className="text-lg font-serif font-semibold mb-4">Genres</h2>
              <div className="h-48 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={genresData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {genresData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
                 {genresData.map((genre) => (
                    <div key={genre.name} className="flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full" style={{ backgroundColor: genre.color }} />
                       <span className="flex-1 text-nest-text-light">{genre.name}</span>
                       <span className="font-medium text-nest-text">{genre.value}%</span>
                    </div>
                 ))}
              </div>
            </CardPadding>
          </Card>
        </div>

      </div>
    </div>
  );
}
