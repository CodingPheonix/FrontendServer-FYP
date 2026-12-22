// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import Navbar from '../components/Navbar';
// import Footer from '../components/Footer';
// import { useAuth } from '../context/AuthContext';
// import { UserPlus, User, Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';

// export default function Signup() {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const { register } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError('');

//     setLoading(true);

//     try {
//       const result = await register(name, email, password);
//       if (result.success) {
//         navigate('/plantscan');
//       } else {
//         setError(result.error || 'Failed to create account.');
//       }
//     } catch (err: any) {
//       setError(err?.message || 'An unexpected error occurred.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#071c14] text-[#f4f1e8] flex flex-col justify-between selection:bg-[#42d369]/30">
//       <Navbar />

//       <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
//         <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#3cda78]/10 blur-[140px] rounded-full" />
//       </div>

//       <main className="relative z-10 flex-1 flex items-center justify-center px-4 pt-28 pb-16">
//         <div className="w-full max-w-md bg-white/[0.03] border border-white/10 backdrop-blur-2xl p-8 rounded-3xl shadow-2xl">
//           <div className="text-center mb-8">
//             <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#42d369]/20 text-[#42d369] mb-4">
//               <UserPlus className="w-6 h-6" />
//             </div>
//             <h1 className="text-2xl font-bold text-white">Create Account</h1>
//             <p className="text-sm text-[#a3b899] mt-1">Join PhytoScan to manage and track your plant health</p>
//           </div>

//           {error && (
//             <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-300 text-sm">
//               <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
//               <span>{error}</span>
//             </div>
//           )}

//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div>
//               <label className="block text-xs font-medium uppercase tracking-wider text-[#a3b899] mb-2">
//                 Full Name
//               </label>
//               <div className="relative">
//                 <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
//                 <input
//                   type="text"
//                   required
//                   value={name}
//                   onChange={(e) => setName(e.target.value)}
//                   placeholder="John Doe"
//                   className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:border-[#42d369] focus:ring-1 focus:ring-[#42d369] transition-all"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-xs font-medium uppercase tracking-wider text-[#a3b899] mb-2">
//                 Email Address
//               </label>
//               <div className="relative">
//                 <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
//                 <input
//                   type="email"
//                   required
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   placeholder="farmer@example.com"
//                   className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:border-[#42d369] focus:ring-1 focus:ring-[#42d369] transition-all"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-xs font-medium uppercase tracking-wider text-[#a3b899] mb-2">
//                 Password
//               </label>
//               <div className="relative">
//                 <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
//                 <input
//                   type="password"
//                   required
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   placeholder="••••••••"
//                   className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/30 focus:outline-none focus:border-[#42d369] focus:ring-1 focus:ring-[#42d369] transition-all"
//                 />
//               </div>
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full mt-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-[#42d369] to-[#28a745] hover:from-[#3ec261] hover:to-[#218838] text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[#42d369]/20 transition-all disabled:opacity-50 cursor-pointer"
//             >
//               {loading ? (
//                 <span>Creating account...</span>
//               ) : (
//                 <>
//                   <span>Sign Up</span>
//                   <ArrowRight className="w-4 h-4" />
//                 </>
//               )}
//             </button>
//           </form>

//           <div className="mt-8 pt-6 border-t border-white/10 text-center text-sm text-[#a3b899]">
//             Already have an account?{' '}
//             <Link to="/login" className="text-[#42d369] font-medium hover:underline">
//               Sign In
//             </Link>
//           </div>
//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// }





import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { AlertCircle } from 'lucide-react';

import LEAF_IMAGE from '../assets/monstera-leaf.png';
import BG_IMAGE from '../assets/monstera.png';

const underlineInput =
  'w-full bg-transparent border-0 border-b border-white/40 px-0 py-2.5 text-[13px] text-white ' +
  'placeholder-white/70 focus:outline-none focus:border-[#18c56b] transition-colors';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const { register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleGoogleSignUp = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      const result = await loginWithGoogle('/plantscan');
      if (!result.success) {
        setError(result.error || 'Failed to continue with Google.');
        setGoogleLoading(false);
      }
    } catch (err: any) {
      setError(err?.message || 'An unexpected error occurred.');
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    setLoading(true);

    try {
      const result = await register(name, email, password);
      if (result.success) {
        navigate('/plantscan');
      } else {
        setError(result.error || 'Failed to create account.');
      }
    } catch (err: any) {
      setError(err?.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
   <div className="relative min-h-[100dvh] md:h-[100dvh] md:overflow-hidden bg-[#071c14] text-[#f4f1e8] flex flex-col justify-between selection:bg-[#42d369]/30 font-['Outfit',sans-serif]">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&display=swap');`}</style>

      {/* Full-screen background image */}
      <div
        aria-hidden
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${BG_IMAGE})` }}
      />
      {/* Dark overlay for readability */}
      <div aria-hidden className="fixed inset-0 z-0 bg-black/40" />

      <Navbar />

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-8 pt-24 sm:pt-28 pb-6 sm:pb-8 mt-[-60px]">
        {/* Outer wrapper: NOT clipped, so the leaf can overflow the card */}
        <div className="relative w-full max-w-[920px]">
          {/* Card (clips rounded corners) */}
          <div className="relative overflow-hidden rounded-[22px] sm:rounded-[28px]">
            {/* Content */}
            <div className="relative flex flex-col md:flex-row md:min-h-[460px] p-3 sm:p-4 md:p-0 md:pt-[26px] md:pb-[26px] md:px-[10px]">
              {/* Left – welcome panel */}
              <section className="md:w-[46%] flex flex-col justify-center bg-black/35 backdrop-blur-md px-6 py-14 sm:px-10 sm:py-20 md:px-9 md:py-10 rounded-2xl md:rounded-none">
  <h1 className="text-[32px] sm:text-[38px] md:text-[34px] lg:text-[40px] leading-[1.1] font-bold text-white">
    Let’s Get Started
  </h1>
  <p className="mt-5 text-[13px] sm:text-sm leading-relaxed font-medium text-white/85 max-w-[330px]">
    Join Flora to manage and track your plant health. Create your account and start
    scanning your plants in minutes.
  </p>
</section>

              {/* Right – sign-up panel */}
              <section className="md:w-[54%] mt-3 md:mt-0 bg-black/70 backdrop-blur-xl rounded-2xl md:rounded-none px-6 py-8 sm:px-10 md:px-9 md:py-9">
                <h2 className="text-2xl sm:text-[29px] font-bold text-white mb-6 md:mb-5">Sign up</h2>

                {error && (
                  <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-300 text-sm">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="flex flex-col md:flex-row md:items-stretch gap-8 md:gap-0">
                  {/* Form */}
                  <div className="flex-1 min-w-0 md:pr-6">
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <label htmlFor="signup-name" className="sr-only">Full Name</label>
                        <input
                          id="signup-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className={underlineInput}
                        />
                      </div>

                      <div>
                        <label htmlFor="signup-email" className="sr-only">Email Address</label>
                        <input
                          id="signup-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Your Email"
                          className={underlineInput}
                        />
                      </div>

                      <div>
                        <label htmlFor="signup-password" className="sr-only">Password</label>
                        <input
                          id="signup-password"
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Create Password"
                          className={underlineInput}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading || googleLoading}
                        className="w-full mt-6 py-3 px-6 bg-[#0e8a4f] hover:bg-[#0c7a46] text-white text-sm font-semibold flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        {loading ? <span>Creating account...</span> : <span>Sign Up</span>}
                      </button>
                    </form>

                    <p className="mt-4 text-center text-xs text-white/80">
                      Already a Member?{' '}
                      <Link to="/login" className="text-[#18c56b] font-medium hover:underline ml-1">
                        Sign in here
                      </Link>
                    </p>
                  </div>

                  {/* OR divider */}
                  <div className="flex md:flex-col items-center justify-center gap-3 md:gap-0 md:w-10 shrink-0">
                    <span className="flex-1 h-px md:h-auto md:w-px bg-white/30" />
                    <span className="text-xs font-semibold text-white md:py-3">OR</span>
                    <span className="flex-1 h-px md:h-auto md:w-px bg-white/30" />
                  </div>

                  {/* Social icons */}
                  <div className="flex md:flex-col items-center justify-center gap-4 md:pl-5 shrink-0">
                    <span aria-hidden className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center">
                      <svg viewBox="0 0 24 24" className="w-3 h-3 fill-black">
                        <path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.3-1.6 1.7-1.6H17V4.1c-.3 0-1.3-.1-2.4-.1-2.5 0-4.1 1.5-4.1 4.2v2.3H7.7v3.3h2.8V22h3z" />
                      </svg>
                    </span>
                    <span aria-hidden className="w-[22px] h-[22px] rounded-full bg-white flex items-center justify-center">
                      <svg viewBox="0 0 24 24" className="w-3 h-3 fill-black">
                        <path d="M22 5.9c-.7.3-1.5.5-2.4.6.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1-1.6-1.7-4.3-1.7-5.9 0-.8.8-1.2 2-1 3.1-3.4-.2-6.4-1.8-8.5-4.4-1.1 1.9-.5 4.3 1.3 5.5-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.4 4.1-.6.2-1.2.2-1.9.1.5 1.7 2.1 2.9 3.9 2.9A8.4 8.4 0 0 1 2 18.3 11.9 11.9 0 0 0 8.4 20c7.7 0 12-6.5 11.7-12.3.8-.6 1.5-1.3 1.9-1.8z" />
                      </svg>
                    </span>
                    <button
                      type="button"
                      onClick={handleGoogleSignUp}
                      disabled={loading || googleLoading}
                      aria-label="Sign up with Google"
                      title="Sign up with Google"
                      className="w-[22px] h-[22px] rounded-full bg-white hover:bg-white/85 flex items-center justify-center text-black text-[12px] font-bold leading-none cursor-pointer disabled:opacity-50 transition-opacity"
                    >
                      G
                    </button>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Monstera leaf in front of the glass panel */}
          <img
            src={LEAF_IMAGE}
            alt=""
            aria-hidden
            draggable={false}
            className="pointer-events-none select-none fixed top-0 left-0 z-20
             w-[52vw] max-w-[260px]
             sm:w-[40vw] sm:max-w-[370px]
             md:w-[30vw] md:max-w-[480px]
             lg:w-[27vw] lg:max-w-[580px]
             drop-shadow-[0_18px_25px_rgba(0,0,0,0.55)]"
          />
        </div>
      </main>
    </div>
  );
}
