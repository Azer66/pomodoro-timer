# 番茄时钟 - 技术架构文档

## 1. 项目架构

```
┌─────────────────────────────────────┐
│            UI Layer                 │
│  (Components + TailwindCSS)         │
├─────────────────────────────────────┤
│          State Management            │
│      (React useState/Reducer)       │
├─────────────────────────────────────┤
│          Business Logic              │
│     (Timer Engine + Audio)          │
└─────────────────────────────────────┘
```

## 2. 技术栈

- **框架**：React 18 + Vite
- **样式**：TailwindCSS 3
- **构建**：vite-init

## 3. 核心模块

### 3.1 TimerEngine

```typescript
interface TimerState {
  mode: 'focus' | 'shortBreak' | 'longBreak';
  timeLeft: number;      // 秒
  isRunning: boolean;
  pomodoroCount: number;
}

interface TimerConfig {
  focusDuration: number;      // 默认25分钟
  shortBreakDuration: number; // 默认5分钟
  longBreakDuration: number;  // 默认15分钟
  longBreakInterval: number;  // 默认4个番茄
}
```

### 3.2 AudioManager

- 使用 Web Audio API 生成纯音调
- 专注结束：低频提示音
- 休息结束：高频提示音

## 4. 组件结构

| 组件 | 职责 |
|------|------|
| App | 根组件，状态管理 |
| TimerRing | 圆形进度环 SVG |
| TimerDisplay | 时间数字显示 |
| Controls | 开始/暂停/重置按钮 |
| PomodoroCounter | 番茄计数显示 |
| Settings | 设置面板 |

## 5. 状态流转

```mermaid
stateDiagram-v2
    [*] --> Focus: 开始
    Focus --> Paused: 暂停
    Paused --> Focus: 继续
    Focus --> ShortBreak: 专注完成
    Focus --> LongBreak: 第4个番茄完成
    ShortBreak --> Focus: 休息结束
    LongBreak --> Focus: 休息结束
    ShortBreak --> Paused: 暂停
    LongBreak --> Paused: 暂停
```
