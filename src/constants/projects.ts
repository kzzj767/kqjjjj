import { Project } from '@/types';

export const STAGES = {
  basic: '基础阶段',
  intermediate: '进阶阶段',
  advanced: '高级阶段',
  practice: '实战阶段'
} as const;

export const projects: Project[] = [
  {
    id: 1,
    title: '数据预处理高阶版',
    stage: 'basic',
    description: '学习如何处理缺失值、异常值、重复值，掌握数据清洗的核心技能',
    coreKnowledge: ['缺失值处理', '异常值检测', '数据去重', '数据类型转换'],
    businessScenario: '电商用户行为数据分析，需要先清洗脏数据才能进行后续分析',
    requirements: [
      '加载并查看用户行为数据',
      '处理缺失值',
      '检测并处理异常值',
      '删除重复数据',
      '生成清洗后的数据集'
    ],
    pitfalls: [
      '不要盲目删除所有含缺失值的行，可能导致数据丢失过多',
      '异常值处理要结合业务场景判断',
      '注意数据类型转换可能引入的问题'
    ],
    referenceCode: `import pandas as pd
import numpy as np

# 加载数据（使用实际的中文列名）
df = pd.read_csv('user_behavior.csv')

print('=' * 50)
print('【原始数据概览】')
print('=' * 50)
print(f'数据形状: {df.shape}')
print(f'\\n列名: {list(df.columns)}')
print('\\n前5行数据:')
print(df.head())
print('\\n数据类型:')
print(df.dtypes)
print('\\n缺失值统计:')
print(df.isnull().sum())

# ========== 第1步：处理缺失值 ==========
print('\\n' + '=' * 50)
print('【第1步：处理缺失值】')
print('=' * 50)

# 保存原始行数
original_rows = len(df)
print(f'原始数据行数: {original_rows}')

# 性别缺失填充
if '性别' in df.columns:
    df['性别'] = df['性别'].fillna('未知')
    print('性别列缺失值已填充为"未知"')

# 地区缺失填充
if '地区' in df.columns:
    df['地区'] = df['地区'].fillna('未知')
    print('地区列缺失值已填充为"未知"')

# 消费金额缺失 - 用中位数填充
if '消费金额' in df.columns:
    median_amount = df['消费金额'].median()
    df['消费金额'] = df['消费金额'].fillna(median_amount)
    print(f'消费金额列缺失值已填充为中位数: {median_amount}')

# 删除浏览时长列的缺失值（影响较小）
if '浏览时长' in df.columns:
    df = df.dropna(subset=['浏览时长'])

after_missing = len(df)
print(f'处理缺失值后行数: {after_missing} (删除了 {original_rows - after_missing} 行)')

# ========== 第2步：检测和处理异常值 ==========
print('\\n' + '=' * 50)
print('【第2步：检测和处理异常值】')
print('=' * 50)

# 使用 IQR 方法检测消费金额异常值
if '消费金额' in df.columns:
    Q1 = df['消费金额'].quantile(0.25)
    Q3 = df['消费金额'].quantile(0.75)
    IQR = Q3 - Q1
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR

    print(f'消费金额统计:')
    print(f'  Q1 (25%分位): {Q1:.2f}')
    print(f'  Q3 (75%分位): {Q3:.2f}')
    print(f'  IQR: {IQR:.2f}')
    print(f'  正常范围: [{lower_bound:.2f}, {upper_bound:.2f}]')

    # 标记异常值
    outliers = df[(df['消费金额'] < lower_bound) | (df['消费金额'] > upper_bound)]
    print(f'\\n检测到 {len(outliers)} 个异常值')

    if len(outliers) > 0:
        print('异常值示例:')
        print(outliers[['用户ID', '消费金额']].head(10))

    # 处理异常值：将超范围的替换为边界值
    df.loc[df['消费金额'] < lower_bound, '消费金额'] = lower_bound
    df.loc[df['消费金额'] > upper_bound, '消费金额'] = upper_bound
    print('异常值已替换为边界值')

# ========== 第3步：删除重复数据 ==========
print('\\n' + '=' * 50)
print('【第3步：删除重复数据】')
print('=' * 50)

before_dedup = len(df)
df = df.drop_duplicates()
after_dedup = len(df)
print(f'删除重复数据前行数: {before_dedup}')
print(f'删除重复数据后行数: {after_dedup}')
print(f'删除了 {before_dedup - after_dedup} 条重复记录')

# ========== 第4步：数据验证 ==========
print('\\n' + '=' * 50)
print('【清洗后数据验证】')
print('=' * 50)
print(f'最终数据形状: {df.shape}')
print('\\n缺失值检查:')
print(df.isnull().sum())
print('\\n统计摘要:')
print(df.describe())

print('\\n✅ 数据清洗完成！')`,
    initialCode: `import pandas as pd
import numpy as np

# 加载数据（使用实际的中文列名）
df = pd.read_csv('user_behavior.csv')

# 查看基本信息
print('数据形状:', df.shape)
print('列名:', list(df.columns))
print('\\n前5行:')
print(df.head())
print('\\n缺失值统计:')
print(df.isnull().sum())

# 提示：参考代码会展示完整的数据清洗流程
`,
    datasetName: 'user_behavior',
    tutorial: `## 📚 数据预处理教学

### 一、任务背景
在数据分析中，原始数据往往包含大量"脏数据"，如缺失值、异常值、重复值等。本项目将学习如何清洗这些数据，为后续分析打下基础。

### 二、核心知识点

#### 1. 缺失值处理
数据缺失是常见问题，处理方法主要有：
- **删除法**: 使用 \`dropna()\` 删除含缺失值的行或列
- **填充法**: 使用 \`fillna()\` 填充缺失值（均值、中位数、特定值等）
- **插值法**: 对于时间序列数据，可用插值方法

#### 2. 异常值检测
异常值会严重影响分析结果，常用检测方法：
- **IQR方法**: 通过四分位数范围识别异常值
- **Z-score方法**: 基于标准差检测
- **可视化方法**: 箱线图、散点图等

#### 3. 重复值处理
重复数据会导致分析偏差，使用 \`drop_duplicates()\` 去除。

### 三、操作步骤

**步骤1：加载数据**
\`\`\`python
df = pd.read_csv('user_behavior.csv')
\`\`\`

**步骤2：查看数据概况**
\`\`\`python
print(df.shape)      # 查看数据形状
print(df.info())     # 查看数据类型
print(df.isnull().sum())  # 查看缺失值统计
\`\`\`

**步骤3：处理缺失值**
对于分类变量（如性别、地区），可以用"Unknown"填充：
\`\`\`python
df['gender'] = df['gender'].fillna('Unknown')
df['region'] = df['region'].fillna('Unknown')
\`\`\`

对于数值型变量，可用中位数或均值填充，或直接删除：
\`\`\`python
df = df.dropna(subset=['消费金额'])
\`\`\`

**步骤4：检测异常值**
使用IQR方法检测消费金额的异常值：
\`\`\`python
Q1 = df['消费金额'].quantile(0.25)
Q3 = df['消费金额'].quantile(0.75)
IQR = Q3 - Q1
lower = Q1 - 1.5 * IQR
upper = Q3 + 1.5 * IQR
df = df[(df['消费金额'] >= lower) & (df['消费金额'] <= upper)]
\`\`\`

**步骤5：去除重复值**
\`\`\`python
df = df.drop_duplicates()
\`\`\`

### 四、注意事项
1. 处理缺失值时要结合业务场景，不要盲目删除
2. 异常值不一定是错误，可能是重要的业务信号
3. 数据清洗后要验证结果是否符合预期
4. 保留清洗过程的记录，便于追溯

### 五、练习建议
1. 尝试用不同的缺失值填充策略（均值、中位数、众数）
2. 尝试用Z-score方法检测异常值
3. 分析清洗前后数据的变化`
  },
  {
    id: 2,
    title: '购物车关联规则挖掘',
    stage: 'basic',
    description: '使用Apriori算法挖掘商品关联规则，发现用户购物偏好',
    coreKnowledge: ['关联规则', 'Apriori算法', '支持度', '置信度', '提升度'],
    businessScenario: '电商平台商品推荐系统，通过购物车数据发现商品组合',
    requirements: [
      '加载购物车数据',
      '数据转换为交易格式',
      '使用Apriori算法挖掘频繁项集',
      '生成关联规则',
      '分析结果并给出推荐',
    ],
    pitfalls: [
      '支持度阈值设置过低会导致计算量过大',
      '注意区分相关性不等于因果关系',
      '结果需要结合业务场景解读'
    ],
    referenceCode: `import pandas as pd
from collections import Counter
from itertools import combinations

# 加载数据
df = pd.read_csv('cart_data.csv')

# 转换为交易格式
transactions = df.groupby('订单ID')['商品名称'].apply(list).tolist()
total_transactions = len(transactions)
print(f'总交易数: {total_transactions}')

# ========== 方式一：不依赖 mlxtend 的纯 Python 实现 ==========
# 1. 计算单项支持度
item_counter = Counter()
for t in transactions:
    for item in set(t):
        item_counter[item] += 1

single_support = {item: cnt/total_transactions for item, cnt in item_counter.items()}
df_single = pd.DataFrame([
    {'items': frozenset([item]), 'support': sup}
    for item, sup in single_support.items()
]).sort_values('support', ascending=False)

print('\\n=== 频繁项集 (单商品, min_support=0.05) ===')
min_support = 0.05
frequent_single = df_single[df_single['support'] >= min_support].reset_index(drop=True)
print(frequent_single.head(15))

# 2. 计算两项集支持度
pair_counter = Counter()
for t in transactions:
    unique_items = sorted(set(t))
    for pair in combinations(unique_items, 2):
        pair_counter[pair] += 1

pair_support = {pair: cnt/total_transactions for pair, cnt in pair_counter.items()}
df_pairs = pd.DataFrame([
    {'items': frozenset(pair), 'support': sup}
    for pair, sup in pair_support.items()
]).sort_values('support', ascending=False)

print('\\n=== 频繁项集 (两商品, min_support=0.05) ===')
frequent_pairs = df_pairs[df_pairs['support'] >= min_support].reset_index(drop=True)
print(frequent_pairs.head(15))

# 3. 生成关联规则 (A -> B)
print('\\n=== 关联规则 (按提升度排序, min_confidence=0.3) ===')
rules_list = []
for pair, sup_ab in pair_support.items():
    a, b = pair
    sup_a = single_support.get(a, 0)
    sup_b = single_support.get(b, 0)
    if sup_a > 0:
        confidence_ab = sup_ab / sup_a
        if confidence_ab >= 0.3 and sup_b > 0:
            lift_ab = confidence_ab / sup_b
            rules_list.append({
                'antecedents': frozenset([a]),
                'consequents': frozenset([b]),
                'antecedent support': sup_a,
                'consequent support': sup_b,
                'support': sup_ab,
                'confidence': confidence_ab,
                'lift': lift_ab
            })
    if sup_b > 0:
        confidence_ba = sup_ab / sup_b
        if confidence_ba >= 0.3 and sup_a > 0:
            lift_ba = confidence_ba / sup_a
            rules_list.append({
                'antecedents': frozenset([b]),
                'consequents': frozenset([a]),
                'antecedent support': sup_b,
                'consequent support': sup_a,
                'support': sup_ab,
                'confidence': confidence_ba,
                'lift': lift_ba
            })

df_rules = pd.DataFrame(rules_list).sort_values('lift', ascending=False).reset_index(drop=True)
pd.set_option('display.max_columns', None)
pd.set_option('display.width', 200)
print(df_rules.head(15))

# ========== 方式二：尝试使用 mlxtend（如已安装）==========
try:
    from mlxtend.preprocessing import TransactionEncoder
    from mlxtend.frequent_patterns import apriori, association_rules

    # 独热编码
    te = TransactionEncoder()
    te_ary = te.fit(transactions).transform(transactions)
    df_trans = pd.DataFrame(te_ary, columns=te.columns_)

    # 挖掘频繁项集
    frequent_itemsets = apriori(df_trans, min_support=0.05, use_colnames=True)
    print('\\n=== mlxtend 频繁项集 ===')
    print(frequent_itemsets.sort_values('support', ascending=False).head(10))

    # 生成关联规则
    rules = association_rules(frequent_itemsets, metric='confidence', min_threshold=0.3)
    print('\\n=== mlxtend 关联规则 ===')
    print(rules.sort_values('lift', ascending=False).head(10))
except ImportError:
    print('\\n(mlxtend 未安装，已使用方式一完成分析)')`,
    initialCode: `import pandas as pd
from collections import Counter
from itertools import combinations

# 加载数据
df = pd.read_csv('cart_data.csv')

# 转换为交易格式
transactions = df.groupby('订单ID')['商品名称'].apply(list).tolist()
total_transactions = len(transactions)
print(f'总交易数: {total_transactions}')

# 开始你的代码...
# 提示：用 Counter 统计单项支持度，用 combinations 生成二项组合
`,
    datasetName: 'cart_data',
    tutorial: `## 📚 关联规则挖掘教学

### 一、任务背景
关联规则挖掘是数据挖掘的重要技术，常用于购物篮分析。通过分析用户的购买记录，发现商品之间的关联关系，帮助商家进行商品推荐和营销策略制定。

### 二、核心概念

#### 1. 支持度 (Support)
指某商品组合在所有交易中出现的比例：
\[ Support(A \rightarrow B) = \frac{Transactions\ containing\ both\ A\ and\ B}{Total\ transactions} \]

#### 2. 置信度 (Confidence)
指购买A的顾客中同时购买B的概率：
\[ Confidence(A \rightarrow B) = \frac{Transactions\ containing\ both\ A\ and\ B}{Transactions\ containing\ A} \]

#### 3. 提升度 (Lift)
衡量规则的强度，值越大表示关联越强：
\[ Lift(A \rightarrow B) = \frac{Confidence(A \rightarrow B)}{Support(B)} \]

### 三、Apriori算法原理
Apriori算法是经典的关联规则挖掘算法，基于以下原理：
- 如果一个项集是频繁的，那么它的所有子集也是频繁的
- 如果一个项集不是频繁的，那么它的所有超集也不是频繁的

### 四、操作步骤

**步骤1：加载数据**
\`\`\`python
df = pd.read_csv('cart_data.csv')
\`\`\`

**步骤2：数据转换**
将数据转换为交易格式（每个订单对应一个商品列表）：
\`\`\`python
transactions = df.groupby('订单ID')['商品名称'].apply(list).tolist()
\`\`\`

**步骤3：独热编码**
将交易数据转换为布尔矩阵：
\`\`\`python
te = TransactionEncoder()
te_ary = te.fit(transactions).transform(transactions)
df_trans = pd.DataFrame(te_ary, columns=te.columns_)
\`\`\`

**步骤4：挖掘频繁项集**
\`\`\`python
frequent_itemsets = apriori(df_trans, min_support=0.05, use_colnames=True)
\`\`\`

**步骤5：生成关联规则**
\`\`\`python
rules = association_rules(frequent_itemsets, metric='confidence', min_threshold=0.3)
\`\`\`

### 五、结果解读

关联规则结果包含以下重要列：
- **antecedents**: 规则前件（购买的商品）
- **consequents**: 规则后件（推荐的商品）
- **support**: 支持度
- **confidence**: 置信度
- **lift**: 提升度

### 六、业务应用
1. **商品推荐**: 根据关联规则向用户推荐相关商品
2. **商品摆放**: 将关联度高的商品放在相邻位置
3. **促销活动**: 针对关联商品进行捆绑销售
4. **库存管理**: 预测关联商品的需求

### 七、注意事项
1. 支持度阈值设置要合理，过低会产生大量规则
2. 提升度大于1才有实际意义
3. 关联不等于因果，需要结合业务判断`
  },
  {
    id: 3,
    title: 'KMeans聚类分析实战',
    datasetName: 'goods_data',
    stage: 'intermediate',
    description: '使用KMeans算法对商品进行聚类分析',
    coreKnowledge: ['KMeans聚类', '特征标准化', '肘部法则', '聚类可视化'],
    businessScenario: '商品分类管理，通过销量、客单价等特征对商品进行分组',
    requirements: [
      '加载商品数据',
      '特征选择与标准化',
      '肘部法则确定最佳聚类数',
      'KMeans聚类',
      '聚类结果分析',
    ],
    pitfalls: [
      '聚类前必须进行特征标准化',
      'KMeans对初始质心敏感，需要多次运行取最优',
      '聚类结果需要业务解读'
    ],
    referenceCode: `import pandas as pd
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('goods_data.csv')

print('=' * 50)
print('【原始数据概览】')
print('=' * 50)
print(f'数据形状: {df.shape}')
print(f'列名: {list(df.columns)}')
print('\\n前5行数据:')
print(df.head())
print('\\n统计摘要:')
print(df.describe())

# 特征选择（使用中文列名）
features = ['销量', '客单价', '好评率', '库存']
X = df[features]

# 标准化
print('\\n' + '=' * 50)
print('【特征标准化】')
print('=' * 50)
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
print('标准化后前5行:')
print(pd.DataFrame(X_scaled, columns=features).head())

# 肘部法则
print('\\n' + '=' * 50)
print('【肘部法则确定最佳K值】')
print('=' * 50)
inertias = []
K_range = range(2, 9)
for k in K_range:
    kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)
    kmeans.fit(X_scaled)
    inertias.append(kmeans.inertia_)
    print(f'K={k}: Inertia={kmeans.inertia_:.2f}')

# 绘制肘部图
plt.figure(figsize=(10, 6))
plt.plot(K_range, inertias, 'bo-', linewidth=2, markersize=8)
plt.xlabel('Number of Clusters (K)', fontsize=12)
plt.ylabel('Inertia (SSE)', fontsize=12)
plt.title('Elbow Method for Optimal K', fontsize=14)
plt.grid(True, alpha=0.3)
plt.xticks(K_range)
plt.tight_layout()
plt.show()

# 选择最佳K值（这里选择4）
k = 4
print(f'\\n根据肘部法则，选择 K={k}')

# KMeans聚类
print('\\n' + '=' * 50)
print(f'【K={k} 聚类结果】')
print('=' * 50)
kmeans = KMeans(n_clusters=k, random_state=42, n_init=10)
df['cluster'] = kmeans.fit_predict(X_scaled)

# 各簇统计
cluster_stats = df.groupby('cluster')[features].agg(['mean', 'std', 'count'])
print('\\n各簇特征均值:')
print(df.groupby('cluster')[features].mean().round(2))

# 各簇样本数
print('\\n各簇样本数:')
print(df['cluster'].value_counts().sort_index())

# 绘制聚类结果散点图（销量 vs 客单价）
plt.figure(figsize=(10, 6))
colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4']
for i in range(k):
    cluster_data = df[df['cluster'] == i]
    plt.scatter(cluster_data['销量'], cluster_data['客单价'],
                c=colors[i], label=f'Cluster {i}', alpha=0.6, s=50)
# 绘制聚类中心
centers = scaler.inverse_transform(kmeans.cluster_centers_)
plt.scatter(centers[:, 0], centers[:, 1], c='black', marker='X',
            s=200, edgecolors='white', linewidths=2, label='Centroids')
plt.xlabel('Sales Volume (销量)', fontsize=12)
plt.ylabel('Unit Price (客单价)', fontsize=12)
plt.title('KMeans Clustering Result', fontsize=14)
plt.legend()
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()

# 综合分析各簇业务特征
print('\\n' + '=' * 50)
print('【各簇业务特征分析】')
print('=' * 50)
for i in range(k):
    cluster_data = df[df['cluster'] == i]
    avg_sales = cluster_data['销量'].mean()
    avg_price = cluster_data['客单价'].mean()
    avg_rate = cluster_data['好评率'].mean()
    avg_inv = cluster_data['库存'].mean()

    if avg_sales > df['销量'].median() and avg_price > df['客单价'].median():
        label = '高价畅销商品'
    elif avg_sales < df['销量'].median() and avg_price > df['客单价'].median():
        label = '高价滞销商品'
    elif avg_sales > df['销量'].median() and avg_price < df['客单价'].median():
        label = '低价畅销商品'
    else:
        label = '低价滞销商品'

    print(f'\\nCluster {i}: {label}')
    print(f'  样本数: {len(cluster_data)}')
    print(f'  平均销量: {avg_sales:.1f}')
    print(f'  平均客单价: {avg_price:.2f}')
    print(f'  平均好评率: {avg_rate:.2%}')
    print(f'  平均库存: {avg_inv:.1f}')

print('\\n✅ KMeans聚类分析完成！')`,
    initialCode: `import pandas as pd
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('goods_data.csv')

print('数据形状:', df.shape)
print('列名:', list(df.columns))
print(df.head())

# 提示：用 StandardScaler 标准化特征，用 KMeans 进行聚类
`,
    tutorial: `## 📚 KMeans聚类分析教学

### 一、任务背景
聚类分析是无监督学习的重要方法，用于将数据自动分组。KMeans是最常用的聚类算法之一，广泛应用于客户分群、商品分类等场景。

### 二、KMeans算法原理

KMeans算法的核心思想是：
1. 随机选择K个初始质心
2. 计算每个样本到各质心的距离，分配到最近的簇
3. 更新每个簇的质心（取均值）
4. 重复步骤2-3，直到质心不再变化

### 三、核心概念

#### 1. 质心 (Centroid)
每个簇的中心，由该簇所有样本的均值表示。

#### 2. 惯性 (Inertia)
所有样本到其所属簇质心的距离平方和，用于衡量聚类效果。

#### 3. 肘部法则
通过绘制不同K值对应的惯性值，找到"肘部"位置，确定最佳聚类数。

### 四、操作步骤

**步骤1：加载数据**
\`\`\`python
df = pd.read_csv('goods_data.csv')
\`\`\`

**步骤2：特征选择**
\`\`\`python
features = ['销量', '客单价', '好评率', '库存']
X = df[features]
\`\`\`

**步骤3：特征标准化**
这是KMeans聚类的关键步骤！
\`\`\`python
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)
\`\`\`

**步骤4：肘部法则确定K值**
\`\`\`python
inertias = []
for k in range(1, 11):
    kmeans = KMeans(n_clusters=k, random_state=42)
    kmeans.fit(X_scaled)
    inertias.append(kmeans.inertia_)

plt.figure(figsize=(10, 6))
plt.plot(range(1, 11), inertias, marker='o')
plt.xlabel('Number of clusters')
plt.ylabel('Inertia')
plt.title('Elbow Method')
plt.show()
\`\`\`

**步骤5：执行聚类**
\`\`\`python
k = 4  # 根据肘部法则确定
kmeans = KMeans(n_clusters=k, random_state=42)
df['cluster'] = kmeans.fit_predict(X_scaled)
\`\`\`

**步骤6：分析结果**
\`\`\`python
print(df.groupby('cluster')[features].mean())
\`\`\`

### 五、结果解读

聚类结果分析要点：
1. 查看每个簇的特征均值，理解簇的特征
2. 为每个簇命名（如"热销商品"、"滞销商品"等）
3. 分析各簇的业务含义

### 六、注意事项
1. **必须标准化**: 特征量纲差异大会影响聚类结果
2. **随机初始化**: 多次运行取最优结果
3. **K值选择**: 使用肘部法则或轮廓系数
4. **离群值影响**: 异常值会影响质心位置

### 七、业务应用
1. **商品分类**: 按销量、价格等特征分组
2. **客户分群**: 基于行为数据划分客户类型
3. **异常检测**: 识别远离所有簇中心的样本`
  },
  {
    id: 4,
    title: 'RFM模型用户分层',
    stage: 'intermediate',
    description: '使用RFM模型对用户进行价值分层',
    coreKnowledge: ['RFM模型', '用户分群', '评分体系', '用户画像'],
    businessScenario: '精准营销，根据用户价值分层制定不同的营销策略',
    requirements: [
      '加载用户RFM数据',
      '计算RFM指标',
      'RFM评分',
      '用户分层',
      '结果分析',
    ],
    pitfalls: [
      'RFM评分的权重需要结合业务场景',
      '分位数分割点需要定期更新',
      '不同分层的用户需要不同策略'
    ],
    referenceCode: `import pandas as pd
import numpy as np

# 加载数据
df = pd.read_csv('user_rfm.csv')

# RFM计算
# Recency: 最近消费天数（越小越好）
# Frequency: 消费频次（越大越好）
# Monetary: 消费金额（越大越好）

# RFM评分（使用中文列名：最近消费天数, 消费频次, 消费金额）
df['R_score'] = pd.qcut(df['最近消费天数'], 5, labels=[5, 4, 3, 2, 1])
df['F_score'] = pd.qcut(df['消费频次'], 5, labels=[1, 2, 3, 4, 5])
df['M_score'] = pd.qcut(df['消费金额'], 5, labels=[1, 2, 3, 4, 5])

df['R_score'] = df['R_score'].astype(int)
df['F_score'] = df['F_score'].astype(int)
df['M_score'] = df['M_score'].astype(int)

# RFM总分
df['RFM_score'] = df['R_score'] * 100 + df['F_score'] * 10 + df['M_score']

# 用户分层
def segment_user(row):
    if row['R_score'] >= 4 and row['F_score'] >= 4 and row['M_score'] >= 4:
        return '重要价值用户'
    elif row['R_score'] >= 4 and row['F_score'] < 3:
        return '重要发展用户'
    elif row['R_score'] < 3 and row['F_score'] >= 4:
        return '重要保持用户'
    else:
        return '一般用户'

df['segment'] = df.apply(segment_user, axis=1)

print('用户分层统计:')
print(df['segment'].value_counts())`,
    initialCode: `import pandas as pd
import numpy as np

# 加载数据
df = pd.read_csv('user_rfm.csv')

# 开始你的代码...

`,
    datasetName: 'user_rfm',
    tutorial: `## 📚 RFM模型用户分层教学

### 一、任务背景
RFM模型是客户关系管理中常用的用户价值分析方法，通过三个维度评估用户价值：最近消费时间、消费频次和消费金额。

### 二、RFM模型介绍

#### RFM三个维度
- **R (Recency)**: 最近一次消费时间（越近越好）
- **F (Frequency)**: 消费频次（越高越好）
- **M (Monetary)**: 消费金额（越高越好）

#### 用户分层标准
| 用户类型 | 特征 | 策略建议 |
|---------|------|---------|
| 重要价值用户 | R高、F高、M高 | 重点维护，个性化服务 |
| 重要发展用户 | R高、F低、M中 | 提升消费频次 |
| 重要保持用户 | R低、F高、M高 | 唤醒沉睡用户 |
| 一般用户 | R低、F低、M低 | 常规维护或放弃 |

### 三、操作步骤

**步骤1：加载数据**
\`\`\`python
df = pd.read_csv('user_rfm.csv')
\`\`\`

**步骤2：RFM评分**
使用分位数法将每个指标分为5个等级：
\`\`\`python
# R值越小越好，所以标签反过来
df['R_score'] = pd.qcut(df['最近消费天数'], 5, labels=[5, 4, 3, 2, 1])
df['F_score'] = pd.qcut(df['消费频次'], 5, labels=[1, 2, 3, 4, 5])
df['M_score'] = pd.qcut(df['消费金额'], 5, labels=[1, 2, 3, 4, 5])

# 转换为整数
df['R_score'] = df['R_score'].astype(int)
df['F_score'] = df['F_score'].astype(int)
df['M_score'] = df['M_score'].astype(int)
\`\`\`

**步骤3：计算RFM总分**
\`\`\`python
df['RFM_score'] = df['R_score'] * 100 + df['F_score'] * 10 + df['M_score']
\`\`\`

**步骤4：用户分层**
\`\`\`python
def segment_user(row):
    if row['R_score'] >= 4 and row['F_score'] >= 4 and row['M_score'] >= 4:
        return '重要价值用户'
    elif row['R_score'] >= 4 and row['F_score'] < 3:
        return '重要发展用户'
    elif row['R_score'] < 3 and row['F_score'] >= 4:
        return '重要保持用户'
    else:
        return '一般用户'

df['segment'] = df.apply(segment_user, axis=1)
\`\`\`

**步骤5：分析结果**
\`\`\`python
print(df['segment'].value_counts())
\`\`\`

### 四、注意事项
1. **评分标准**: 根据业务特点调整分位数分割
2. **权重调整**: 不同业务场景下RFM的权重不同
3. **定期更新**: 用户行为随时间变化，需要定期重新评分
4. **结合其他指标**: 可结合用户画像等其他信息

### 五、业务应用
1. **精准营销**: 针对不同用户群体制定不同策略
2. **资源分配**: 将资源集中在高价值用户
3. **客户挽留**: 针对即将流失的用户采取挽留措施`
  },
  {
    id: 5,
    title: '线性回归分析',
    datasetName: 'sales_data',
    stage: 'advanced',
    description: '使用线性回归预测销量',
    coreKnowledge: ['线性回归', '特征工程', '模型评估', '预测'],
    businessScenario: '销量预测，根据广告投入、活动等因素预测未来销量',
    requirements: [
      '加载销售数据',
      '探索性数据分析',
      '特征工程',
      '训练线性回归模型',
      '模型评估',
    ],
    pitfalls: [
      '注意多重共线性问题',
      '线性模型对异常值敏感',
      '需要验证数据假设检验'
    ],
    referenceCode: `import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('sales_data.csv')

print('=' * 50)
print('【原始数据概览】')
print('=' * 50)
print(f'数据形状: {df.shape}')
print(f'列名: {list(df.columns)}')
print('\\n前5行:')
print(df.head())
print('\\n统计摘要:')
print(df.describe())

# 特征和目标变量（使用中文列名）
feature_cols = ['广告费', '活动次数', '客单价', '竞品价格']
X = df[feature_cols]
y = df['销量']

print('\\n' + '=' * 50)
print('【特征与目标】')
print('=' * 50)
print(f'特征列: {feature_cols}')
print(f'目标列: 销量')
print(f'样本数: {len(X)}')

# 划分训练集和测试集
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
print(f'\\n训练集: {len(X_train)} 样本')
print(f'测试集: {len(X_test)} 样本')

# 训练线性回归模型
print('\\n' + '=' * 50)
print('【模型训练】')
print('=' * 50)
model = LinearRegression()
model.fit(X_train, y_train)
print('模型训练完成！')

# 预测
y_pred = model.predict(X_test)

# 模型评估
print('\\n' + '=' * 50)
print('【模型评估】')
print('=' * 50)
r2 = r2_score(y_test, y_pred)
rmse = np.sqrt(mean_squared_error(y_test, y_pred))
mae = mean_absolute_error(y_test, y_pred)

print(f'R² Score (决定系数): {r2:.4f}')
print(f'RMSE (均方根误差): {rmse:.2f}')
print(f'MAE (平均绝对误差): {mae:.2f}')

# 系数分析
print('\\n' + '=' * 50)
print('【回归系数分析】')
print('=' * 50)
print(f'截距 (Intercept): {model.intercept_:.4f}')
print('\\n各特征系数:')
for col, coef in zip(feature_cols, model.coef_):
    direction = '正向' if coef > 0 else '负向'
    print(f'  {col}: {coef:.4f} ({direction}影响)')

# 可视化：实际值 vs 预测值
plt.figure(figsize=(10, 6))
plt.scatter(y_test, y_pred, alpha=0.6, edgecolors='k', linewidth=0.5)
plt.plot([y_test.min(), y_test.max()], [y_test.min(), y_test.max()], 'r--', lw=2, label='Perfect Prediction')
plt.xlabel('Actual Sales (实际销量)', fontsize=12)
plt.ylabel('Predicted Sales (预测销量)', fontsize=12)
plt.title('Linear Regression: Actual vs Predicted', fontsize=14)
plt.legend()
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()

# 残差分布图
residuals = y_test - y_pred
plt.figure(figsize=(10, 6))
plt.hist(residuals, bins=30, edgecolor='black', alpha=0.7)
plt.axvline(x=0, color='r', linestyle='--', lw=2)
plt.xlabel('Residuals (残差)', fontsize=12)
plt.ylabel('Frequency (频次)', fontsize=12)
plt.title('Residual Distribution', fontsize=14)
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()

print('\\n✅ 线性回归分析完成！')`,
    initialCode: `import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('sales_data.csv')

print('数据形状:', df.shape)
print('列名:', list(df.columns))
print(df.head())

# 提示：特征用 ['广告费', '活动次数', '客单价', '竞品价格']，目标是 '销量'
`,
    tutorial: `## 📚 线性回归分析教学

### 一、任务背景
线性回归是最基础的预测模型，用于建立自变量和因变量之间的线性关系。本项目将学习如何使用线性回归预测销售数据。

### 二、线性回归原理

线性回归模型的数学表达式：
\[ y = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + ... + \beta_n x_n + \epsilon \]

其中：
- \( y \): 目标变量（销量）
- \( x_i \): 特征变量
- \( \beta_i \): 回归系数
- \( \beta_0 \): 截距
- \( \epsilon \): 误差项

### 三、核心概念

#### 1. 系数解读
回归系数表示在其他变量不变的情况下，该变量每变化1单位对目标的影响。

#### 2. 模型评估指标
- **R²**: 决定系数，衡量模型对数据的拟合程度（0-1）
- **RMSE**: 均方根误差，衡量预测值与实际值的平均偏差
- **MAE**: 平均绝对误差

### 四、操作步骤

**步骤1：加载数据**
\`\`\`python
df = pd.read_csv('sales_data.csv')
\`\`\`

**步骤2：特征和目标变量**
\`\`\`python
X = df[['广告费', '活动次数', '客单价', '竞品价格']]
y = df['销量']
\`\`\`

**步骤3：划分训练集和测试集**
\`\`\`python
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
\`\`\`

**步骤4：训练模型**
\`\`\`python
model = LinearRegression()
model.fit(X_train, y_train)
\`\`\`

**步骤5：预测**
\`\`\`python
y_pred = model.predict(X_test)
\`\`\`

**步骤6：评估模型**
\`\`\`python
print('R2 Score:', r2_score(y_test, y_pred))
print('RMSE:', np.sqrt(mean_squared_error(y_test, y_pred)))
\`\`\`

**步骤7：分析系数**
\`\`\`python
for feature, coef in zip(X.columns, model.coef_):
    print(f'{feature}: {coef}')
\`\`\`

### 五、注意事项
1. **多重共线性**: 特征之间高度相关会影响系数的稳定性
2. **异常值**: 线性模型对异常值敏感，需要提前处理
3. **线性假设**: 需要验证因变量和自变量之间存在线性关系
4. **数据缩放**: 虽然线性回归不需要标准化，但特征缩放有助于系数解读

### 六、业务应用
1. **销量预测**: 根据广告投入等因素预测销量
2. **价格优化**: 分析价格对销量的影响
3. **资源配置**: 优化广告投入分配`
  },
  {
    id: 6,
    title: '随机森林预测',
    datasetName: 'sales_data',
    stage: 'advanced',
    description: '使用随机森林进行销量预测',
    coreKnowledge: ['随机森林', '特征重要性', '模型调优', '预测'],
    businessScenario: '复杂非线性关系的销量预测',
    requirements: [
      '加载销售数据',
      '训练随机森林模型',
      '特征重要性分析',
      '模型评估',
    ],
    pitfalls: [
      '随机森林容易过拟合',
      '需要调整超参数',
      '注意树的数量设置'
    ],
    referenceCode: `import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('sales_data.csv')

print('=' * 50)
print('【随机森林销量预测】')
print('=' * 50)
print(f'数据形状: {df.shape}')

# 特征和目标变量
feature_cols = ['广告费', '活动次数', '客单价', '竞品价格']
X = df[feature_cols]
y = df['销量']

# 划分训练集和测试集
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 训练随机森林模型
print('\\n正在训练随机森林模型...')
model = RandomForestRegressor(n_estimators=100, max_depth=15, random_state=42, n_jobs=-1)
model.fit(X_train, y_train)
print('模型训练完成！')

# 预测
y_pred = model.predict(X_test)

# 模型评估
print('\\n' + '=' * 50)
print('【模型评估】')
print('=' * 50)
r2 = r2_score(y_test, y_pred)
rmse = np.sqrt(mean_squared_error(y_test, y_pred))
mae = mean_absolute_error(y_test, y_pred)

print(f'R² Score: {r2:.4f}')
print(f'RMSE: {rmse:.2f}')
print(f'MAE: {mae:.2f}')

# 特征重要性分析
print('\\n' + '=' * 50)
print('【特征重要性排序】')
print('=' * 50)
importance_df = pd.DataFrame({
    'feature': feature_cols,
    'importance': model.feature_importances_
}).sort_values('importance', ascending=False)

for _, row in importance_df.iterrows():
    bar = '█' * int(row['importance'] * 50)
    print(f'{row["feature"]:10s}: {row["importance"]:.4f} {bar}')

# 可视化特征重要性
plt.figure(figsize=(10, 6))
colors = plt.cm.RdYlGn(importance_df['importance'] / importance_df['importance'].max())
bars = plt.barh(importance_df['feature'], importance_df['importance'], color=colors)
plt.xlabel('Feature Importance', fontsize=12)
plt.ylabel('Features', fontsize=12)
plt.title('Random Forest Feature Importance', fontsize=14)
plt.tight_layout()
plt.show()

# 可视化：实际值 vs 预测值
plt.figure(figsize=(10, 6))
plt.scatter(y_test, y_pred, alpha=0.6, edgecolors='k', linewidth=0.5)
plt.plot([y_test.min(), y_test.max()], [y_test.min(), y_test.max()], 'r--', lw=2)
plt.xlabel('Actual Sales', fontsize=12)
plt.ylabel('Predicted Sales', fontsize=12)
plt.title('Random Forest: Actual vs Predicted', fontsize=14)
plt.grid(True, alpha=0.3)
plt.tight_layout()
plt.show()

print('\\n✅ 随机森林分析完成！')`,
    initialCode: `import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('sales_data.csv')

print('数据形状:', df.shape)
print('列名:', list(df.columns))

# 提示：特征用 ['广告费', '活动次数', '客单价', '竞品价格']，目标是 '销量'
`,
    tutorial: `## 📚 随机森林预测教学

### 一、任务背景
随机森林是一种集成学习算法，由多个决策树组成。它可以处理复杂的非线性关系，是当前最流行的机器学习算法之一。

### 二、随机森林原理

随机森林通过"随机"和"集成"两个核心思想提高模型性能：

1. **随机采样**: 从训练集中随机采样构建每个决策树
2. **特征随机**: 每个节点分裂时随机选择部分特征

预测时：
- 回归任务: 取所有树预测结果的平均值
- 分类任务: 取所有树预测结果的投票

### 三、核心概念

#### 1. n_estimators
决策树的数量，通常越多越好，但计算成本也会增加。

#### 2. max_depth
树的最大深度，用于控制过拟合。

#### 3. 特征重要性
衡量每个特征对预测结果的贡献程度。

### 四、操作步骤

**步骤1：加载数据**
\`\`\`python
df = pd.read_csv('sales_data.csv')
\`\`\`

**步骤2：特征和目标变量**
\`\`\`python
X = df[['广告费', '活动次数', '客单价', '竞品价格']]
y = df['销量']
\`\`\`

**步骤3：划分训练集和测试集**
\`\`\`python
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
\`\`\`

**步骤4：训练模型**
\`\`\`python
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)
\`\`\`

**步骤5：预测**
\`\`\`python
y_pred = model.predict(X_test)
\`\`\`

**步骤6：评估模型**
\`\`\`python
print('R2 Score:', r2_score(y_test, y_pred))
print('RMSE:', np.sqrt(mean_squared_error(y_test, y_pred)))
\`\`\`

**步骤7：分析特征重要性**
\`\`\`python
for feature, importance in zip(X.columns, model.feature_importances_):
    print(f'{feature}: {importance}')
\`\`\`

### 五、注意事项
1. **过拟合**: 随机森林不容易过拟合，但树太多或太深仍可能过拟合
2. **超参数调优**: 使用GridSearchCV或RandomizedSearchCV进行调优
3. **特征重要性**: 随机森林给出的特征重要性是基于所有树的平均

### 六、与线性回归的对比

| 特性 | 线性回归 | 随机森林 |
|------|---------|---------|
| 处理非线性 | 差 | 好 |
| 特征交互 | 差 | 好 |
| 训练速度 | 快 | 较慢 |
| 可解释性 | 好 | 较差 |

### 七、业务应用
1. **销量预测**: 处理复杂的非线性关系
2. **客户流失预测**: 识别影响客户流失的关键因素
3. **需求预测**: 多因素综合预测`
  },
  {
    id: 7,
    title: '时间序列完整分析',
    datasetName: 'time_series_sales',
    stage: 'advanced',
    description: '时间序列数据分析与预测',
    coreKnowledge: ['时间序列', '趋势分析', '季节性分析', '预测'],
    businessScenario: '基于历史销售数据预测未来销量趋势',
    requirements: [
      '加载时间序列数据',
      '时间序列分解',
      '趋势和季节性分析',
      '简单预测模型',
    ],
    pitfalls: [
      '时间序列数据的顺序很重要',
      '注意节假日等特殊事件',
      '预测未来需要考虑多种因素'
    ],
    referenceCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('time_series_sales.csv')

print('=' * 50)
print('【时间序列数据概览】')
print('=' * 50)
print(f'数据形状: {df.shape}')
print(f'列名: {list(df.columns)}')
print('\\n前5行:')
print(df.head())
print('\\n数据类型:')
print(df.dtypes)

# 转换日期列
df['日期'] = pd.to_datetime(df['日期'])
df.set_index('日期', inplace=True)

# 时间序列趋势图
print('\\n' + '=' * 50)
print('【时间序列可视化】')
print('=' * 50)
plt.figure(figsize=(15, 6))
plt.plot(df.index, df['销量'], color='#2E86AB', linewidth=1, alpha=0.8)
plt.title('Daily Sales Time Series', fontsize=14, fontweight='bold')
plt.xlabel('Date', fontsize=12)
plt.ylabel('Sales (销量)', fontsize=12)
plt.grid(True, alpha=0.3)
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()

# 计算移动平均
df['MA7'] = df['销量'].rolling(window=7).mean()
df['MA30'] = df['销量'].rolling(window=30).mean()

plt.figure(figsize=(15, 6))
plt.plot(df.index, df['销量'], label='Daily Sales', alpha=0.4, linewidth=1)
plt.plot(df.index, df['MA7'], label='7-day MA', color='#E74C3C', linewidth=2)
plt.plot(df.index, df['MA30'], label='30-day MA', color='#27AE60', linewidth=2)
plt.title('Sales with Moving Averages', fontsize=14, fontweight='bold')
plt.xlabel('Date', fontsize=12)
plt.ylabel('Sales (销量)', fontsize=12)
plt.legend(fontsize=10)
plt.grid(True, alpha=0.3)
plt.xticks(rotation=45)
plt.tight_layout()
plt.show()

# 时间聚合分析
print('\\n' + '=' * 50)
print('【时间聚合分析】')
print('=' * 50)

# 月度统计
monthly = df['销量'].resample('M').agg(['mean', 'std', 'sum', 'count'])
monthly.columns = ['月均销量', '销量标准差', '月总销量', '天数']
print('\\n月度统计:')
print(monthly.tail(12).round(2))

# 周度统计
weekly = df['销量'].resample('W').agg(['mean', 'sum'])
weekly.columns = ['周均销量', '周总销量']
print('\\n最近5周统计:')
print(weekly.tail(5).round(2))

# 按星期分析
df['星期'] = df.index.dayofweek
weekly_pattern = df.groupby('星期')['销量'].mean()
weekday_names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
print('\\n按星期统计（平均销量）:')
for i, (day, sales) in enumerate(zip(weekday_names, weekly_pattern.values)):
    print(f'  {day}: {sales:.2f}')

# 绘制星期模式
plt.figure(figsize=(10, 5))
bars = plt.bar(weekday_names, weekly_pattern.values, color=['#3498DB' if i < 5 else '#E74C3C' for i in range(7)])
plt.xlabel('Day of Week', fontsize=12)
plt.ylabel('Average Sales', fontsize=12)
plt.title('Weekly Sales Pattern', fontsize=14, fontweight='bold')
for bar, val in zip(bars, weekly_pattern.values):
    plt.text(bar.get_x() + bar.get_width()/2, bar.get_height() + 5, f'{val:.0f}', ha='center', fontsize=10)
plt.tight_layout()
plt.show()

print('\\n✅ 时间序列分析完成！')`,
    initialCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('time_series_sales.csv')

print('数据形状:', df.shape)
print('列名:', list(df.columns))
print(df.head())

# 提示：转换日期后用 set_index 设置日期索引
`,
    tutorial: `## 📚 时间序列分析教学

### 一、任务背景
时间序列数据是按时间顺序排列的数据，常见于销售预测、股票分析、气象预测等领域。本项目将学习时间序列的基本分析方法。

### 二、时间序列组成

一个典型的时间序列通常包含以下成分：

1. **趋势 (Trend)**: 长期增长或下降的趋势
2. **季节性 (Seasonality)**: 周期性重复的模式
3. **周期性 (Cyclic)**: 非固定周期的波动
4. **残差 (Residual)**: 无法解释的随机波动

### 三、核心概念

#### 1. 移动平均
通过计算一段时间窗口内的平均值来平滑数据，揭示趋势。

#### 2. 差分
计算相邻时间点的差值，用于消除趋势。

#### 3. ACF/PACF
自相关函数和偏自相关函数，用于识别时间序列的自相关性。

### 四、操作步骤

**步骤1：加载数据**
\`\`\`python
df = pd.read_csv('time_series_sales.csv')
df['日期'] = pd.to_datetime(df['日期'])
df.set_index('日期', inplace=True)
\`\`\`

**步骤2：绘制时间序列图**
\`\`\`python
plt.figure(figsize=(15, 6))
plt.plot(df.index, df['销量'])
plt.title('Sales Time Series')
plt.xlabel('Date')
plt.ylabel('Sales')
plt.xticks(rotation=45)
plt.show()
\`\`\`

**步骤3：计算移动平均**
\`\`\`python
df['MA7'] = df['销量'].rolling(window=7).mean()  # 7天移动平均
df['MA30'] = df['销量'].rolling(window=30).mean()  # 30天移动平均
\`\`\`

**步骤4：可视化移动平均**
\`\`\`python
plt.figure(figsize=(15, 6))
plt.plot(df.index, df['销量'], label='Original', alpha=0.5)
plt.plot(df.index, df['MA7'], label='7-day MA')
plt.plot(df.index, df['MA30'], label='30-day MA')
plt.legend()
plt.show()
\`\`\`

**步骤5：时间聚合**
\`\`\`python
monthly = df.resample('M')['销量'].mean()  # 月度聚合
weekly = df.resample('W')['销量'].sum()    # 周度聚合
\`\`\`

**步骤6：简单预测**
\`\`\`python
last_month_sales = monthly.iloc[-1]
print(f'上个月销量: {last_month_sales}')
\`\`\`

### 五、注意事项
1. **时间顺序**: 时间序列数据必须按时间顺序排列
2. **缺失值**: 需要处理缺失的时间点
3. **节假日影响**: 需要考虑特殊日期的影响
4. **数据频率**: 需要明确数据的时间频率（日、周、月等）

### 六、进阶方法
1. **ARIMA模型**: 自回归综合移动平均模型
2. **指数平滑**: 对不同时期的数据赋予不同权重
3. **Prophet**: Facebook开发的时间序列预测工具

### 七、业务应用
1. **销量预测**: 根据历史数据预测未来销量
2. **库存管理**: 优化库存水平
3. **资源规划**: 根据预测结果安排资源`
  },
  {
    id: 8,
    title: '综合异常检测',
    datasetName: 'order_data',
    stage: 'practice',
    description: '检测订单数据中的异常值',
    coreKnowledge: ['异常检测', '统计方法', '可视化', '业务解读'],
    businessScenario: '反欺诈检测，识别异常订单',
    requirements: [
      '加载订单数据',
      '探索性分析',
      '多种异常检测方法',
      '结果分析',
    ],
    pitfalls: [
      '异常不一定是坏的，需要结合业务判断',
      '不同特征的异常值检测方法不同',
      '定期更新检测规则'
    ],
    referenceCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('order_data.csv')

print('=' * 50)
print('【订单数据概览】')
print('=' * 50)
print(f'数据形状: {df.shape}')
print(f'列名: {list(df.columns)}')
print('\\n前5行:')
print(df.head())
print('\\n统计摘要:')
print(df.describe())

# ========== 异常检测：订单金额 ==========
print('\\n' + '=' * 50)
print('【订单金额异常检测 (IQR方法)】')
print('=' * 50)

Q1 = df['订单金额'].quantile(0.25)
Q3 = df['订单金额'].quantile(0.75)
IQR = Q3 - Q1
lower = Q1 - 1.5 * IQR
upper = Q3 + 1.5 * IQR

print(f'Q1 (25%分位): {Q1:.2f}')
print(f'Q3 (75%分位): {Q3:.2f}')
print(f'IQR: {IQR:.2f}')
print(f'正常范围: [{lower:.2f}, {upper:.2f}]')

df['金额异常'] = (df['订单金额'] < lower) | (df['订单金额'] > upper)
amount_anomalies = df[df['金额异常']]
print(f'\\n订单金额异常数: {len(amount_anomalies)}')
print(f'异常率: {len(amount_anomalies)/len(df)*100:.2f}%')

if len(amount_anomalies) > 0:
    print('\\n异常订单示例 (高金额):')
    print(amount_anomalies.nlargest(5, '订单金额')[['订单ID', '用户ID', '订单金额', '支付状态']])

# ========== 异常检测：下单频次 ==========
print('\\n' + '=' * 50)
print('【下单频次异常检测】')
print('=' * 50)

Q1_f = df['下单频次'].quantile(0.25)
Q3_f = df['下单频次'].quantile(0.75)
IQR_f = Q3_f - Q1_f
lower_f = Q1_f - 1.5 * IQR_f
upper_f = Q3_f + 1.5 * IQR_f

print(f'Q1: {Q1_f:.0f}, Q3: {Q3_f:.0f}, IQR: {IQR_f:.0f}')
print(f'正常范围: [{lower_f:.0f}, {upper_f:.0f}]')

df['频次异常'] = (df['下单频次'] < lower_f) | (df['下单频次'] > upper_f)
freq_anomalies = df[df['频次异常']]
print(f'\\n下单频次异常数: {len(freq_anomalies)}')

# ========== 综合异常判断 ==========
print('\\n' + '=' * 50)
print('【综合异常检测】')
print('=' * 50)

df['综合异常'] = df['金额异常'] | df['频次异常']
total_anomalies = df[df['综合异常']]

print(f'综合异常订单数: {len(total_anomalies)}')
print(f'综合异常率: {len(total_anomalies)/len(df)*100:.2f}%')

# 按支付状态分析异常
print('\\n各支付状态的异常情况:')
status_anomaly = df.groupby('支付状态').agg({
    '综合异常': ['sum', 'mean'],
    '订单ID': 'count'
}).round(4)
status_anomaly.columns = ['异常订单数', '异常率', '总订单数']
status_anomaly['异常率'] = (status_anomaly['异常率'] * 100).round(2).astype(str) + '%'
print(status_anomaly)

# ========== 可视化 ==========
fig, axes = plt.subplots(1, 2, figsize=(14, 5))

# 箱线图
axes[0].boxplot([df['订单金额']], labels=['Order Amount'])
axes[0].set_title('Order Amount Boxplot', fontsize=12)
axes[0].set_ylabel('Amount')
# 标记异常点
outlier_mask = df['金额异常']
if outlier_mask.any():
    outlier_data = df.loc[outlier_mask, '订单金额']
    axes[0].scatter([1]*len(outlier_data), outlier_data, color='red', s=20, zorder=5, alpha=0.6, label='Outliers')
    axes[0].legend()

# 异常分布饼图
anomaly_counts = df['综合异常'].value_counts()
labels = ['Normal', 'Anomaly']
sizes = [anomaly_counts.get(False, 0), anomaly_counts.get(True, 0)]
colors = ['#2ECC71', '#E74C3C']
explode = (0, 0.1)
axes[1].pie(sizes, explode=explode, labels=labels, colors=colors, autopct='%1.1f%%', shadow=True, startangle=90)
axes[1].set_title('Anomaly Distribution', fontsize=12)

plt.tight_layout()
plt.show()

# ========== 异常订单详情 ==========
print('\\n' + '=' * 50)
print('【综合异常订单详情 (Top 10)】')
print('=' * 50)
print(df[df['综合异常']].head(10)[['订单ID', '用户ID', '订单金额', '下单频次', '支付状态', '收货地址']])

print('\\n✅ 异常检测分析完成！')`,
    initialCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('order_data.csv')

print('数据形状:', df.shape)
print('列名:', list(df.columns))
print(df.head())

# 提示：订单金额列名是'订单金额'，下单频次列名是'下单频次'
`,
    tutorial: `## 📚 综合异常检测教学

### 一、任务背景
异常检测是识别数据中不符合预期模式的数据点的过程。在电商场景中，异常检测常用于反欺诈、质量控制等领域。

### 二、异常检测方法

#### 1. 统计方法
- **IQR方法**: 基于四分位数范围检测异常值
- **Z-score方法**: 基于标准差检测
- **DBSCAN**: 基于密度的聚类方法

#### 2. 机器学习方法
- **孤立森林 (Isolation Forest)**: 专门用于异常检测
- **Autoencoder**: 使用神经网络检测异常
- **One-Class SVM**: 一类支持向量机

### 三、操作步骤

**步骤1：加载数据**
\`\`\`python
df = pd.read_csv('order_data.csv')
\`\`\`

**步骤2：数据探索**
\`\`\`python
print(df.shape)
print(df.head())
print(df.describe())
\`\`\`

**步骤3：IQR方法检测异常**
\`\`\`python
# 计算四分位数
Q1 = df['order_amount'].quantile(0.25)
Q3 = df['order_amount'].quantile(0.75)
IQR = Q3 - Q1

# 计算边界
lower_bound = Q1 - 1.5 * IQR
upper_bound = Q3 + 1.5 * IQR

# 标记异常值
df['amount_anomaly'] = ((df['order_amount'] < lower_bound) | (df['order_amount'] > upper_bound))
\`\`\`

**步骤4：Z-score方法**
\`\`\`python
mean = df['order_amount'].mean()
std = df['order_amount'].std()
z_scores = (df['order_amount'] - mean) / std
df['z_anomaly'] = np.abs(z_scores) > 3  # 3倍标准差
\`\`\`

**步骤5：综合异常判断**
\`\`\`python
df['is_anomaly'] = df['amount_anomaly'] | df['frequency_anomaly']
print('异常率:', df['is_anomaly'].mean())
\`\`\`

### 四、结果分析

异常检测结果分析要点：
1. 统计各类异常的数量和比例
2. 分析异常订单的特征
3. 结合业务判断是否为真实异常

### 五、注意事项
1. **异常不一定是错误**: 高金额订单可能是VIP客户
2. **多种方法结合**: 使用多种方法提高检测准确性
3. **动态阈值**: 根据业务变化定期更新阈值
4. **人工复核**: 重要决策需要人工复核

### 六、业务应用
1. **反欺诈**: 检测异常订单和交易行为
2. **质量控制**: 检测生产过程中的异常
3. **运维监控**: 检测系统运行异常
4. **金融风控**: 检测可疑交易`
  },
  {
    id: 9,
    title: '用户画像系统',
    datasetName: 'user_behavior',
    stage: 'practice',
    description: '构建用户画像综合项目',
    coreKnowledge: ['用户画像', '特征工程', '聚类', '可视化'],
    businessScenario: '深入了解用户，构建用户画像标签体系',
    requirements: [
      '加载用户行为数据',
      '特征工程构建用户标签',
      '用户分群',
      '可视化',
    ],
    pitfalls: [
      '用户标签需要业务支持',
      '定期更新用户画像',
      '注意数据隐私保护'
    ],
    referenceCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('user_behavior.csv')

print('=' * 50)
print('【用户画像构建】')
print('=' * 50)
print(f'数据形状: {df.shape}')
print(f'列名: {list(df.columns)}')

# 缺失值处理
df['性别'] = df['性别'].fillna('未知')
df['地区'] = df['地区'].fillna('未知')
print('\\n缺失值已填充完成')

# ========== 用户标签构建 ==========
print('\\n' + '=' * 50)
print('【构建用户标签】')
print('=' * 50)

# 价值分层标签（按消费金额分4档）
df['价值分层'] = pd.qcut(df['消费金额'], 4, labels=['低价值', '中低价值', '中高价值', '高价值'], duplicates='drop')

# 频次分层标签
df['频次分层'] = pd.qcut(df['消费频次'], 3, labels=['低频', '中频', '高频'], duplicates='drop')

# 活跃度标签（30天内有消费为活跃）
df['是否活跃'] = df['最近消费天数'] <= 30

# 地域标签（已处理缺失值）
df['地域类型'] = df['地区'].apply(lambda x: '一线城市' if x in ['北京', '上海', '广州', '深圳'] else '其他城市')

print('标签构建完成:')
print(f'  - 价值分层: {df["价值分层"].value_counts().to_dict()}')
print(f'  - 频次分层: {df["频次分层"].value_counts().to_dict()}')
print(f'  - 活跃用户: {df["是否活跃"].sum()} ({df["是否活跃"].mean()*100:.1f}%)')

# ========== 用户画像分析 ==========
print('\\n' + '=' * 50)
print('【用户画像分析】')
print('=' * 50)

# 按价值分层统计
profile_by_value = df.groupby('价值分层').agg({
    '消费金额': ['mean', 'sum'],
    '消费频次': 'mean',
    '最近消费天数': 'mean',
    '是否活跃': 'mean',
    '用户ID': 'count'
}).round(2)
profile_by_value.columns = ['平均消费', '总消费', '平均频次', '平均最近天数', '活跃率', '用户数']
profile_by_value['活跃率'] = (profile_by_value['活跃率'] * 100).round(1).astype(str) + '%'
print('\\n按价值分层:')
print(profile_by_value)

# 按性别统计
print('\\n按性别统计:')
gender_stats = df.groupby('性别').agg({
    '消费金额': 'mean',
    '消费频次': 'mean',
    '用户ID': 'count'
}).round(2)
gender_stats.columns = ['平均消费', '平均频次', '用户数']
print(gender_stats)

# 按地域统计
print('\\n按地域统计:')
region_stats = df.groupby('地域类型').agg({
    '消费金额': 'mean',
    '消费频次': 'mean',
    '用户ID': 'count'
}).round(2)
region_stats.columns = ['平均消费', '平均频次', '用户数']
print(region_stats)

# ========== 可视化 ==========
fig, axes = plt.subplots(2, 2, figsize=(14, 10))

# 价值分层分布
value_counts = df['价值分层'].value_counts()
colors = ['#E74C3C', '#F39C12', '#27AE60', '#2ECC71']
axes[0, 0].pie(value_counts.values, labels=value_counts.index, autopct='%1.1f%%', colors=colors)
axes[0, 0].set_title('User Value Distribution', fontsize=12)

# 地区分布
region_counts = df['地域类型'].value_counts()
axes[0, 1].bar(region_counts.index, region_counts.values, color=['#3498DB', '#95A5A6'])
axes[0, 1].set_title('Region Distribution', fontsize=12)
axes[0, 1].set_ylabel('User Count')

# 活跃度分布
active_counts = df['是否活跃'].value_counts()
labels = ['Active', 'Inactive']
values = [active_counts.get(True, 0), active_counts.get(False, 0)]
axes[1, 0].pie(values, labels=labels, autopct='%1.1f%%', colors=['#2ECC71', '#E74C3C'])
axes[1, 0].set_title('User Activity', fontsize=12)

# 消费金额分布
axes[1, 1].hist(df['消费金额'], bins=30, edgecolor='black', alpha=0.7, color='#3498DB')
axes[1, 1].set_title('Consumption Amount Distribution', fontsize=12)
axes[1, 1].set_xlabel('Amount')
axes[1, 1].set_ylabel('Frequency')

plt.tight_layout()
plt.show()

# ========== 综合标签组合 ==========
print('\\n' + '=' * 50)
print('【综合标签组合分析】')
print('=' * 50)
cross_analysis = df.groupby(['价值分层', '是否活跃']).agg({
    '用户ID': 'count'
}).unstack(fill_value=0)
cross_analysis.columns = ['非活跃', '活跃']
cross_analysis['总用户'] = cross_analysis.sum(axis=1)
cross_analysis['活跃占比'] = (cross_analysis['活跃'] / cross_analysis['总用户'] * 100).round(1).astype(str) + '%'
print(cross_analysis)

print('\\n✅ 用户画像分析完成！')`,
    initialCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('user_behavior.csv')

print('数据形状:', df.shape)
print('列名:', list(df.columns))
print(df.head())

# 提示：用 pd.qcut 对消费金额和消费频次进行分层
`,
    tutorial: `## 📚 用户画像系统教学

### 一、任务背景
用户画像是根据用户的行为、属性等信息构建的用户特征标签体系，用于深入了解用户需求和行为模式。

### 二、用户画像标签体系

#### 1. 基础属性标签
- 人口统计学特征：年龄、性别、地域
- 设备特征：手机类型、操作系统

#### 2. 行为属性标签
- 消费行为：消费金额、消费频次、消费偏好
- 互动行为：浏览时长、点击频率、页面停留时间

#### 3. 价值属性标签
- RFM价值分层
- 用户生命周期阶段

### 三、操作步骤

**步骤1：加载数据**
\`\`\`python
df = pd.read_csv('user_behavior.csv')
\`\`\`

**步骤2：构建用户标签**

**价值标签：**
\`\`\`python
df['value_segment'] = pd.qcut(df['消费金额'], 4, 
                            labels=['低价值', '中低价值', '中高价值', '高价值'])
\`\`\`

**频次标签：**
\`\`\`python
df['frequency_segment'] = pd.qcut(df['消费频次'], 3, 
                                labels=['低频', '中频', '高频'])
\`\`\`

**活跃度标签：**
\`\`\`python
df['is_active'] = df['最近消费天数'] <= 30
\`\`\`

**步骤3：构建用户画像**
\`\`\`python
user_profile = df.groupby('value_segment').agg({
    '消费金额': 'mean',
    '消费频次': 'mean',
    '最近消费天数': 'mean',
    'is_active': 'mean',
    'user_id': 'count'
}).round(2)
\`\`\`

**步骤4：分析画像**
\`\`\`python
print(user_profile)
\`\`\`

### 四、用户画像应用场景

1. **精准营销**: 根据用户画像推送个性化内容
2. **产品推荐**: 基于用户偏好推荐产品
3. **客户服务**: 提供个性化服务体验
4. **运营策略**: 制定差异化运营策略

### 五、注意事项
1. **标签体系设计**: 需要结合业务目标设计标签
2. **数据质量**: 确保数据的准确性和完整性
3. **隐私保护**: 遵守数据隐私法规
4. **定期更新**: 用户画像需要定期更新

### 六、进阶应用
1. **用户细分**: 使用聚类算法进行用户分群
2. **用户生命周期管理**: 追踪用户在生命周期中的变化
3. **个性化推荐**: 基于画像构建推荐系统`
  },
  {
    id: 10,
    title: '销售预测综合项目',
    datasetName: 'sales_data',
    stage: 'practice',
    description: '综合运用所学知识完成销售预测',
    coreKnowledge: ['数据预处理', '特征工程', '模型选择', '预测'],
    businessScenario: '完整的销售预测项目实战',
    requirements: [
      '数据加载与预处理',
      '特征工程',
      '多个模型对比',
      '模型选择与调优',
    ],
    pitfalls: [
      '不要过度拟合',
      '特征工程比模型更重要',
      '持续监控模型性能'
    ],
    referenceCode: `import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('sales_data.csv')

print('=' * 50)
print('【销售预测综合项目】')
print('=' * 50)
print(f'数据形状: {df.shape}')

# ========== 特征工程 ==========
print('\\n' + '=' * 50)
print('【特征工程】')
print('=' * 50)

# 转换日期列
df['日期'] = pd.to_datetime(df['日期'])

# 时间特征
df['月份'] = df['日期'].dt.month
df['星期'] = df['日期'].dt.dayofweek
df['是否周末'] = df['星期'].isin([5, 6]).astype(int)

# 派生特征
df['价格差'] = df['客单价'] - df['竞品价格']
df['每活动广告费'] = df['广告费'] / (df['活动次数'] + 1)

print('新增特征: 月份, 星期, 是否周末, 价格差, 每活动广告费')
print(f'\\n特征总数: 6')

# ========== 特征和目标 ==========
feature_cols = ['广告费', '活动次数', '客单价', '竞品价格', '月份', '星期']
X = df[feature_cols]
y = df['销量']

# ========== 数据划分 ==========
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
print(f'\\n训练集: {len(X_train)} 样本')
print(f'测试集: {len(X_test)} 样本')

# ========== 模型1: 线性回归 ==========
print('\\n' + '=' * 50)
print('【模型1: 线性回归】')
print('=' * 50)
lr_model = LinearRegression()
lr_model.fit(X_train, y_train)
lr_pred = lr_model.predict(X_test)
lr_r2 = r2_score(y_test, lr_pred)
lr_rmse = np.sqrt(mean_squared_error(y_test, lr_pred))
print(f'R² Score: {lr_r2:.4f}')
print(f'RMSE: {lr_rmse:.2f}')

# ========== 模型2: 随机森林 ==========
print('\\n' + '=' * 50)
print('【模型2: 随机森林】')
print('=' * 50)
rf_model = RandomForestRegressor(n_estimators=100, max_depth=15, random_state=42, n_jobs=-1)
rf_model.fit(X_train, y_train)
rf_pred = rf_model.predict(X_test)
rf_r2 = r2_score(y_test, rf_pred)
rf_rmse = np.sqrt(mean_squared_error(y_test, rf_pred))
print(f'R² Score: {rf_r2:.4f}')
print(f'RMSE: {rf_rmse:.2f}')

# ========== 模型对比 ==========
print('\\n' + '=' * 50)
print('【模型对比】')
print('=' * 50)
print(f'{'模型':<20} {'R²':>10} {'RMSE':>10}')
print('-' * 40)
print(f'{'线性回归':<20} {lr_r2:>10.4f} {lr_rmse:>10.2f}')
print(f'{'随机森林':<20} {rf_r2:>10.4f} {rf_rmse:>10.2f}')

best_model_name = '随机森林' if rf_r2 > lr_r2 else '线性回归'
best_r2 = max(rf_r2, lr_r2)
print(f'\\n🏆 最佳模型: {best_model_name} (R²={best_r2:.4f})')

# ========== 特征重要性 ==========
print('\\n' + '=' * 50)
print('【随机森林特征重要性】')
print('=' * 50)
importance_df = pd.DataFrame({
    'feature': feature_cols,
    'importance': rf_model.feature_importances_
}).sort_values('importance', ascending=False)

for _, row in importance_df.iterrows():
    bar = '█' * int(row['importance'] * 50)
    print(f'{row["feature"]:10s}: {row["importance"]:.4f} {bar}')

# ========== 可视化 ==========
fig, axes = plt.subplots(2, 2, figsize=(14, 10))

# 特征重要性
axes[0, 0].barh(importance_df['feature'], importance_df['importance'], color='#3498DB')
axes[0, 0].set_title('Feature Importance', fontsize=12)
axes[0, 0].set_xlabel('Importance')

# 实际 vs 预测（随机森林）
axes[0, 1].scatter(y_test, rf_pred, alpha=0.6, edgecolors='k', linewidth=0.5)
axes[0, 1].plot([y_test.min(), y_test.max()], [y_test.min(), y_test.max()], 'r--', lw=2)
axes[0, 1].set_xlabel('Actual Sales')
axes[0, 1].set_ylabel('Predicted Sales')
axes[0, 1].set_title(f'Random Forest: R²={rf_r2:.4f}', fontsize=12)

# 模型对比
models = ['Linear Regression', 'Random Forest']
r2_scores = [lr_r2, rf_r2]
colors = ['#3498DB', '#E74C3C']
bars = axes[1, 0].bar(models, r2_scores, color=colors)
axes[1, 0].set_ylabel('R² Score')
axes[1, 0].set_title('Model Comparison (R²)', fontsize=12)
axes[1, 0].set_ylim(0, 1)
for bar, score in zip(bars, r2_scores):
    axes[1, 0].text(bar.get_x() + bar.get_width()/2, bar.get_height() + 0.02, f'{score:.4f}', ha='center', fontsize=11)

# 残差分布
residuals = y_test - rf_pred
axes[1, 1].hist(residuals, bins=30, edgecolor='black', alpha=0.7, color='#2ECC71')
axes[1, 1].axvline(x=0, color='r', linestyle='--', lw=2)
axes[1, 1].set_xlabel('Residual')
axes[1, 1].set_ylabel('Frequency')
axes[1, 1].set_title('Residual Distribution (Random Forest)', fontsize=12)

plt.tight_layout()
plt.show()

print('\\n✅ 销售预测综合分析完成！')`,
    initialCode: `import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_squared_error, r2_score
import matplotlib.pyplot as plt

# 加载数据（使用正确的中文列名）
df = pd.read_csv('sales_data.csv')

print('数据形状:', df.shape)
print('列名:', list(df.columns))
print(df.head())

# 提示：目标是'销量'，特征用 ['广告费', '活动次数', '客单价', '竞品价格']
`,
    tutorial: `## 📚 销售预测综合项目教学

### 一、任务背景
本项目是一个综合性实战项目，需要综合运用数据预处理、特征工程、模型选择等技能来完成销售预测任务。

### 二、项目流程

一个完整的机器学习项目通常包括以下步骤：

1. **问题定义** → 明确业务目标
2. **数据收集** → 获取相关数据
3. **数据预处理** → 清洗和转换数据
4. **特征工程** → 提取和构造特征
5. **模型选择** → 选择合适的模型
6. **模型训练** → 训练和调优模型
7. **模型评估** → 评估模型性能
8. **部署监控** → 部署并监控模型

### 三、操作步骤

**步骤1：加载数据**
\`\`\`python
df = pd.read_csv('sales_data.csv')
\`\`\`

**步骤2：数据探索**
\`\`\`python
print(df.head())
print(df.describe())
print(df.info())
\`\`\`

**步骤3：特征工程**

**时间特征：**
\`\`\`python
df['date'] = pd.to_datetime(df['date'])
df['month'] = df['date'].dt.month
df['day_of_week'] = df['date'].dt.dayofweek
df['is_weekend'] = df['day_of_week'].isin([5, 6])
\`\`\`

**衍生特征：**
\`\`\`python
df['price_diff'] = df['客单价'] - df['竞品价格']
df['advertising_per_activity'] = df['广告费'] / (df['活动次数'] + 1)
\`\`\`

**步骤4：划分数据**
\`\`\`python
X = df[['广告费', '活动次数', '客单价', '竞品价格', 'month', 'day_of_week']]
y = df['销量']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
\`\`\`

**步骤5：模型训练**
\`\`\`python
model = RandomForestRegressor(n_estimators=200, max_depth=10, random_state=42)
model.fit(X_train, y_train)
\`\`\`

**步骤6：模型评估**
\`\`\`python
y_pred = model.predict(X_test)
print('R2 Score:', r2_score(y_test, y_pred))
print('RMSE:', np.sqrt(mean_squared_error(y_test, y_pred)))
\`\`\`

### 四、模型对比

尝试不同模型并对比效果：
- 线性回归
- 随机森林
- XGBoost
- LightGBM

### 五、模型调优方法

1. **网格搜索 (GridSearchCV)**
2. **随机搜索 (RandomizedSearchCV)**
3. **贝叶斯优化**

### 六、注意事项
1. **特征工程**: 好的特征比好的模型更重要
2. **过拟合**: 使用验证集和正则化防止过拟合
3. **模型解释**: 理解模型的预测逻辑
4. **持续监控**: 模型性能会随时间衰减

### 七、项目总结

通过本项目，你将学会：
1. 如何完成一个完整的机器学习项目
2. 如何进行特征工程
3. 如何选择和调优模型
4. 如何评估模型性能`
  }
];
