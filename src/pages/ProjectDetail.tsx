import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Play,
  Eye,
  EyeOff,
  AlertTriangle,
  CheckCircle2,
  Terminal,
  Image as ImageIcon
} from 'lucide-react';
import { useUserStore } from '@/store';
import { cn } from '@/lib/utils';
import { projects, STAGES } from '@/constants/projects';
import { CodeEditor } from '@/components/Project/CodeEditor';
import { DatasetGenerator } from '@/components/Project/DatasetGenerator';
import { usePyodide } from '@/hooks/usePyodide';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { theme, updateProgress, progress } = useUserStore();
  const [code, setCode] = useState<string>('');
  const [showReference, setShowReference] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'tutorial' | 'code' | 'pitfalls'>('description');
  const [datasets, setDatasets] = useState<Record<string, string>>({});

  const projectId = parseInt(id || '1');
  const project = projects.find(p => p.id === projectId);

  const projectProgress = progress.find(p => p.projectId === projectId);
  const isCompleted = projectProgress?.completed || false;

  const {
    pyodide,
    loading: pyodideLoading,
    error: pyodideError,
    output,
    plots,
    runPython
  } = usePyodide();

  useEffect(() => {
    if (project) {
      setCode(project.initialCode);
      // 自动生成项目所需数据集
      import('@/utils/datasetGenerator').then(({ generateAllDatasets }) => {
        const all = generateAllDatasets({ seed: 42, nUsers: 500, nOrders: 1500, nGoods: 300 });
        // 只传递当前项目关联的数据集
        const filtered: Record<string, string> = {};
        if (project.datasetName && all[project.datasetName]) {
          filtered[project.datasetName] = all[project.datasetName];
        }
        // 同时传递可能被多项目共享的数据集
        ['user_behavior', 'cart_data', 'goods_data', 'user_rfm', 'sales_data', 'time_series_sales', 'order_data'].forEach(k => {
          if (all[k]) filtered[k] = all[k];
        });
        setDatasets(filtered);
      });
    }
  }, [project]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className={cn(
            'text-2xl font-bold mb-4',
            theme === 'dark' ? 'text-white' : 'text-gray-900'
          )}>
            项目未找到
          </h2>
          <Link
            to="/learning-path"
            className="text-yellow-500 hover:text-yellow-400"
          >
            返回学习路径
          </Link>
        </div>
      </div>
    );
  }

  const handleRun = async () => {
    await runPython(code, datasets);
  };

  const handleMarkComplete = () => {
    updateProgress(projectId, true);
  };

  const handleDatasetGenerated = (newDatasets: Record<string, string>) => {
    setDatasets(newDatasets);
  };

  const tabs = [
    { id: 'description', label: '项目介绍', icon: Eye },
    { id: 'tutorial', label: '教学内容', icon: Eye },
    { id: 'code', label: '代码实战', icon: Terminal },
    { id: 'pitfalls', label: '避坑指南', icon: AlertTriangle }
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/learning-path')}
            className={cn(
              'flex items-center gap-2 mb-6 text-sm font-medium transition-colors',
              theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'
            )}
          >
            <ArrowLeft className="w-4 h-4" />
            返回学习路径
          </button>

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className={cn(
                  'inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium',
                  project.stage === 'basic' && 'bg-blue-500/20 text-blue-400',
                  project.stage === 'intermediate' && 'bg-purple-500/20 text-purple-400',
                  project.stage === 'advanced' && 'bg-orange-500/20 text-orange-400',
                  project.stage === 'practice' && 'bg-yellow-500/20 text-yellow-400'
                )}>
                  {STAGES[project.stage]}
                </span>
                {isCompleted && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
                    <CheckCircle2 className="w-3 h-3" />
                    已完成
                  </span>
                )}
              </div>
              <h1 className={cn(
                'text-3xl lg:text-4xl font-bold',
                theme === 'dark' ? 'text-white' : 'text-gray-900'
              )}>
                {project.title}
              </h1>
            </div>

            {!isCompleted && (
              <button
                onClick={handleMarkComplete}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 font-semibold rounded-xl hover:from-yellow-400 hover:to-yellow-500 transition-all duration-300"
              >
                <CheckCircle2 className="w-5 h-5" />
                标记完成
              </button>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8 border-b border-gray-700/50">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  'flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all duration-200 border-b-2',
                  activeTab === tab.id
                    ? 'border-yellow-500 text-yellow-500'
                    : 'border-transparent text-gray-500 hover:text-gray-300'
                )}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {/* Description Tab */}
          {activeTab === 'description' && (
            <div className="space-y-8">
              {/* Project Info */}
              <div className={cn(
                'p-8 rounded-2xl border',
                theme === 'dark'
                  ? 'bg-gray-800/50 border-gray-700'
                  : 'bg-white border-gray-200'
              )}>
                <h2 className={cn(
                  'text-xl font-semibold mb-4',
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                )}>
                  项目介绍
                </h2>
                <p className={cn(
                  'text-lg mb-6',
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                )}>
                  {project.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className={cn(
                      'text-lg font-semibold mb-3',
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    )}>
                      核心知识点
                    </h3>
                    <ul className="space-y-2">
                      {project.coreKnowledge.map((item, idx) => (
                        <li
                          key={idx}
                          className={cn(
                            'flex items-center gap-2',
                            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                          )}
                        >
                          <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className={cn(
                      'text-lg font-semibold mb-3',
                      theme === 'dark' ? 'text-white' : 'text-gray-900'
                    )}>
                      任务要求
                    </h3>
                    <ul className="space-y-2">
                      {project.requirements.map((item, idx) => (
                        <li
                          key={idx}
                          className={cn(
                            'flex items-center gap-2',
                            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                          )}
                        >
                          <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className={cn(
                    'text-lg font-semibold mb-3',
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  )}>
                    业务场景
                  </h3>
                  <p className={cn(
                    'text-lg',
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-700'
                  )}>
                    {project.businessScenario}
                  </p>
                </div>
              </div>

              {/* Dataset Generator */}
              <DatasetGenerator
                onGenerate={handleDatasetGenerated}
                datasetName={project.datasetName}
              />

            </div>
          )}

          {/* Tutorial Tab */}
          {activeTab === 'tutorial' && (
            <div className={cn(
              'p-8 rounded-2xl border',
              theme === 'dark'
                ? 'bg-gray-800/50 border-gray-700'
                : 'bg-white border-gray-200'
            )}>
              <div className={cn(
                'prose max-w-none',
                theme === 'dark' ? 'prose-invert' : ''
              )}
              dangerouslySetInnerHTML={{ 
                __html: project.tutorial
                  .replace(/^## (.+)$/gm, '<h2 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">$1</h2>')
                  .replace(/^### (.+)$/gm, '<h3 class="text-lg font-semibold mb-3 text-gray-900 dark:text-white">$1</h3>')
                  .replace(/^#### (.+)$/gm, '<h4 class="font-semibold mb-2 text-gray-900 dark:text-white">$1</h4>')
                  .replace(/\*\*(.+?)\*\*/g, '<strong class="text-yellow-600 dark:text-yellow-400">$1</strong>')
                  .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-mono text-sm">$1</code>')
                  .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="rounded-lg p-4 font-mono text-sm overflow-x-auto bg-gray-900 dark:bg-gray-800 text-gray-300 dark:text-gray-200"><code>$2</code></pre>')
                  .replace(/^- (.+)$/gm, '<li class="flex items-start gap-2 mb-1 text-gray-700 dark:text-gray-400"><span class="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></span><span>$1</span></li>')
                  .replace(/^(\d+)\. (.+)$/gm, '<li class="flex items-start gap-2 mb-1 text-gray-700 dark:text-gray-400"><span class="w-5 h-5 rounded-full bg-yellow-500 text-gray-900 flex items-center justify-center text-sm font-bold mr-2 flex-shrink-0">$1</span><span>$2</span></li>')
                  .replace(/\n/g, '<br>')
              }} />
            </div>
          )}

          {/* Code Tab */}
          {activeTab === 'code' && (
            <div className="space-y-6">
              {/* Pyodide Status */}
              {pyodideLoading && (
                <div className={cn(
                  'p-4 rounded-xl border flex items-center gap-3',
                  theme === 'dark'
                    ? 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                    : 'bg-blue-50 border-blue-200 text-blue-600'
                )}>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  <span>正在加载 Python 运行环境...</span>
                </div>
              )}

              {pyodideError && (
                <div className={cn(
                  'p-4 rounded-xl border flex items-center gap-3',
                  theme === 'dark'
                    ? 'bg-red-500/10 border-red-500/30 text-red-400'
                    : 'bg-red-50 border-red-200 text-red-600'
                )}>
                  <AlertTriangle className="w-5 h-5" />
                  <span>加载失败: {pyodideError}</span>
                </div>
              )}

              {!pyodideLoading && pyodide && (
                <div className={cn(
                  'p-4 rounded-xl border flex items-center gap-3',
                  theme === 'dark'
                    ? 'bg-green-500/10 border-green-500/30 text-green-400'
                    : 'bg-green-50 border-green-200 text-green-600'
                )}>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Python 运行环境已就绪</span>
                </div>
              )}

              {/* Dataset Info */}
              {Object.keys(datasets).length > 0 && (
                <div className={cn(
                  'p-4 rounded-xl border flex items-center justify-between',
                  theme === 'dark'
                    ? 'bg-green-500/10 border-green-500/30'
                    : 'bg-green-50 border-green-200'
                )}>
                  <span className={cn(
                    'text-sm font-medium',
                    theme === 'dark' ? 'text-green-400' : 'text-green-600'
                  )}>
                    ✓ 数据集已生成: {Object.keys(datasets).map(k => `${k}.csv`).join(', ')}
                  </span>
                </div>
              )}

              {/* Code Editor */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className={cn(
                    'text-lg font-semibold',
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  )}>
                    代码编辑器
                  </h3>
                  <button
                    onClick={handleRun}
                    disabled={!pyodide || pyodideLoading}
                    className={cn(
                      'flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200',
                      !pyodide || pyodideLoading
                        ? 'opacity-50 cursor-not-allowed bg-gray-600 text-gray-400'
                        : 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 hover:from-yellow-400 hover:to-yellow-500'
                    )}
                  >
                    <Play className="w-4 h-4" />
                    运行代码
                  </button>
                </div>

                <CodeEditor
                  code={code}
                  onChange={(val) => setCode(val || '')}
                  height="500px"
                />
              </div>

              {/* Output */}
              {(output || plots.length > 0) && (
                <div className="space-y-6">
                  {/* Text Output */}
                  {output && (
                    <div>
                      <h3 className={cn(
                        'text-lg font-semibold mb-4 flex items-center gap-2',
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      )}>
                        <Terminal className="w-5 h-5" />
                        输出结果
                      </h3>
                      <div className={cn(
                        'p-6 rounded-xl border font-mono text-sm whitespace-pre-wrap',
                        theme === 'dark'
                          ? 'bg-gray-900 border-gray-700 text-gray-300'
                          : 'bg-gray-100 border-gray-300 text-gray-800'
                      )}>
                        {output}
                      </div>
                    </div>
                  )}

                  {/* Plots */}
                  {plots.length > 0 && (
                    <div>
                      <h3 className={cn(
                        'text-lg font-semibold mb-4 flex items-center gap-2',
                        theme === 'dark' ? 'text-white' : 'text-gray-900'
                      )}>
                        <ImageIcon className="w-5 h-5" />
                        图表
                      </h3>
                      <div className="grid grid-cols-1 gap-6">
                        {plots.map((plot, idx) => (
                          <div
                            key={idx}
                            className={cn(
                              'p-4 rounded-xl border',
                              theme === 'dark'
                                ? 'bg-gray-800/50 border-gray-700'
                                : 'bg-white border-gray-200'
                            )}>
                            <img
                              src={`data:image/png;base64,${plot}`}
                              alt={`Plot ${idx + 1}`}
                              className="w-full rounded-lg"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Reference Code */}
              <div className={cn(
                'p-6 rounded-2xl border',
                theme === 'dark'
                  ? 'bg-gray-800/50 border-gray-700'
                  : 'bg-white border-gray-200'
              )}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className={cn(
                    'text-lg font-semibold flex items-center gap-2',
                    theme === 'dark' ? 'text-white' : 'text-gray-900'
                  )}>
                    {showReference ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    参考答案
                  </h3>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setCode(project.referenceCode);
                      }}
                      className={cn(
                        'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                        theme === 'dark'
                          ? 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30'
                          : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
                      )}>
                      使用答案
                    </button>
                    <button
                      onClick={() => setShowReference(!showReference)}
                      className={cn(
                        'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                        theme === 'dark'
                          ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      )}>
                      {showReference ? '隐藏答案' : '显示答案'}
                    </button>
                  </div>
                </div>

                {showReference && (
                  <div className={cn(
                    'rounded-lg p-4 font-mono text-sm overflow-x-auto',
                    theme === 'dark' ? 'bg-gray-900 text-gray-300' : 'bg-gray-100 text-gray-800'
                  )}>
                    <pre>{project.referenceCode}</pre>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Pitfalls Tab */}
          {activeTab === 'pitfalls' && (
            <div className={cn(
              'p-8 rounded-2xl border',
              theme === 'dark'
                ? 'bg-gray-800/50 border-gray-700'
                : 'bg-white border-gray-200'
            )}>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-yellow-500/20 rounded-xl">
                  <AlertTriangle className="w-6 h-6 text-yellow-500" />
                </div>
                <h2 className={cn(
                  'text-xl font-semibold',
                  theme === 'dark' ? 'text-white' : 'text-gray-900'
                )}>
                  新手必踩坑指南
                </h2>
              </div>

              <ul className="space-y-6">
                {project.pitfalls.map((pitfall, idx) => (
                  <li
                    key={idx}
                    className={cn(
                      'flex gap-4 p-6 rounded-xl',
                      theme === 'dark' ? 'bg-gray-700/50' : 'bg-gray-50'
                    )}
                  >
                    <div className="flex-shrink-0 w-8 h-8 bg-yellow-500 text-gray-900 rounded-full flex items-center justify-center font-bold text-sm">
                      {idx + 1}
                    </div>
                    <p className={cn(
                      'text-lg',
                      theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                    )}>
                      {pitfall}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
