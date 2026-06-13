import React from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  BookOpen,
  CheckCircle2,
  Trophy,
  Calendar,
  ArrowRight
} from 'lucide-react';
import { useUserStore } from '@/store';
import { cn } from '@/lib/utils';
import { projects } from '@/constants/projects';

const Profile: React.FC = () => {
  const { theme, user, progress } = useUserStore();

  const completedProjects = progress.filter(p => p.completed);
  const completionRate = Math.round((completedProjects.length / projects.length) * 100);

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className={cn(
            'text-3xl lg:text-4xl font-bold mb-3',
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          )}>
            个人中心
          </h1>
          <p className={cn(
            'text-lg',
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          )}>
            查看您的学习进度和成就
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <div className={cn(
              'p-8 rounded-3xl border',
              theme === 'dark'
                ? 'bg-gray-800/50 border-gray-700'
                : 'bg-white border-gray-200'
            )}>
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <User className="w-12 h-12 text-gray-900" />
                </div>
                <h2 className={cn(
                  'text-2xl font-bold mb-2',
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                )}>
                  {user?.username || '用户'}
                </h2>
                <p className={cn(
                  'mb-6',
                  theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                )}>
                  {user?.email || '未登录'}
                </p>
                {user?.createdAt && (
                  <div className={cn(
                    'flex items-center justify-center gap-2 text-sm',
                    theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                  )}>
                    <Calendar className="w-4 h-4" />
                    <span>加入于 {new Date(user.createdAt).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Stats Card */}
            <div className={cn(
              'p-6 rounded-3xl border mt-6',
              theme === 'dark'
                ? 'bg-gray-800/50 border-gray-700'
                : 'bg-white border-gray-200'
            )}>
              <h3 className={cn(
                'text-lg font-semibold mb-4',
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              )}>
                学习统计
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={cn(
                    'text-sm',
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  )}>
                    已完成项目
                  </span>
                  <span className={cn(
                    'text-2xl font-bold',
                    theme === 'dark' ? 'text-yellow-500' : 'text-yellow-600'
                  )}>
                    {completedProjects.length}/{projects.length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={cn(
                    'text-sm',
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  )}>
                    完成率
                  </span>
                  <span className={cn(
                    'text-2xl font-bold',
                    theme === 'dark' ? 'text-yellow-500' : 'text-yellow-600'
                  )}>
                    {completionRate}%
                  </span>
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
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Progress */}
            <div className={cn(
              'p-8 rounded-3xl border',
              theme === 'dark'
                ? 'bg-gray-800/50 border-gray-700'
                : 'bg-white border-gray-200'
            )}>
              <div className="flex items-center justify-between mb-6">
                <h3 className={cn(
                  'text-xl font-semibold flex items-center gap-2',
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                )}>
                  <CheckCircle2 className="w-6 h-6 text-yellow-500" />
                  已完成项目
                </h3>
                <Link
                  to="/learning-path"
                  className={cn(
                    'text-sm font-medium flex items-center gap-1',
                    theme === 'dark' ? 'text-yellow-500' : 'text-yellow-600'
                  )}
                >
                  继续学习 <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {completedProjects.length === 0 ? (
                <div className="text-center py-12">
                  <BookOpen className={cn(
                    'w-16 h-16 mx-auto mb-4',
                    theme === 'dark' ? 'text-gray-600' : 'text-gray-300'
                  )} />
                  <h4 className={cn(
                    'text-lg font-medium mb-2',
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  )}>
                    还没有完成任何项目
                  </h4>
                  <p className={cn(
                    'text-sm',
                    theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                  )}>
                    开始学习您的第一个项目吧！
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {completedProjects.map((p) => {
                    const project = projects.find(proj => proj.id === p.projectId);
                    if (!project) return null;

                    return (
                      <Link
                        key={p.projectId}
                        to={`/project/${p.projectId}`}
                        className={cn(
                          'flex items-center justify-between p-4 rounded-xl transition-all duration-200',
                          theme === 'dark'
                            ? 'bg-gray-700/50 hover:bg-gray-700'
                            : 'bg-gray-50 hover:bg-gray-100'
                        )}
                      >
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-green-500/20 rounded-xl">
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                          </div>
                          <div>
                            <h4 className={cn(
                              'font-semibold',
                              theme === 'dark' ? 'text-white' : 'text-gray-900'
                            )}>
                              {project.title}
                            </h4>
                            {p.completedAt && (
                              <p className={cn(
                                'text-sm',
                                theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                              )}>
                                完成于 {new Date(p.completedAt).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        </div>
                        <ArrowRight className={cn(
                          'w-5 h-5',
                          theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                        )} />
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Achievements */}
            <div className={cn(
              'p-8 rounded-3xl border',
              theme === 'dark'
                ? 'bg-gray-800/50 border-gray-700'
                : 'bg-white border-gray-200'
            )}>
              <h3 className={cn(
                'text-xl font-semibold mb-6 flex items-center gap-2',
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              )}>
                <Trophy className="w-6 h-6 text-yellow-500" />
                成就
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { threshold: 1, title: '起步' },
                  { threshold: 3, title: '探索者' },
                  { threshold: 5, title: '进阶者' },
                  { threshold: 8, title: '专家' },
                  { threshold: 10, title: '大师' }
                ].map((achievement) => {
                  const unlocked = completedProjects.length >= achievement.threshold;
                  return (
                    <div
                      key={achievement.threshold}
                      className={cn(
                        'p-4 rounded-xl text-center',
                        unlocked
                          ? 'bg-yellow-500/20 border border-yellow-500/30'
                          : theme === 'dark'
                          ? 'bg-gray-700/50 border border-gray-600'
                          : 'bg-gray-50 border border-gray-200'
                      )}
                    >
                      <Trophy className={cn(
                        'w-8 h-8 mx-auto mb-2',
                        unlocked ? 'text-yellow-500' : theme === 'dark' ? 'text-gray-600' : 'text-gray-400'
                      )} />
                      <h4 className={cn(
                        'font-semibold text-sm',
                        unlocked
                          ? theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'
                          : theme === 'dark' ? 'text-gray-500' : 'text-gray-400'
                      )}>
                        {achievement.title}
                      </h4>
                      <p className={cn(
                        'text-xs mt-1',
                        theme === 'dark' ? 'text-gray-500' : 'text-gray-500'
                      )}>
                        完成 {achievement.threshold} 个项目
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
