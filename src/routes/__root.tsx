import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';
import { useAuthStore } from '../store/authStore';
import type { Session } from '@supabase/supabase-js';

// Define the type-safe context that App.tsx passes into the router loop
interface MyRouterContext {
  auth: {
    session: Session | null;
  };
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: RootComponent,
});

function RootComponent() {
  // Enforcing ZUSTAND LAW: Strict, granular selectors for network state management
  const isOnline = useAuthStore((s) => s.isOnline);
  const syncState = useAuthStore((s) => s.syncState);

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0B0E] text-slate-100">
      {/* Offline-First Status Indicator Bar */}
      {!isOnline && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-amber-600 px-4 py-1.5 text-center text-xs font-semibold tracking-wider text-black shadow-md flex items-center justify-center gap-2">
          <span>⚠️ WORKING OFFLINE — Records are saving safely to local Toughpad storage</span>
          {syncState === 'PAUSED' && (
            <span className="bg-black/20 px-1.5 py-0.5 rounded text-[10px]">Sync Paused</span>
          )}
        </div>
      )}

      {/* Main Application Router Layout viewport */}
      <main className={`flex-1 flex flex-col ${!isOnline ? 'pt-7' : ''} transition-all duration-200`}>
        <Outlet />
      </main>
    </div>
  );
}