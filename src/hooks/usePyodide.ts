import { useEffect, useState, useRef, useCallback } from 'react';
import { loadPyodide, PyodideInterface } from 'pyodide';

const PYODIDE_VERSION = '0.26.4';

// Pyodide 初始化代码：在文件系统上运行用户代码，并从 stdout/stderr 和生成的图像文件读取结果
const RUNNER_SCRIPT = `
import sys
import os
import base64
import traceback
import warnings
warnings.filterwarnings('ignore')

import matplotlib
matplotlib.use('AGG')
import matplotlib.pyplot as plt

# 设置中文字体
plt.rcParams['font.sans-serif'] = ['DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False
try:
    matplotlib.rcParams['font.family'] = 'DejaVu Sans'
except:
    pass

from io import BytesIO, StringIO

# 确保工作目录为根目录，以便找到数据集文件
os.chdir('/')

# 图像捕获
_plot_files = []
_orig_show = plt.show
def _cap_show(*a, **kw):
    global _plot_files
    buf = BytesIO()
    fig = plt.gcf()
    n = fig and len(fig.axes) > 0
    if n:
        fig.savefig(buf, format='png', bbox_inches='tight', dpi=100)
        buf.seek(0)
        _plot_files.append(buf.read())
    plt.close('all')
    return None
plt.show = _cap_show

# 重定向输出
_buf_out = StringIO()
_buf_err = StringIO()
_old_stdout = sys.stdout
_old_stderr = sys.stderr
sys.stdout = _buf_out
sys.stderr = _buf_err

try:
    exec(compile(open('/_user_code.py', 'r').read(), '/_user_code.py', 'exec'))
except Exception:
    traceback.print_exc(file=sys.stderr)
finally:
    sys.stdout = _old_stdout
    sys.stderr = _old_stderr

_out = _buf_out.getvalue() + _buf_err.getvalue()

# 构造一个结果字符串
_images_text = ''
if _plot_files:
    _images_text = '__PYODIDE_IMG_BREAK__'
    for _idx, _data in enumerate(_plot_files):
        _images_text += '\\n' + base64.b64encode(_data).decode('utf-8')

_out + _images_text
`;

export const usePyodide = () => {
  const [pyodide, setPyodide] = useState<PyodideInterface | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<string>('');
  const [plots, setPlots] = useState<string[]>([]);
  const isRunningRef = useRef(false);
  const isInitializedRef = useRef(false);
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const runPython = useCallback(
    async (code: string, datasets?: Record<string, string>) => {
      if (!pyodide || isRunningRef.current) return;

      isRunningRef.current = true;
      setError(null);
      setOutput('执行中...');
      setPlots([]);

      try {
        const py = pyodide;

        // 动态确保 scikit-learn 已加载
        try {
          await py.runPythonAsync('import sklearn');
        } catch {
          setOutput('正在加载 scikit-learn...');
          await py.loadPackage(['scikit-learn']);
        }

        // 写入数据集到虚拟文件系统
        if (datasets && Object.keys(datasets).length > 0) {
          for (const [name, csvData] of Object.entries(datasets)) {
            try {
              const data = typeof csvData === 'string' && csvData.trim().length > 0
                ? csvData
                : `${name}_id,value\n1,placeholder`;
              py.FS.writeFile(`/${name}.csv`, encoder.encode(data));
            } catch (e) {
              console.warn(`写文件 ${name}.csv 失败:`, e);
            }
          }
        }

        // 将用户代码写入虚拟文件系统，避免代码中引号、反斜杠等字符冲突
        py.FS.writeFile('/_user_code.py', encoder.encode(code));

        // 执行包装脚本
        const raw = await py.runPythonAsync(RUNNER_SCRIPT);
        const result = raw ? String(raw) : '';

        // 分离文本输出和图像数据
        let textOutput = '';
        const plotsData: string[] = [];

        if (result) {
          const imgBreak = result.indexOf('__PYODIDE_IMG_BREAK__');
          if (imgBreak !== -1) {
            textOutput = result.substring(0, imgBreak).trim();
            const imgPart = result.substring(imgBreak + 25).trim();
            if (imgPart) {
              const lines = imgPart.split('\n').map(l => l.trim()).filter(Boolean);
              plotsData.push(...lines);
            }
          } else {
            textOutput = result.trim();
          }
        }

        setOutput(textOutput || '✅ 执行完成！');
        setPlots(plotsData);

      } catch (err: any) {
        const errorMsg = err?.message || String(err) || '执行出错';
        setError(errorMsg);
        setOutput(`❌ 错误:\n${errorMsg}`);
        console.error('执行错误:', err);
      } finally {
        isRunningRef.current = false;
      }
    },
    [pyodide, encoder, decoder]
  );

  useEffect(() => {
    if (isInitializedRef.current) return;
    isInitializedRef.current = true;

    const initPyodide = async () => {
      try {
        setLoading(true);
        setError(null);
        setOutput('正在加载 Python 环境...');

        const py = await loadPyodide({
          indexURL: `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`,
        });

        setOutput('正在加载 NumPy、Pandas、Matplotlib、Scikit-learn...');
        await py.loadPackage(['numpy', 'pandas', 'matplotlib', 'scikit-learn']);

        // 尝试安装 mlxtend（可选）
        try {
          setOutput('正在安装 mlxtend...');
          await py.runPythonAsync('import micropip; await micropip.install("mlxtend==0.23.0")');
          setOutput('✅ Python 环境已就绪');
        } catch {
          setOutput('✅ Python 环境已就绪');
        }

        setPyodide(py);
        setError(null);
      } catch (err: any) {
        const errorMsg = err?.message || String(err) || '加载失败';
        setError(errorMsg);
        setOutput(`❌ ${errorMsg}`);
        console.error('初始化错误:', err);
      } finally {
        setLoading(false);
      }
    };

    initPyodide();
  }, []);

  return {
    pyodide,
    loading,
    error,
    output,
    plots,
    runPython
  };
};
