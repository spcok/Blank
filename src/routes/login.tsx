import { createFileRoute, redirect, useRouter } from '@tanstack/react-router';
import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';
import { z } from 'zod';
import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../store/authStore';

export const Route = createFileRoute('/login')({
  beforeLoad: ({ context }) => {
    if (context.auth.session) {
      throw redirect({ to: '/' });
    }
  },
  component: LoginComponent,
});

const loginSchema = z.object({
  email: z.string().email('Valid email format required.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

function LoginComponent() {
  const router = useRouter();
  const [authError, setAuthError] = useState<string | null>(null);
  
  const isOnline = useAuthStore((s) => s.isOnline);

  const form = useForm({
    defaultValues: { email: '', password: '' },
    validatorAdapter: zodValidator(),
    validators: { onChange: loginSchema },
    onSubmit: async ({ value }) => {
      setAuthError(null);
      
      const { error } = await supabase.auth.signInWithPassword({
        email: value.email,
        password: value.password,
      });

      if (error) {
        setAuthError(error.message);
        return;
      }
      router.navigate({ to: '/' });
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0B0E] px-4">
      <div className="w-full max-w-md bg-[#0f1117] border border-slate-800 rounded-xl shadow-2xl p-8">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-white">KOA Hub V3</h1>
          <p className="text-sm text-slate-400 mt-2">Clinical Husbandry Auth Gateway</p>
        </div>

        {!isOnline && (
          <div className="mb-6 p-4 bg-amber-900/30 border border-amber-600/50 rounded text-amber-500 text-sm font-semibold text-center">
            Hardware is offline. You must connect to the local proxy to establish a session.
          </div>
        )}

        {authError && (
          <div className="mb-6 p-3 bg-red-900/30 border border-red-600/50 rounded text-red-400 text-sm text-center">
            {authError}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          className="space-y-5"
        >
          <form.Field
            name="email"
            children={(field) => (
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Staff Email</label>
                <input
                  type="email"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  disabled={!isOnline || form.state.isSubmitting}
                  className="w-full bg-[#0A0B0E] border border-slate-700 rounded p-2.5 text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition-colors disabled:opacity-50"
                />
                {field.state.meta.errors ? <p className="text-red-400 text-xs mt-1">{field.state.meta.errors.join(', ')}</p> : null}
              </div>
            )}
          />

          <form.Field
            name="password"
            children={(field) => (
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Password</label>
                <input
                  type="password"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  disabled={!isOnline || form.state.isSubmitting}
                  className="w-full bg-[#0A0B0E] border border-slate-700 rounded p-2.5 text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none transition-colors disabled:opacity-50"
                />
                {field.state.meta.errors ? <p className="text-red-400 text-xs mt-1">{field.state.meta.errors.join(', ')}</p> : null}
              </div>
            )}
          />

          <button
            type="submit"
            disabled={!isOnline || form.state.isSubmitting || !form.state.canSubmit}
            className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-2.5 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4"
          >
            {form.state.isSubmitting ? 'Authenticating...' : 'Secure Login'}
          </button>
        </form>
      </div>
    </div>
  );
}