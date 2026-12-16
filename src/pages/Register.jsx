import React, { useState } from "react";
import { Link } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Eye, EyeOff, Loader2, Lock, Mail, UserPlus, UserRound } from "lucide-react";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import AuthLayout from "@/components/AuthLayout";
import GoogleIcon from "@/components/GoogleIcon";
import { toast } from "@/components/ui/use-toast";
import { safeReturnTo } from "@/lib/authReturnTo";

const LANGUAGES = ["English", "हिन्दी (Hindi)", "मराठी (Marathi)", "தமிழ் (Tamil)", "తెలుగు (Telugu)", "বাংলা (Bengali)"];

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [language, setLanguage] = useState("English");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [emailOptIn, setEmailOptIn] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [verified, setVerified] = useState(false);

  const validate = () => {
    const next = {};
    if (!fullName.trim()) next.fullName = "Please add a name we can greet you by.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Enter a valid email address, for example name@example.com.";
    if (password.length < 8) next.password = "Use at least 8 characters. A short phrase you remember works well.";
    if (confirmPassword !== password) next.confirmPassword = "Both passwords need to match.";
    if (!acceptedTerms) next.terms = "Please accept the terms to create an account.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!validate()) return;
    setLoading(true);
    try {
      await base44.auth.register({ email, password });
      setShowOtp(true);
    } catch (err) {
      setError(err.message || "We could not create the account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async () => {
    setError("");
    setLoading(true);
    try {
      const result = await base44.auth.verifyOtp({ email, otpCode });
      if (result?.access_token) {
        base44.auth.setToken(result.access_token);
      }
      setVerified(true);
      const returnTo = safeReturnTo();
      const destination =
        returnTo !== "/"
          ? returnTo
          : `/start?name=${encodeURIComponent(fullName.trim())}&language=${encodeURIComponent(language)}&welcome=1`;
      window.setTimeout(() => {
        window.location.href = destination;
      }, 900);
    } catch (err) {
      setError(err.message || "That code did not work. Check the email and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    try {
      await base44.auth.resendOtp(email);
      toast({ title: "Code sent", description: "Check your email for the new code." });
    } catch (err) {
      setError(err.message || "The code could not be resent. Please try again.");
    }
  };

  const handleGoogle = () => {
    base44.auth.loginWithProvider("google", safeReturnTo());
  };

  if (verified) {
    return (
      <AuthLayout icon={CheckCircle2} title="Your account is ready" subtitle="Taking you to a few optional questions…">
        <div className="rounded-2xl bg-mint/70 p-4 text-sm text-plum">
          <p className="flex items-center gap-2 font-semibold"><CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Email verified</p>
          <p className="mt-1">You can skip every question that follows and go straight to your dashboard.</p>
        </div>
        <Link to={`/start?name=${encodeURIComponent(fullName.trim())}&welcome=1`} className="mt-4 block text-center text-sm font-semibold text-plum underline">
          Continue now
        </Link>
      </AuthLayout>
    );
  }

  if (showOtp) {
    return (
      <AuthLayout icon={Mail} title="Verify your email" subtitle={`We sent a 6-digit code to ${email}. It can take a minute to arrive.`}>
        <p className="mb-4 rounded-xl bg-lilac/70 px-3 py-2 text-[0.78rem] leading-relaxed text-plum">
          You can keep reading BLOSSOM’s public health pages while you wait — verification never blocks education.
        </p>
        {error && <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm" role="alert">{error}</div>}
        <div className="flex justify-center mb-6">
          <InputOTP maxLength={6} value={otpCode} onChange={setOtpCode} autoFocus autoComplete="one-time-code">
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
        <Button className="w-full h-12 font-medium" onClick={handleVerify} disabled={loading || otpCode.length < 6}>
          {loading ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" />Verifying...</>) : "Verify email"}
        </Button>
        <p className="text-center text-sm text-muted-foreground mt-4">
          Didn’t receive the code?{" "}
          <button type="button" onClick={handleResend} className="text-primary font-medium hover:underline">Resend code</button>
        </p>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      icon={UserPlus}
      title="Create your account"
      subtitle="A name and an email — that is all we ask for. Please do not enter health information here."
      footer={
        <>
          Already have an account?{" "}
          <Link to={"/login" + (safeReturnTo() !== "/" ? "?returnTo=" + encodeURIComponent(safeReturnTo()) : "")} className="text-primary font-medium hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <Button variant="outline" className="w-full h-12 text-sm font-medium mb-6" onClick={handleGoogle}>
        <GoogleIcon className="w-5 h-5 mr-2" /> Continue with Google
      </Button>

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
        <div className="relative flex justify-center text-xs uppercase"><span className="bg-card px-3 text-muted-foreground">or</span></div>
      </div>

      {error && <div className="mb-4 p-3 rounded-lg bg-destructive/10 text-destructive text-sm" role="alert">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="space-y-2">
          <Label htmlFor="fullName">Full name or preferred display name</Label>
          <div className="relative">
            <UserRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input id="fullName" autoComplete="name" autoFocus placeholder="How should we greet you?" value={fullName} onChange={(e) => { setFullName(e.target.value); setErrors((prev) => ({ ...prev, fullName: undefined })); }} className="pl-10 h-12" aria-invalid={!!errors.fullName} maxLength={60} />
          </div>
          {errors.fullName && <p className="text-xs text-destructive" role="alert">{errors.fullName}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email address</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => { setEmail(e.target.value); setErrors((prev) => ({ ...prev, email: undefined })); }} className="pl-10 h-12" aria-invalid={!!errors.email} />
          </div>
          {errors.email && <p className="text-xs text-destructive" role="alert">{errors.email}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input id="password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="At least 8 characters" value={password} onChange={(e) => { setPassword(e.target.value); setErrors((prev) => ({ ...prev, password: undefined })); }} className="pl-10 pr-11 h-12" aria-invalid={!!errors.password} />
            <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-muted">
              {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
          <p className="text-[0.72rem] text-muted-foreground">At least 8 characters. Longer is better; a phrase you remember is ideal.</p>
          {errors.password && <p className="text-xs text-destructive" role="alert">{errors.password}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirm">Confirm password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" aria-hidden="true" />
            <Input id="confirm" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Type it again" value={confirmPassword} onChange={(e) => { setConfirmPassword(e.target.value); setErrors((prev) => ({ ...prev, confirmPassword: undefined })); }} className="pl-10 h-12" aria-invalid={!!errors.confirmPassword} />
          </div>
          {errors.confirmPassword && <p className="text-xs text-destructive" role="alert">{errors.confirmPassword}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="language">Preferred language (optional)</Label>
          <select id="language" className="flex h-12 w-full rounded-md border border-input bg-background px-3 text-sm" value={language} onChange={(e) => setLanguage(e.target.value)}>
            {LANGUAGES.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>

        <div className="space-y-2 rounded-xl bg-muted/60 p-3">
          <label className="flex items-start gap-2 text-[0.78rem] leading-relaxed">
            <input type="checkbox" checked={acceptedTerms} onChange={(e) => { setAcceptedTerms(e.target.checked); setErrors((prev) => ({ ...prev, terms: undefined })); }} className="mt-0.5 h-4 w-4 accent-primary" />
            <span>
              I accept the <Link to="/terms" className="text-primary underline">Terms of Use</Link> and the{' '}
              <Link to="/privacy" className="text-primary underline">Privacy Policy</Link>, and I understand BLOSSOM provides education, not medical advice.
            </span>
          </label>
          {errors.terms && <p className="text-xs text-destructive" role="alert">{errors.terms}</p>}
          <label className="flex items-start gap-2 text-[0.78rem] leading-relaxed">
            <input type="checkbox" checked={emailOptIn} onChange={(e) => setEmailOptIn(e.target.checked)} className="mt-0.5 h-4 w-4 accent-primary" />
            <span>Optional: send me occasional non-essential news and updates. You can turn this off at any time.</span>
          </label>
        </div>

        <Button type="submit" className="w-full h-12 font-medium" disabled={loading}>
          {loading ? (<><Loader2 className="w-4 h-4 mr-2 animate-spin" />Creating account...</>) : "CREATE MY ACCOUNT"}
        </Button>
      </form>

      <p className="mt-4 text-center text-[0.72rem] leading-relaxed text-muted-foreground">
        We never ask for menstrual history, a diagnosis or payment details to create an account.
      </p>
    </AuthLayout>
  );
}
