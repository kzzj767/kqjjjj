import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, BookOpen, ArrowRight, Star } from 'lucide-react';
import { useUserStore } from '@/store';
import { cn } from '@/lib/utils';
import { projects, STAGES } from '@/constants/projects';

const LearningPath: React.FC = () => {
  const { theme, progress } = useUserStore();
  const [activeStage, setActiveStage] = useState<string>('all');

  const stages = ['all', 'basic', 'intermediate', 'advanced', 'practice'] as const;

  const filteredProjects = activeStage === 'all'
    ? projects
    : projects.filter(p => p.stage === activeStage);

  const isCompleted = (projectId: number) => {
    const p = progress.find(p => p.projectId === projectId);
    return p?.completed || false;
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'basic': return 'from-blue-500 to-blue-600';
      case 'intermediate': return 'from-purple-500 to-purple-600';
      case 'advanced': return 'from-orange-500 to-orange-600';
      case 'practice': return 'from-yellow-500 to-yellow-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const completedCount = progress.filter(p => p.completed).length;
  const totalCount = projects.length;
  const completionRate = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className={cn(
            'text-4xl lg:text-5xl font-bold mb-4',
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          )}>
            学习路径
          </h1>
          <p className={cn(
            'text-lg max-w-2xl',
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          )}>
            从基础到实战，系统掌握数据分析技能
          </p>
        </div>

        {/* Progress Card */}
        <div className={cn(
          'p-8 rounded-3xl border mb-12',
          theme === 'dark'
            ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700'
            : 'bg-white border-gray-200'
        )}>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <h3 className={cn(
                'text-xl font-semibold mb-2',
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              )}>
                学习进度
              </h3>
              <p className={cn(
                'text-sm',
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              )}>
                已完成 {completedCount} / {totalCount} 个项目
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-yellow-500">{completionRate}%</div>
                <div className={cn(
                  'text-sm',
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                )}>
                  完成率
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className={cn(
              'h-3 rounded-full overflow-hidden',
              theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'
            )}>
              <div
                className="h-full bg-gradient-to-r from-yellow-500 to-yellow-600 transition-all duration-1000"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        </div>

        {/* Stage Filter */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          {stages.map((stage) => (
            <button
              key={stage}
              onClick={() => setActiveStage(stage)}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-medium transition-all duration-200',
                activeStage === stage
                  ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900'
                  : theme === 'dark'
                  ? 'border border-gray-600 text-gray-400 hover:border-yellow-500 hover:text-yellow-500'
                  : 'border border-gray-300 text-gray-600 hover:border-yellow-500 hover:text-yellow-500'
              )}
            >
              {stage === 'all' ? '全部' : STAGES[stage as keyof typeof STAGES]}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const completed = isCompleted(project.id);
            return (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                className={cn(
                  'group relative overflow-hidden p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-2',
                  theme === 'dark'
                    ? 'bg-gray-800/50 border-gray-700 hover:border-yellow-500/50 hover:shadow-xl hover:shadow-yellow-500/10'
                    : 'bg-white border-gray-200 hover:border-yellow-500/50 hover:shadow-xl hover:shadow-yellow-500/10'
                )}
              >
                <div className="absolute top-4 right-4">
                  {completed ? (
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  ) : (
                    <Lock className={cn(
                      'w-6 h-6',
                      theme === 'dark' ? 'text-gray-600' : 'text-gray-400'
                    )} />
                  )}
                </div>

                <div className={cn(
                  'w-14 h-14 rounded-xl bg-gradient-to-br flex items-center justify-center mb-4',
                  getStageColor(project.stage)
                )}>
                  <BookOpen className="w-7 h-7 text-white" />
                </div>

                <div className={cn(
                  'inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium mb-3',
                  project.stage === 'basic' && 'bg-blue-500/20 text-blue-400',
                  project.stage === 'intermediate' && 'bg-purple-500/20 text-purple-400',
                  project.stage === 'advanced' && 'bg-orange-500/20 text-orange-400',
                  project.stage === 'practice' && 'bg-yellow-500/20 text-yellow-400'
                )}>
                  {STAGES[project.stage]}
                </div>

                <h3 className={cn(
                  'text-lg font-semibold mb-2',
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                )}>
                  {project.title}
                </h3>

                <p className={cn(
                  'text-sm mb-4 line-clamp-2',
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                )}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.coreKnowledge.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className={cn(
                        'px-2 py-1 rounded text-xs',
                        theme === 'dark'
                          ? 'bg-gray-700 text-gray-300'
                          : 'bg-gray-100 text-gray-600'
                      )}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className={cn(
                    'text-sm font-medium group-hover:gap-3 transition-all duration-300 flex items-center gap-2',
                    theme === 'dark' ? 'text-yellow-500' : 'text-yellow-600'
                  )}>
                    开始学习
                    <ArrowRight className="w-4 h-4" />
                  </span>

                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={cn(
                          'w-4 h-4',
                          star <= Math.ceil(project.coreKnowledge.length / 2)
                            ? 'text-yellow-500 fill-yellow-500'
                            : theme === 'dark' ? 'text-gray-700' : 'text-gray-300'
                        )}
                      />
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LearningPath;
