import { Button } from "@/components/ui/Button";
import { useAppContext } from "@/context/AppContext";

function Toggle({ checked }: { checked: boolean }) {
  return (
    <div className={`w-10 h-6 rounded-full flex items-center p-1 transition-colors ${checked ? 'bg-nest-sage' : 'bg-nest-surface'}`}>
      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${checked ? 'translate-x-4' : 'translate-x-0'}`} />
    </div>
  );
}

export default function Settings() {
  const { user } = useAppContext();

  return (
    <div className="space-y-10 pb-12 w-full max-w-2xl">
      <div>
        <h1 className="text-3xl font-serif font-medium text-nest-text mb-1">Settings</h1>
        <p className="text-nest-text-light">Manage your account and preferences.</p>
      </div>

      {/* Profile Section */}
      <section className="space-y-4">
         <h2 className="text-sm font-semibold text-nest-text-light uppercase tracking-wider border-b border-nest-surface pb-2">Profile</h2>
         <div className="flex items-center justify-between py-2">
            <div className="flex items-center gap-4">
               <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full bg-nest-surface object-cover" />
               <div>
                  <p className="font-medium text-nest-text">{user.fullName}</p>
                  <p className="text-sm text-nest-text-light">{user.email}</p>
               </div>
            </div>
            <Button variant="secondary" size="sm">Edit Profile</Button>
         </div>
      </section>

      {/* Preferences Section */}
      <section className="space-y-4">
         <h2 className="text-sm font-semibold text-nest-text-light uppercase tracking-wider border-b border-nest-surface pb-2">Preferences</h2>
         
         <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
               <p className="text-sm font-medium">Daily Reading Reminder</p>
               <Toggle checked={true} />
            </div>
            <div className="flex items-center justify-between">
               <p className="text-sm font-medium text-nest-text-light">Reminder Time</p>
               <select className="bg-transparent text-sm border border-nest-surface rounded-lg px-3 py-1.5 focus:outline-none focus:border-nest-sage">
                  <option>08:00 PM</option>
                  <option>09:00 PM</option>
               </select>
            </div>
            <div className="flex items-center justify-between">
               <p className="text-sm font-medium">Dark Mode</p>
               <Toggle checked={false} />
            </div>
         </div>
      </section>

      {/* Account Section */}
      <section className="space-y-4">
         <h2 className="text-sm font-semibold text-nest-text-light uppercase tracking-wider border-b border-nest-surface pb-2">Account</h2>
         
         <div className="space-y-1 pt-2">
            <button className="w-full text-left flex items-center justify-between py-3 text-sm font-medium hover:bg-nest-surface/50 rounded-lg px-2 -mx-2 transition-colors">
               Change Password
            </button>
            <button className="w-full text-left flex items-center justify-between py-3 text-sm font-medium hover:bg-nest-surface/50 rounded-lg px-2 -mx-2 transition-colors">
               Export Data
            </button>
            <button className="w-full text-left flex items-center justify-between py-3 text-sm font-medium text-nest-terracotta hover:bg-red-50 rounded-lg px-2 -mx-2 transition-colors">
               Delete Account
            </button>
         </div>
      </section>

    </div>
  );
}
