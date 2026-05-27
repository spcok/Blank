import { RouterProvider, createRouter } from '@tanstack/react-router';
import { useAuthStore } from './store/authStore';

// Dynamic compiled file that TanStack Router creates automatically
import { routeTree } from './routeTree.gen'; 

const router = createRouter({
  routeTree,
  context: {
    auth: { session: null } // Base type layout fallback
  }
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  // Enforcing ZUSTAND LAW: Strict component selectors tracking the session state
  const session = useAuthStore((s) => s.session);

  return (
    <RouterProvider 
      router={router} 
      context={{ auth: { session } }} 
    />
  );
}