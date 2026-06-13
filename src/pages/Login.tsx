import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, User, Lock, Mail, LogIn } from 'lucide-react';
import { useUserStore } from '@/store';
import { cn } from '@/lib/utils';

const Login: React.FC = () => {
  const { theme, login } = useUserStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [isSignUp, setIsSignUp] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(formData.username, formData.email);
    navigate('/learning-path');
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-gray-900" />
            </div>
            <span className={cn(
              'text-2xl font-bold',
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            )}>
              DataLearn
            </span>
          </Link>
          <h1 className={cn(
            'text-3xl font-bold mb-3',
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          )}>
            {isSignUp ? '创建账户' : '欢迎回来'}
          </h1>
          <p className={cn(
            'text-lg',
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          )}>
            {isSignUp
              ? '开始您的数据科学学习之旅'
              : '登录您的账户继续学习'}
          </p>
        </div>

        {/* Form */}
        <div className={cn(
          'p-8 rounded-3xl border',
          theme === 'dark'
            ? 'bg-gray-800/50 border-gray-700'
            : 'bg-white border-gray-200'
        )}>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className={cn(
                'block text-sm font-medium mb-2',
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              )}>
                用户名
              </label>
              <div className="relative">
                <User className={cn(
                  'absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5',
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                )} />
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  placeholder="输入用户名"
                  required
                  className={cn(
                    'w-full pl-12 pr-4 py-3 rounded-xl border bg-transparent transition-all duration-200',
                    theme === 'dark'
                      ? 'border-gray-600 text-white placeholder-gray-500 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
                      : 'border-gray-300 text-gray-900 placeholder-gray-400 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
                  )}
                />
              </div>
            </div>

            <div>
              <label className={cn(
                'block text-sm font-medium mb-2',
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              )}>
                邮箱
              </label>
              <div className="relative">
                <Mail className={cn(
                  'absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5',
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                )} />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="输入邮箱地址"
                  required
                  className={cn(
                    'w-full pl-12 pr-4 py-3 rounded-xl border bg-transparent transition-all duration-200',
                    theme === 'dark'
                      ? 'border-gray-600 text-white placeholder-gray-500 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
                      : 'border-gray-300 text-gray-900 placeholder-gray-400 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
                  )}
                />
              </div>
            </div>

            <div>
              <label className={cn(
                'block text-sm font-medium mb-2',
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              )}>
                密码
              </label>
              <div className="relative">
                <Lock className={cn(
                  'absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5',
                  theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                )} />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="输入密码"
                  required
                  className={cn(
                    'w-full pl-12 pr-4 py-3 rounded-xl border bg-transparent transition-all duration-200',
                    theme === 'dark'
                      ? 'border-gray-600 text-white placeholder-gray-500 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
                      : 'border-gray-300 text-gray-900 placeholder-gray-400 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
                  )}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 font-semibold rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
            >
              <LogIn className="w-5 h-5" />
              {isSignUp ? '创建账户' : '登录'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className={cn(
              'text-sm',
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            )}>
              {isSignUp ? '已有账户？' : '还没有账户？'}{' '}
              <button
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-yellow-500 hover:text-yellow-400 font-medium"
              >
                {isSignUp ? '立即登录' : '创建账户'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
