import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const ForgotPasswordPage = () => {
  console.log('🔐 ForgotPasswordPage rendering');

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('📧 Password reset requested for:', email);

    if (!validateForm()) {
      console.log('❌ Form validation failed');
      return;
    }

    setLoading(true);

    try {
      // Simulate API call for password reset
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('✅ Password reset email sent');
      setEmailSent(true);
      toast.success('Password reset instructions sent to your email');
    } catch (error) {
      console.error('❌ Password reset failed:', error);
      toast.error('Failed to send reset email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (value: string) => {
    setEmail(value);
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: '' }));
    }
  };

  if (emailSent) {
    return (
      <div className="min-h-screen flex items-center justify-center py-8 relative overflow-hidden">
        {/* Background tire images with enhanced mobile responsiveness */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100">
          <div className="absolute top-10 sm:top-20 left-5 sm:left-10 opacity-5">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop&fm=jpg&q=80"
              alt="Tire"
              className="w-20 h-20 sm:w-32 sm:h-32 rotate-12"
            />
          </div>
          <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 opacity-5">
            <img
              src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=200&h=200&fit=crop&fm=jpg&q=80"
              alt="Tire"
              className="w-24 h-24 sm:w-40 sm:h-40 -rotate-12"
            />
          </div>
          <div className="absolute top-1/2 left-1/4 opacity-5 transform -translate-y-1/2">
            <img
              src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=120&h=120&fit=crop&fm=jpg&q=80"
              alt="Tire"
              className="w-16 h-16 sm:w-24 sm:h-24 rotate-45"
            />
          </div>
        </div>

        <div className="container-fluid relative z-10 px-4">
          <div className="w-full max-w-md mx-auto">
            <Card className="backdrop-blur-lg bg-white/80 border-white/30 shadow-2xl rounded-2xl">
              <CardHeader className="text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto shadow-lg">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-xl sm:text-2xl font-bold">Check Your Email</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  We've sent password reset instructions to{' '}
                  <span className="font-medium text-foreground break-all">{email}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Didn't receive the email? Check your spam folder or try again with a different email address.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setEmailSent(false);
                      setEmail('');
                    }}
                    className="w-full backdrop-blur-md bg-white/50 border-white/30 rounded-xl"
                  >
                    Try Another Email
                  </Button>
                  <Link
                    to="/login"
                    className="inline-flex items-center text-sm text-primary hover:underline"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Login
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center py-8 relative overflow-hidden">
      {/* Enhanced background tire images with better mobile positioning */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop&fm=jpg&q=80"
            alt="Tire"
            className="w-20 h-20 sm:w-32 sm:h-32 rotate-12"
          />
        </div>
        <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=200&h=200&fit=crop&fm=jpg&q=80"
            alt="Tire"
            className="w-24 h-24 sm:w-40 sm:h-40 -rotate-12"
          />
        </div>
        <div className="absolute top-1/2 left-1/4 opacity-5 transform -translate-y-1/2 hidden sm:block">
          <img
            src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=120&h=120&fit=crop&fm=jpg&q=80"
            alt="Tire"
            className="w-24 h-24 rotate-45"
          />
        </div>
        <div className="absolute bottom-1/3 left-1/2 opacity-5 transform -translate-x-1/2 hidden md:block">
          <img
            src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=140&h=140&fit=crop&fm=jpg&q=80"
            alt="Tire"
            className="w-28 h-28 -rotate-30"
          />
        </div>
      </div>

      <div className="container-fluid relative z-10 px-4">
        <div className="w-full max-w-md mx-auto space-y-6">
          <Card className="backdrop-blur-lg bg-white/80 border-white/30 shadow-2xl rounded-2xl">
            <CardHeader className="space-y-1">
              <CardTitle className="text-xl sm:text-2xl font-bold text-center">Reset Your Password</CardTitle>
              <CardDescription className="text-sm sm:text-base text-center">
                Enter your email address and we'll send you instructions to reset your password
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => handleInputChange(e.target.value)}
                      className={`pl-10 bg-white/60 backdrop-blur-md border-white/30 rounded-xl ${errors.email ? 'border-destructive' : ''}`}
                      required
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl shadow-lg" 
                  disabled={loading}
                >
                  {loading ? (
                    <div className="spinner w-4 h-4 mr-2" />
                  ) : null}
                  {loading ? 'Sending Reset Link...' : 'Send Reset Instructions'}
                </Button>
              </form>

              <div className="text-center space-y-2">
                <Link
                  to="/login"
                  className="inline-flex items-center text-sm text-primary hover:underline"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Login
                </Link>
                <div className="text-sm text-muted-foreground">
                  Don't have an account?{' '}
                  <Link to="/register" className="text-primary hover:underline font-medium">
                    Sign up here
                  </Link>
                </div>
              </div>

              <div className="text-center pt-4 border-t border-white/20">
                <p className="text-xs text-muted-foreground">
                  You'll receive an email with a secure link to reset your password. 
                  The link will expire after 24 hours for security reasons.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;