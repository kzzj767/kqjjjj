## 1. 架构设计
```mermaid
graph TB
  subgraph "前端层"
    A[React App]
    B[React Router]
    C[Zustand Store]
    D[Tailwind CSS]
    E[Monaco Editor]
    F[Pyodide]
  end
  
  subgraph "数据层"
    G[Local Storage]
    H[Session Storage]
  end
  
  subgraph "外部服务"
    I[Font Awesome]
    J[Google Fonts]
  end
  
  A --> B
  A --> C
  A --> D
  A --> E
  A --> F
  C --> G
  C --> H
  A --> I
  A --> J
```

## 2. 技术说明
- **前端**：React@18 + TypeScript + Tailwind CSS@3 + Vite
- **初始化工具**：vite-init
- **状态管理**：Zustand
- **路由**：React Router DOM
- **代码编辑器**：Monaco Editor (@monaco-editor/react)
- **Python运行环境**：Pyodide
- **用户数据存储**：Local Storage (无后端)
- **UI库**：Lucide React 图标

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 首页 |
| /learning-path | 学习路径 |
| /project/:id | 项目详情页 |
| /profile | 个人中心 |
| /login | 登录 |
| /register | 注册 |
| /settings | 设置 |

## 4. 数据模型
### 4.1 数据结构定义
```typescript
interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  createdAt: string;
}

interface Project {
  id: number;
  title: string;
  stage: 'basic' | 'intermediate' | 'advanced' | 'practice';
  description: string;
  coreKnowledge: string[];
  businessScenario: string;
  requirements: string[];
  pitfalls: string[];
  referenceCode: string;
  initialCode: string;
  datasetName: string;
}

interface Progress {
  projectId: number;
  completed: boolean;
  completedAt?: string;
  attempts: number;
}

interface UserState {
  user: User | null;
  progress: Progress[];
  theme: 'dark' | 'light';
}
```

### 4.2 项目数据（10个项目）
```typescript
const projects: Project[] = [
  {
    id: 1,
    title: '数据预处理高阶版',
    stage: 'basic',
    datasetName: 'user_behavior'
  },
  {
    id: 2,
    title: '购物车关联规则挖掘',
    stage: 'basic',
    datasetName: 'cart_data'
  },
  {
    id: 3,
    title: 'KMeans聚类分析实战',
    stage: 'intermediate',
    datasetName: 'goods_data'
  },
  {
    id: 4,
    title: 'RFM模型用户分层',
    stage: 'intermediate',
    datasetName: 'user_rfm'
  },
  {
    id: 5,
    title: '线性回归分析',
    stage: 'advanced',
    datasetName: 'sales_data'
  },
  {
    id: 6,
    title: '随机森林预测',
    stage: 'advanced',
    datasetName: 'sales_data'
  },
  {
    id: 7,
    title: '时间序列完整分析',
    stage: 'advanced',
    datasetName: 'time_series_sales'
  },
  {
    id: 8,
    title: '综合异常检测',
    stage: 'practice',
    datasetName: 'order_data'
  },
  {
    id: 9,
    title: '用户画像系统',
    stage: 'practice',
    datasetName: 'user_behavior'
  },
  {
    id: 10,
    title: '销售预测综合项目',
    stage: 'practice',
    datasetName: 'sales_data'
  }
];
```

## 5. 文件结构
```
/workspace
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   ├── Project/
│   │   ├── LearningPath/
│   │   └── Auth/
│   ├── pages/
│   ├── hooks/
│   ├── store/
│   ├── utils/
│   ├── constants/
│   └── types/
├── public/
└── package.json
```
