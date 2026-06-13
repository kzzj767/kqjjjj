import React, { useState } from 'react';
import { Settings2, RefreshCw, Download } from 'lucide-react';
import { useUserStore } from '@/store';
import { cn } from '@/lib/utils';
import { generateAllDatasets, DatasetParams } from '@/utils/datasetGenerator';

interface DatasetGeneratorProps {
  onGenerate: (datasets: Record<string, string>) => void;
  datasetName: string;
}

export const DatasetGenerator: React.FC<DatasetGeneratorProps> = ({
  onGenerate,
  datasetName
}) => {
  const { theme } = useUserStore();
  const [params, setParams] = useState<DatasetParams>({
    seed: 42,
    nUsers: 1000,
    nOrders: 2000,
    nGoods: 500
  });
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      const datasets = generateAllDatasets(params);
      onGenerate(datasets);
      setGenerated(true);
      setLoading(false);
    }, 500);
  };

  const handleDownload = () => {
    const datasets = generateAllDatasets(params);
    const dataset = datasets[datasetName];
    if (dataset) {
      const blob = new Blob([dataset], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `${datasetName}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className={cn(
      'p-6 rounded-xl border transition-all duration-300',
      theme === 'dark'
        ? 'bg-gray-800/50 border-gray-700'
        : 'bg-white border-gray-200'
    )}>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-yellow-500/20 rounded-lg">
          <Settings2 className="w-5 h-5 text-yellow-500" />
        </div>
        <h3 className={cn(
          'text-lg font-semibold',
          theme === 'dark' ? 'text-white' : 'text-gray-900'
        )}>
          数据集生成器
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div>
          <label className={cn(
            'block text-sm font-medium mb-2',
            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          )}>
            随机种子
          </label>
          <input
            type="number"
            value={params.seed}
            onChange={(e) => setParams({ ...params, seed: parseInt(e.target.value) || 42 })}
            className={cn(
              'w-full px-4 py-2 rounded-lg border transition-all duration-200',
              theme === 'dark'
                ? 'bg-gray-700 border-gray-600 text-white focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
                : 'bg-white border-gray-300 text-gray-900 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
            )}
          />
        </div>

        <div>
          <label className={cn(
            'block text-sm font-medium mb-2',
            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          )}>
            用户数量
          </label>
          <input
            type="number"
            value={params.nUsers}
            onChange={(e) => setParams({ ...params, nUsers: parseInt(e.target.value) || 1000 })}
            className={cn(
              'w-full px-4 py-2 rounded-lg border transition-all duration-200',
              theme === 'dark'
                ? 'bg-gray-700 border-gray-600 text-white focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
                : 'bg-white border-gray-300 text-gray-900 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
            )}
          />
        </div>

        <div>
          <label className={cn(
            'block text-sm font-medium mb-2',
            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          )}>
            订单数量
          </label>
          <input
            type="number"
            value={params.nOrders}
            onChange={(e) => setParams({ ...params, nOrders: parseInt(e.target.value) || 2000 })}
            className={cn(
              'w-full px-4 py-2 rounded-lg border transition-all duration-200',
              theme === 'dark'
                ? 'bg-gray-700 border-gray-600 text-white focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
                : 'bg-white border-gray-300 text-gray-900 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
            )}
          />
        </div>

        <div>
          <label className={cn(
            'block text-sm font-medium mb-2',
            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          )}>
            商品数量
          </label>
          <input
            type="number"
            value={params.nGoods}
            onChange={(e) => setParams({ ...params, nGoods: parseInt(e.target.value) || 500 })}
            className={cn(
              'w-full px-4 py-2 rounded-lg border transition-all duration-200',
              theme === 'dark'
                ? 'bg-gray-700 border-gray-600 text-white focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
                : 'bg-white border-gray-300 text-gray-900 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500'
            )}
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={handleGenerate}
          disabled={loading}
          className={cn(
            'flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-all duration-200',
            loading
              ? 'opacity-50 cursor-not-allowed'
              : theme === 'dark'
              ? 'bg-yellow-500 text-gray-900 hover:bg-yellow-400'
              : 'bg-yellow-500 text-gray-900 hover:bg-yellow-400'
          )}
        >
          <RefreshCw className={cn('w-4 h-4', loading && 'animate-spin')} />
          {loading ? '生成中...' : '生成数据集'}
        </button>

        {generated && (
          <button
            onClick={handleDownload}
            className={cn(
              'flex items-center gap-2 px-6 py-2 rounded-lg font-medium transition-all duration-200',
              theme === 'dark'
                ? 'border border-yellow-500 text-yellow-500 hover:bg-yellow-500/20'
                : 'border border-yellow-500 text-yellow-500 hover:bg-yellow-500/20'
            )}
          >
            <Download className="w-4 h-4" />
            下载 {datasetName}.csv
          </button>
        )}

        {generated && (
          <span className={cn(
            'text-sm',
            theme === 'dark' ? 'text-green-400' : 'text-green-600'
          )}>
            ✓ 数据集已生成，可在代码中使用 pd.read_csv('{datasetName}.csv')
          </span>
        )}
      </div>
    </div>
  );
};
