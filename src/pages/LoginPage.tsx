import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';

const LoginPage = () => {
  console.log('🔐 LoginPage rendering');

  const navigate = useNavigate();
  const { signIn, loading } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('📝 Login form submitted');

    if (!validateForm()) {
      console.log('❌ Form validation failed');
      return;
    }

    try {
      await signIn(formData.email, formData.password);
      console.log('✅ Login successful, redirecting...');
      navigate('/');
    } catch (error) {
      console.error('❌ Login error:', error);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  

  return (
    <div className="min-h-screen flex items-center justify-center py-8 relative overflow-hidden">
      {/* Background tire images */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="absolute top-20 left-10 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop&fm=jpg&q=80"
            alt="Tire"
            className="w-32 h-32 rotate-12"
          />
        </div>
        <div className="absolute bottom-20 right-10 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=300&h=300&fit=crop&fm=jpg&q=80"
            alt="Tire"
            className="w-40 h-40 -rotate-12"
          />
        </div>
        <div className="absolute top-1/2 left-1/4 opacity-5 transform -translate-y-1/2">
          <img
            src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=300&h=300&fit=crop&fm=jpg&q=80"
            alt="Tire"
            className="w-24 h-24 rotate-45"
          />
        </div>
        <div className="absolute bottom-1/3 right-1/4 opacity-5">
          <img
            src="https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=300&h=300&fit=crop&fm=jpg&q=80"
            alt="Tire"
            className="w-28 h-28 -rotate-30"
          />
        </div>
      </div>

      <div className="container-fluid relative z-10">
        <div className="w-full max-w-md mx-auto space-y-6">
          <Card className="backdrop-blur-lg bg-white/80 border-white/30 shadow-2xl rounded-2xl">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-bold text-center">Welcome back</CardTitle>
              <CardDescription className="text-center">
                Enter your credentials to access your account
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className={`pl-10 bg-white/60 backdrop-blur-md border-white/30 rounded-xl ${errors.email ? 'border-destructive' : ''}`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className={`pl-10 pr-10 bg-white/60 backdrop-blur-md border-white/30 rounded-xl ${errors.password ? 'border-destructive' : ''}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-sm text-destructive">{errors.password}</p>
                  )}
                </div>

                <Button type="submit" className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white rounded-xl shadow-lg" disabled={loading}>
                  {loading ? (
                    <div className="animate-spin rounded-full w-4 h-4 border-b-2 border-white mr-2" />
                  ) : null}
                  {loading ? 'Signing in...' : 'Sign in'}
                </Button>
              </form>

              

              <div className="text-center space-y-2">
                <Link 
                  to="/forgot-password" 
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  Forgot your password?
                </Link>
                <div className="text-sm text-muted-foreground">
                  Don't have an account?{' '}
                  <Link to="/register" className="text-primary hover:underline">
                    Sign up
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;