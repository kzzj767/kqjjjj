import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Code, BarChart3, Zap, Trophy, ArrowRight } from 'lucide-react';
import { useUserStore } from '@/store';
import { cn } from '@/lib/utils';
import { projects, STAGES } from '@/constants/projects';

const Home: React.FC = () => {
  const { theme } = useUserStore();

  const features = [
    {
      icon: Code,
      title: '在线代码编辑器',
      description: '内置 Monaco Editor，支持语法高亮和自动补全'
    },
    {
      icon: Zap,
      title: 'Pyodide 运行时',
      description: '浏览器端直接运行 Python，无需后端'
    },
    {
      icon: BarChart3,
      title: '数据集生成器',
      description: '自定义参数生成真实的模拟数据'
    },
    {
      icon: Trophy,
      title: '学习进度追踪',
      description: '记录您的学习成果，可视化进步'
    }
  ];

  const stageInfo = [
    { key: 'basic', color: 'from-blue-500 to-blue-600', count: 2 },
    { key: 'intermediate', color: 'from-purple-500 to-purple-600', count: 2 },
    { key: 'advanced', color: 'from-orange-500 to-orange-600', count: 3 },
    { key: 'practice', color: 'from-yellow-500 to-yellow-600', count: 3 }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-gray-50 to-white" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/20 border border-yellow-500/30 mb-8">
              <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
              <span className="text-yellow-500 text-sm font-medium">
                全新学习体验
              </span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-900 via-gray-800 to-yellow-600 bg-clip-text text-transparent">
                数据科学
              </span>
              <br />
              <span className="text-gray-900">实战学习平台</span>
            </h1>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
              从基础到实战，完整的学习路径。内置在线代码编辑器，
              无需配置环境，直接在浏览器中编写和运行 Python 代码。
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/learning-path"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 font-semibold rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/25"
              >
                开始学习
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                to="/project/1"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-gray-900 text-gray-900 font-semibold rounded-xl hover:border-yellow-500 hover:text-yellow-600 transition-all duration-300"
              >
                查看项目
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={cn(
              'text-3xl lg:text-4xl font-bold mb-4',
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            )}>
              为什么选择 DataLearn
            </h2>
            <p className={cn(
              'text-lg max-w-2xl mx-auto',
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            )}>
              现代化的学习平台，提供完整的数据分析学习体验
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={cn(
                  'p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-2',
                  theme === 'dark'
                    ? 'bg-gray-800/50 border-gray-700 hover:border-yellow-500/50 hover:shadow-xl hover:shadow-yellow-500/10'
                    : 'bg-white border-gray-200 hover:border-yellow-500/50 hover:shadow-xl hover:shadow-yellow-500/10'
                )}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-yellow-500" />
                </div>
                <h3 className={cn(
                  'text-lg font-semibold mb-2',
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                )}>
                  {feature.title}
                </h3>
                <p className={cn(
                  'text-sm',
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                )}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className={cn(
        'py-20',
        theme === 'dark' ? 'bg-gray-800/30' : 'bg-gray-100'
      )}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={cn(
              'text-3xl lg:text-4xl font-bold mb-4',
              theme === 'dark' ? 'text-white' : 'text-gray-900'
            )}>
              分阶段学习路径
            </h2>
            <p className={cn(
              'text-lg max-w-2xl mx-auto',
              theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
            )}>
              从基础入门到实战项目，系统学习数据分析技能
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stageInfo.map((stage) => (
              <Link
                key={stage.key}
                to="/learning-path"
                className="group relative overflow-hidden p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-2"
              >
                <div className={cn(
                  'absolute inset-0 bg-gradient-to-br opacity-10 group-hover:opacity-20 transition-opacity duration-300',
                  stage.color
                )} />
                <div className="relative">
                  <div className={cn(
                    'w-16 h-16 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4',
                    stage.color
                  )}>
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <h3 className={cn(
                    'text-xl font-bold mb-2',
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  )}>
                    {STAGES[stage.key as keyof typeof STAGES]}
                  </h3>
                  <p className={cn(
                    'text-sm mb-4',
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  )}>
                    {stage.count} 个项目
                  </p>
                  <div className={cn(
                    'flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all duration-300',
                    theme === 'dark' ? 'text-yellow-500' : 'text-yellow-600'
                  )}>
                    查看详情
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={cn(
            'p-8 lg:p-12 rounded-3xl border relative overflow-hidden',
            theme === 'dark'
              ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700'
              : 'bg-white border-gray-200 shadow-lg'
          )}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl" />

            <div className="relative">
              <h2 className={cn(
                'text-3xl lg:text-4xl font-bold mb-4',
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              )}>
                准备好开始学习了吗？
              </h2>
              <p className={cn(
                'text-lg mb-8 max-w-2xl mx-auto',
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              )}>
                加入我们，开始您的数据科学之旅。无需安装任何软件，
                打开浏览器即可开始学习。
              </p>
              <Link
                to="/learning-path"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 font-semibold rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300 hover:shadow-lg hover:shadow-yellow-500/25"
              >
                立即开始
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
