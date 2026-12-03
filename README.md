# ComfyUI-Manager-CN

ComfyUI-Manager 的中文界面覆盖包（非入侵式），思路与 `ComfyUI-DaSiWa-Nodes-CN` 一致：
**不修改 ComfyUI-Manager 本体**，只注册一个前端脚本，在它的 DOM 上把英文文案替换成中文。

对着 ComfyUI-Manager 3.39 的源码逐条核对过文案，当前词表 304 条 + 50 条正则规则。

## 覆盖范围

- 主菜单：更新 ComfyUI / 切换版本 / 重启 / 停止 / 全部更新 / 自定义节点管理器 / 模型管理器 / 快照管理器 / 组件管理器 / 节点修复 / 节点使用分析 / 安装缺失节点 / 通过 Git 网址安装 / 安装 PIP 包 / 分享 等
- **重启 / 停止按钮**：管理器用 `restart_stop_button.innerText == 'Restart'` 判断点击行为，直接汉化会让“重启”退化成“停止队列”。本插件给该按钮装了一层实例级 `innerText` 兼容层：读到的永远是英文（`Restart` / `Stop`），显示的是中文（重启 / 停止）。
- 自定义节点管理器：筛选条件、状态标签（已安装 / 未安装 / 已导入失败 / 在工作流中 / 收藏 / 全部）、表格列头（标题 / 作者 / 版本 / 节点 / 最后更新 / 操作 / 描述 / ID）、操作按钮（安装 / 卸载 / 更新 / 重装 / 启用 / 禁用 / 切换版本 / 尝试修复 …）、冲突提示与计数（`N conflict` → `N 个冲突`）
- 模型管理器：外部模型列表、下载 / 保存路径 / 大小等列头、`Selected N models` 选中条、刷新提示
- 快照管理器：保存快照 / 还原 / 删除 / 日期时间 列头、`Restore snapshot failed: X` 等错误
- 组件构建器：作者模式、字段标签、版本校验提示、`Components:` 多行确认消息
- **分享面板**（Copus / OpenArt / YouML / ComfyUI Matrix / ComfyWorkflows）：标题、描述、积分、API 密钥 / 令牌、内容分级、缩略图、分享成功与失败提示
- 提示与确认框：重启提示、卸载 / 重装确认、安装失败、队列状态（`All node pack tasks in the queue have been completed. x/y`）、任务进度、ComfyUI 版本过旧、安全级别限制说明
- 设置项说明：预览方式设置、节点包可见性、分享按钮行为等
- 属性文案：`placeholder` / `title` / `tooltip` / `aria-label` / `action` / `data-tooltip`（已复制 / 已添加到工作流 / 切换可见性 等）

## 实现方式

```
ComfyUI-Manager-CN/
├── __init__.py          # 只声明 WEB_DIRECTORY，无节点
└── js/
    └── manager_cn.js    # 词表 + 规则 + MutationObserver + 2s 兜底扫描
```

三层翻译管线，顺序固定：

1. **精确词表**：`GLOBAL`（长句、消息、Toast、分享面板，全局生效）+ `SCOPED`（`Install` / `Update` / `Refresh` 这类短词，只在管理器容器内生效，避免误伤 ComfyUI 原生界面）。
2. **正则规则**：`RULES`，处理带变量的句子，例如
   `Are you sure uninstall X?` → `确定要卸载 X 吗？`、`'X' Upgrade (V1.0 -> V2.0)` → `“X”升级（V1.0 → V2.0）`、`Restore snapshot failed: X / Y` → `还原快照失败：X / Y`。
3. **按行回退**：管理器有把多行拼成一条消息的习惯（`'Components:\n' + ... + '\nWill you load components?\n'`），整串没命中时按行再翻一次，同时保留首尾空白，避免破坏排版。

作用域判定：`SCOPE_SEL` 覆盖管理器所有弹层根节点（`#cm-manager-dialog`、`#cn-manager-dialog`、`#cmm-manager-dialog`、`#snapshot-manager-dialog`、`#comfyui-share-container` 及各 share-dialog class）；`POPUP_SEL` 覆盖 `.comfy-modal` / `.comfy-toast` / `.p-toast-message`，其中非管理器的 ComfyUI 原生对话框只走 `GLOBAL`，不会套用短词。

- 不监听 `characterData`，自己写入的中文不会再触发翻译，不会死循环。
- 按钮点击识别依赖 `class` + `group` / `mode` 属性（`getButton()` 里读的 `label` 只用于消息文案），所以汉化按钮文字是安全的。

## 对话框外壳补丁

ComfyUI-Manager 3.39 起，四个管理器对话框改用 PrimeVue 的 `div.p-dialog` / `.p-dialog-header` / `.p-dialog-content` 结构，而 ComfyUI 目前使用的前端（`comfyui-frontend-package` 1.59.15）是 PrimeVue 的 unstyled 模式，随包 CSS 里**没有任何 `.p-dialog` 规则**，对话框主体因此没有背景色、边框和内边距——表现为整个面板透明、画布点阵直接透出来，标题也没有底条。

这与汉化无关（汉化只改文本和 `title` / `placeholder` 等属性，不碰 `class` 和 `style`），纯属管理器新结构与当前前端不匹配。本插件在启动时向 `<head>` 注入一段 `id="cn-manager-frame-fix"` 的样式，只作用于：

`#cm-manager-dialog`、`#cn-manager-dialog`、`#cmm-manager-dialog`、`#snapshot-manager-dialog`

补回背景（`--comfy-menu-bg`）、边框（`--border`）、圆角、阴影、`max-height: 88vh`，以及头部 flex 布局、标题字号、内容区留白、右上角关闭按钮的尺寸与悬浮色。颜色全部走前端主题变量，换主题时会跟着变。

**版式钉死**：管理器自己只有一条 `#cm-manager-dialog { width: 1000px; height: auto; }` 撑着对话框尺寸，前端缺 `.p-dialog` 样式时，这条声明一旦被外层 flex 容器拉伸或内容区被算成 0 高，整个面板会塌成一条十几像素高的横条（实测 2552×28，内容全部溢出）。因此上面的注入对四个 id 一并加上 `width: 1000px`、`max-width: 96vw`、`height: auto`、`max-height: 88vh`、`flex: 0 0 auto`、`box-sizing: border-box`、`overflow: hidden`，并让 `.p-dialog-content` 回到 `display: block; flex: 1 1 auto; min-height: 0; overflow: auto`。实测对话框 1000×509（头部 45、内容 462），三列布局正常。

注意选择器要按 id 逐个展开：`#a, #b, #c .p-dialog-header` 这种写法只有最后一个 id 吃到后代规则（管理器本体的 CSS 就有这个问题，导致除 snapshot 外的对话框头部样式全部落空）。

如果哪天官方前端补上了 `.p-dialog` 样式，这段注入也只是重复声明同样的语义（不会破坏布局），无需移除；想彻底交给前端，删掉 `ensureFrameStyle()` 的调用即可。

## 安装 / 卸载

- 安装：把整个 `ComfyUI-Manager-CN` 目录放到 `ComfyUI/custom_nodes/`，重启 ComfyUI 并刷新浏览器。
- 卸载：删除该目录（或改名加 `.disabled`），重启即恢复英文。
- 不需要安装任何 Python 依赖，也不会联网。

## 已知限制

1. **升级 ComfyUI-Manager 后**新增的英文文案不会自动翻译——补词表即可（`js/manager_cn.js` 顶部 `GLOBAL` / `SCOPED` / `RULES`）。
2. 只翻译**界面文字**，不翻译节点包名、作者名、模型文件名、节点类型名等数据内容；`Copus.io` / `OpenArt.ai` / `YouML.com` / `ComfyWorkflows.com` 等品牌名保留原文。
3. 时间显示（`a minute ago`、`2 hours ago` 这类由 `getTimeAgo()` 拼出来的字符串）只翻译了固定部分，复数拼接的 `N unit(s) ago` 保留英文。
4. 与其它“全局汉化”插件可能对同一批通用词（如 `Close` / `Cancel`）有重叠，先加载者生效，不会重复翻译。
5. 若界面出现半中半英，多半是管理器用 `innerHTML` 重建了节点：等 2 秒兜底扫描或重新打开对话框即可；仍不生效就把该句加进词表。
