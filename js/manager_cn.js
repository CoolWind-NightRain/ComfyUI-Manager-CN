import { app } from "../../scripts/app.js";

/*
 * ComfyUI-Manager 中文覆盖层（非入侵式）
 * ---------------------------------------------------------------
 * 不修改 ComfyUI-Manager 本体，只在其 DOM 上做文字替换：
 *   - 管理器对话框 / 菜单 / 表格 / 提示条：按“管理器容器”作用域翻译（GLOBAL + SCOPED）；
 *   - 长句提示、确认框、消息框、Toast、分享面板：全局精确匹配（GLOBAL）；
 *   - 动态文案（版本号、数量、路径等）：正则规则（RULES）；
 *   - 多行合成消息：整串未命中时按行拆分再翻译；
 *   - placeholder / title / tooltip / aria-label / action 属性同步翻译。
 * 删除本目录即可恢复英文。
 */

// ────────────────────────────────────────────────────────────────
// 全局精确匹配：消息框 / 确认框 / Toast / 分享面板（不易与其它界面冲突）
// ────────────────────────────────────────────────────────────────
const GLOBAL = {
	"Manager": "管理器",
	"ComfyUI Manager": "ComfyUI 管理器",
	"ComfyUI-Manager": "ComfyUI 管理器",
	"Confirm": "确认",
	"Cancel": "取消",
	"Close": "关闭",
	"Share": "分享",
	"RESTART": "重启",
	"ComfyUI.": "ComfyUI。",

	// —— 确认与提示 ——
	"Are you sure you'd like to reboot the server?": "确定要重启服务器吗？",
	"Please enter the URL of the Git repository to install": "请输入要安装的 Git 仓库网址",
	"This action is not allowed with this security level configuration.": "当前安全等级配置不允许此操作。",
	"Unknown Error": "未知错误",
	"The information is not available.": "暂无可用信息。",
	"To apply the installed/updated/disabled/enabled custom node, please restart ComfyUI. And refresh browser.": "安装/更新/禁用/启用自定义节点后，需要重启 ComfyUI 并刷新浏览器才能生效。",
	"To apply the changes to the node pack's installation status, you need to refresh the browser. Would you like to refresh?": "节点包安装状态已改变，需要刷新浏览器才能生效。要现在刷新吗？",
	"To apply the installed model, please click the 'Refresh' button.": "安装模型后，请点击“刷新”按钮使其生效。",
	"Remaining tasks will stop after completing the current task.": "剩余任务会在当前任务完成后停止。",
	"Another task is already in progress. Please stop the ongoing task first.": "已有任务正在进行，请先停止当前任务。",
	"ComfyUI is outdated. New style menu based features are disabled.": "ComfyUI 版本过旧，基于新菜单的功能已禁用。",
	"ComfyUI is outdated, so some built-in nodes cannot be used.": "ComfyUI 版本过旧，部分内置节点无法使用。",
	"Please enumerate the pip packages to be installed.": "请列出要安装的 PIP 包。",
	"Node prefix cannot be empty": "节点前缀不能为空",
	"Node name cannot be empty": "节点名不能为空",
	"Components:": "组件：",
	"Will you load components?": "要加载这些组件吗？",
	"Will you save components?": "要保存这些组件吗？",
	"(cancel=load without save)": "（取消 = 仅加载不保存）",
	"[Installation Errors]": "[安装错误]",
	"Installation Error:": "安装错误：",
	"This author has been active for more than six months in GitHub": "该作者已在 GitHub 活跃超过六个月",
	"-= [ComfyUI Manager] extension installation request =-": "-= [ComfyUI 管理器] 扩展安装请求 =-",
	"However, the extension is currently disabled. Would you like to enable it and reboot?": "不过，该扩展当前处于禁用状态。要启用它并重启吗？",
	"However, it seems that the extension is in an import-fail state or is not compatible with the current version. Please address this issue.": "不过，该扩展似乎处于导入失败状态，或与当前版本不兼容，请先解决该问题。",
	"Would you like to install it and reboot?": "要安装它并重启吗？",
	"Would you like to install it and reboot? ": "要安装它并重启吗？",

	// —— ComfyUI 更新相关消息 ——
	"To apply the updates, you need to ": "要应用这些更新，需要",
	"To apply the installed custom node, please ": "要应用已安装的自定义节点，请",
	"PIP package installation is processed.": "PIP 包安装已开始处理。",
	"To apply the pip packages, please click the ": "要应用这些 PIP 包，请点击",
	" button in ComfyUI.": "按钮以重启 ComfyUI。",
	"Wait...": "请稍候...",
	"none selected": "未选择",
	"(none selected)": "(未选择)",
	"See terminal log.": "请查看终端日志。",
	"ComfyUI is already up to date.": "ComfyUI 已是最新版本。",
	"You are already up to date.": "已是最新版本。",
	"ComfyUI has been updated to the latest nightly version.": "ComfyUI 已更新到最新的每夜版。",
	"Failed to update ComfyUI.": "更新 ComfyUI 失败。",
	"The following custom nodes have been updated:": "以下自定义节点已更新：",
	"The update for the following custom nodes have failed:": "以下自定义节点的更新失败：",
	"ComfyUI version is outdated.": "ComfyUI 版本过旧。",
	"Please update ComfyUI to use Manager normally.": "请更新 ComfyUI 以正常使用管理器。",
	"ComfyUI version is outdated. Please update ComfyUI to use Manager normally.": "ComfyUI 版本过旧，请更新 ComfyUI 以正常使用管理器。",
	"Please restart the ComfyUI to apply the changes.": "请重启 ComfyUI 以应用更改。",
	"Refresh Required": "需要刷新",
	"No Results": "无结果",
	"N/A": "暂无",
	"(INVALID)": "（无效）",
	"ComfyUI Components": "ComfyUI 组件",
	"Invalid PIP package enumeration: ": "无效的 PIP 包列表：",
	"Invalid Git url ": "无效的 Git 网址：",

	// —— 设置项说明 ——
	"This feature is now provided natively by ComfyUI.": "该功能已由 ComfyUI 原生提供。",
	"This feature is now provided natively by ComfyUI. Please use 'Settings > Execution > Live preview method' instead.": "该功能已由 ComfyUI 原生提供，请改用“设置 > 执行 > 实时预览方式”。",
	"Please use 'Settings > Execution > Live preview method' instead.": "请改用“设置 > 执行 > 实时预览方式”。",
	"Preview method setting (disabled - managed by ComfyUI). Use Settings > Execution > Live preview method instead.": "预览方式（已禁用，由 ComfyUI 管理）。请改用 设置 > 执行 > 实时预览方式。",
	"Preview method setting. Select how latent variables are decoded during preview.": "预览方式。选择采样预览时潜变量的解码方式。",
	"Configure how latent variables will be decoded during preview in the sampling process.": "配置采样预览时潜变量的解码方式。",
	"Configure where to retrieve node/model information. If set to 'local,' the channel is ignored, and if set to 'channel (remote),' it fetches the latest information each time the list is opened.": "配置节点/模型信息的来源。选择“本地”时忽略频道；选择“频道（远程）”时每次打开列表都会获取最新信息。",
	"Configure the channel for retrieving data from the Custom Node list (including missing nodes) or the Model list.": "配置自定义节点列表（含缺失节点）与模型列表的频道来源。",
	"Hide the share button in the main menu or set the default action upon clicking it. Additionally, configure the default share site when sharing via the context menu's share button.": "隐藏主菜单中的分享按钮，或设置点击时的默认行为；同时设置通过右键菜单分享时使用的默认站点。",
	"When loading the workflow, configure which version of the component to use.": "加载工作流时，配置使用哪个版本的组件。",
	"Sets the policy to be applied when performing an update.": "设置执行更新时采用的策略。",
	"Fetching updated information. This may take some time if many custom nodes are installed.": "正在获取最新信息。安装的自定义节点较多时可能需要一些时间。",
	"Failed to get custom node list.": "获取自定义节点列表失败。",
	"Loading external model list ...": "正在加载外部模型列表 ...",
	"Failed to get external model list.": "获取外部模型列表失败。",
	"Failed to fetch versions from ComfyRegistry.": "从 ComfyRegistry 获取版本失败。",
	"Models' have been unloaded.": "模型已卸载。",
	"Unloading of models failed. Installed ComfyUI may be an outdated version.": "卸载模型失败，已安装的 ComfyUI 版本可能过旧。",
	"An error occurred while trying to unload models.": "卸载模型时发生错误。",
	"'Models' and 'Execution Cache' have been cleared.": "已清理“模型”与“执行缓存”。",
	"Failed to switch ComfyUI version.": "切换 ComfyUI 版本失败。",
	"Failed to fetch ComfyUI versions.": "获取 ComfyUI 版本失败。",
	"Loading workflow usage analysis ...": "正在分析工作流使用情况 ...",
	"Show mode:": "显示模式：",

	// —— 组件构建器 ——
	"ComfyUI-Manager: Component Builder": "ComfyUI 管理器：组件构建器",
	"Enable author mode": "启用作者模式",
	"If you are not the author, it is not recommended to change the version, as it may cause component update issues.": "如果你不是作者，不建议修改版本号，可能导致组件更新异常。",
	"This components are already pasted: ignored": "这些组件已粘贴过，已忽略。",
	"Empty components: policy ignored": "组件为空，已忽略策略。",
	"Components are saved.": "组件已保存。",
	"Components are loaded.": "组件已加载。",
	"Failed to save component.": "保存组件失败。",
	"Save snapshot": "保存快照",
	"input version (e.g. 1.0)": "输入版本（例如 1.0）",
	"input author (e.g. Dr.Lt.Data)": "输入作者（例如 Dr.Lt.Data）",
	"input node prefix (e.g. mypack)": "输入节点前缀（例如 mypack）",
	"input node name (e.g. MAKE_BASIC_PIPE)": "输入节点名（例如 MAKE_BASIC_PIPE）",
	"input pack name (e.g. mypack)": "输入包名（例如 mypack）",
	"input category (e.g. util/pipe)": "输入分类（例如 util/pipe）",
	"*Version :": "*版本：",
	"Author :": "作者：",
	"*Prefix :": "*前缀：",
	"Nodename :": "节点名：",
	"Packname :": "包名：",
	"Category :": "分类：",
	"Packname: Manual": "包名：手动",
	"Packname:": "包名：",
	"ID": "ID",

	// —— 相对时间 ——
	"just now": "刚刚",
	"a minute ago": "1 分钟前",
	"in a minute": "1 分钟后",
	"an hour ago": "1 小时前",
	"in an hour": "1 小时后",
	"yesterday": "昨天",
	"tomorrow": "明天",
	"last week": "上周",
	"in a week": "一周后",
	"last month": "上个月",
	"in a month": "一个月后",
	"last year": "去年",
	"in a year": "一年后",

	// ────────────────────────────────────────────────────────────
	// 分享面板（Matrix / ComfyWorkflows / Copus / OpenArt / YouML）
	// ────────────────────────────────────────────────────────────
	"Choose a platform to share your workflow": "选择分享工作流的平台",
	"Shared!": "已分享！",
	"Sharing...": "正在分享...",
	"Select an image to share": "选择要分享的图片",
	"Scroll to see all outputs": "滚动查看全部输出",
	"Title (optional)": "标题（可选）",
	"Description (optional)": "描述（可选）",
	"Credits (optional)": "署名（可选）",
	"Homeserver": "服务器地址",
	"Username": "用户名",
	"Password": "密码",
	"Share key (found on your profile page)": "分享密钥（可在个人主页查看）",
	"This will be used to give credits": "用于标注署名",
	"ex: My awesome art": "例如：我的作品",
	"ex: Trying out a new workflow...": "例如：试一下新工作流...",
	"🌐 Website": "🌐 网站",
	"Title (Required)": "标题（必填）",
	"Title (required)": "标题（必填）",
	"Subtitle (Optional)": "副标题（可选）",
	"Content (Optional)": "内容（可选）",
	"Name (required)": "名称（必填）",
	"Description (optional, markdown supported)": "描述（可选，支持 markdown）",
	"Copy & paste your API key": "粘贴你的 API key",
	"Copy & paste your API token": "粘贴你的 API token",
	"API key is required": "API key 为必填项",
	"API token is required": "API token 为必填项",
	"Thumbnail is required": "缩略图为必填项",
	"No thumbnail uploaded": "尚未上传缩略图",
	"Title is required": "标题为必填项",
	"Price is required": "价格为必填项",
	"Uploading thumbnail...": "正在上传缩略图...",
	"Uploading workflow...": "正在上传工作流...",
	"File size is too large (max 20MB)": "文件过大（最大 20MB）",
	"Error uploading thumbnail:": "上传缩略图出错：",
	"Error sharing workflow:": "分享工作流出错：",
	"Thumbnail upload failed:": "缩略图上传失败：",
	"Failed to get snapshot": "获取快照失败",
	"Workflow has been shared.": "工作流已分享。",
	"Workflow has been shared, but thumbnail upload failed. You can create a thumbnail on YouML later.": "工作流已分享，但缩略图上传失败。你可以稍后在 YouML 上创建缩略图。",
	"Workflow has been shared successfully.": "工作流分享成功。",
	"Click here to view it.": "点击这里查看。",
	"👉 Get your API key here": "👉 在此获取你的 API key",
	"👉 Check out thousands of workflows shared from the community": "👉 看看社区分享的数千个工作流",
	"🏆 I'm participating in the OpenArt workflow contest": "🏆 我要参加 OpenArt 工作流大赛",
	"All ages": "全年龄",
	"Not Rated": "未分级",
	"No age rating provided.": "未提供年龄分级。",
	"Safe for all viewers; no profanity, violence, or mature themes.": "适合所有观众；无脏话、暴力或成人内容。",
	"Mild language, light themes, or cartoon violence; no explicit content.": "轻微用语、轻度主题或卡通暴力；无露骨内容。",
	"Explicit content, including sexual content, strong violence, or intense themes.": "露骨内容，包括性内容、强烈暴力或极端主题。",
	"Secure ownership with a permanent & decentralized storage": "使用永久且去中心化的存储确保所有权",
	"Unlock with": "通过以下方式解锁",
	"make sure your API key is correct and try again later": "请确认 API key 正确后稍后重试",
	"Queue Prompt to see the outputs": "点击“运行”以查看输出",
	"Queue Prompt to see the outputs and select a thumbnail": "点击“运行”查看输出并选择缩略图",
	"Or choose one from the outputs (scroll to see all)": "或从输出中选择一个（滚动查看全部）",
	"Choose one from the outputs (scroll to see all)": "从输出中选择一个（滚动查看全部）",
	"Your art has been shared in the ComfyUI Matrix server's #share channel!": "你的作品已分享到 ComfyUI Matrix 服务器的 #share 频道！",
	"Your art has been shared: ": "你的作品已分享：",
	"Node: ": "节点：",
	"To turn your workflow into an interactive app,": "想把这个工作流变成可交互应用，",
	"visit it on YouML": "就在 YouML 上访问它",
	"OpenArt.ai": "OpenArt.ai",
	"Copus.io": "Copus.io",
	"YouML.com": "YouML.com",
	"ComfyWorkflows.com": "ComfyWorkflows.com",
	"eSheep": "eSheep",
	"Select where to share your art:": "选择作品分享位置：",
	"Share ComfyUI workflows and art on OpenArt.ai": "在 OpenArt.ai 上分享 ComfyUI 工作流与作品",
	"Share your art on the official ComfyUI matrix server": "在 ComfyUI 官方 Matrix 服务器上分享你的作品",
	"🔴 Earn simple. Get paid from your ComfyUI workflows—no revenue sharing. Ever.": "🔴 变现就这么简单。用你的 ComfyUI 工作流赚钱——永不分成。",
	"Is this NSFW?": "内容是否包含 NSFW？",
	"ComfyUI Matrix server": "ComfyUI Matrix 服务器",
	"Matrix account": "Matrix 账号",
	"Comfyworkflows.com account": "Comfyworkflows.com 账号",
	"If provided, your art will be saved to your account. Otherwise, it will be shared anonymously.": "填写后会保存到你的账号，否则将以匿名方式分享。",
	"Fetching comfyworkflows share key": "正在获取 comfyworkflows 分享密钥",
	"Please set your Matrix account details.": "请先填写你的 Matrix 账号信息。",
	"You have NOT set your ComfyWorkflows.com share key. Your art will NOT be connected to your account (it will be shared anonymously). Continue?": "你尚未设置 ComfyWorkflows.com 分享密钥。作品不会关联到你的账号（将匿名分享）。要继续吗？",
	"Failed to share your art. Please try again.": "分享作品失败，请重试。",
	"To share this, first run a prompt. Once it's done, click 'Share'.": "要分享，请先运行一次提示词；完成后点击“分享”。",
	"NOTE: Images of the Share target can only be selected in the PreviewImage, SaveImage, or PreviewImage nodes.": "注意：分享目标的图片只能在 PreviewImage、SaveImage 或 PreviewImage 节点中选择。",
	"1️⃣ Copus API Key": "1️⃣ Copus API 密钥",
	"6️⃣ Download threshold": "6️⃣ 下载阈值",
	"7️⃣ Content rating": "7️⃣ 内容分级",
	"8️⃣ Store on blockchain": "8️⃣ 存储到区块链",
	"1️⃣ OpenArt API Key": "1️⃣ OpenArt API 密钥",
	"3️⃣ Workflow Information": "3️⃣ 工作流信息",
	"Workflow info": "工作流信息",
	"Get your API Token": "获取你的 API 令牌",
	"YouML API Token": "YouML API 令牌",
	"OpenArt API Key": "OpenArt API 密钥",
	"Copus API Key": "Copus API 密钥",

	// —— 设置说明 / 安全级别 / 快照零散文案 ——
	"Preview method setting (disabled - managed by ComfyUI).": "预览方式设置（已停用 - 由 ComfyUI 管理）。",
	"Use Settings > Execution > Live preview method instead.": "请改用 设置 > 执行 > 实时预览方式。",
	"Invalid version string:": "无效的版本字符串：",
	"With the current security level configuration, only custom nodes from the ": "当前安全级别设置下，只能安装来自 ",
	" can be installed.": " 的自定义节点。",
	"\"default channel\"": "“默认通道”",
	"default channel": "默认通道",
	"Current snapshot saved.": "当前快照已保存。",
	"Failed to find the following ComfyRegistry list.": "找不到以下 ComfyRegistry 列表。",
	"The cache may be outdated, or the nodes may have been removed from ComfyRegistry.": "缓存可能已过期，或这些节点已从 ComfyRegistry 移除。",
};

// ────────────────────────────────────────────────────────────────
// 只在管理器容器内生效的精确匹配（短词，避免波及 ComfyUI 原生界面）
// ────────────────────────────────────────────────────────────────
const SCOPED = {
	"Update ComfyUI": "更新 ComfyUI",
	"Switch ComfyUI": "切换 ComfyUI 版本",
	"Updating ComfyUI...": "正在更新 ComfyUI...",
	"Updating...": "更新中...",
	"Update All Custom Nodes": "更新全部自定义节点",
	"Update All": "全部更新",
	"Restart": "重启",
	"Stop": "停止",
	"Custom Nodes Manager": "自定义节点管理器",
	"Install Missing Custom Nodes": "安装缺失的自定义节点",
	"Custom Nodes In Workflow": "工作流中的自定义节点",
	"Node Usage Analyzer": "节点使用分析",
	"Model Manager": "模型管理器",
	"Install via Git URL": "通过 Git 网址安装",
	"Snapshot Manager": "快照管理器",
	"Install PIP packages": "安装 PIP 包",
	"Community Manual": "社区手册",
	"ComfyUI Docs": "ComfyUI 文档",
	"Comfy Custom Node How To": "Comfy 自定义节点教程",
	"ComfyUI Guide To Making Custom Nodes": "ComfyUI 自定义节点制作指南",
	"ComfyUI Examples": "ComfyUI 示例",
	"Workflow Gallery": "工作流画廊",
	"Nodes Info": "节点信息",
	"Share your art": "分享你的作品",
	"Unload Models": "卸载模型",
	"Free model and node cache": "释放模型与节点缓存",
	"Save As Component": "另存为组件",
	"🏞️ Share Output": "🏞️ 分享输出",
	"Toggle Manager Menu Visibility": "切换管理器菜单显示",
	"Toggle Custom Nodes Manager Visibility": "切换自定义节点管理器显示",
	"Show favorite custom node list": "显示收藏的自定义节点列表",
	"Fix node (recreate)": "修复节点（重建）",

	"DB": "数据源",
	"Channel": "频道",
	"Preview method": "预览方式",
	"Component": "组件",
	"Channel (1day cache)": "频道（1 天缓存）",
	"Local": "本地",
	"Channel (remote)": "频道（远程）",
	"Loading...": "加载中...",
	"Auto": "自动",
	"TAESD (slow)": "TAESD（慢）",
	"Latent2RGB (fast)": "Latent2RGB（快）",
	"None (very fast)": "无（很快）",
	"None": "无",
	"Matrix Server": "Matrix 服务器",
	"Use workflow version": "使用工作流版本",
	"Use higher version": "使用更高版本",
	"Use my version": "使用我的版本",
	"ComfyUI Stable Version": "ComfyUI 稳定版",
	"ComfyUI Nightly Version": "ComfyUI 每夜版",
	"EXPERIMENTAL": "实验性",

	"All": "全部",
	"Installed": "已安装",
	"Enabled": "已启用",
	"Disabled": "已禁用",
	"Import Failed": "导入失败",
	"Not Installed": "未安装",
	"Non-ComfyRegistry": "非 ComfyRegistry",
	"Update": "更新",
	"In Workflow": "工作流中",
	"Used In Any Workflow": "任意工作流使用过",
	"Installed and Unused": "已安装但未使用",
	"Missing": "缺失",
	"Favorites": "收藏",
	"Alternatives of A1111": "A1111 替代品",
	"Alternatives": "替代品",
	"Normal": "正常",
	"Filter": "筛选",
	"Search": "搜索",
	"Enable": "启用",
	"Disable": "禁用",
	"Try update": "尝试更新",
	"Try fix": "尝试修复",
	"Reinstall": "重新安装",
	"Install": "安装",
	"Try install": "尝试安装",
	"Uninstall": "卸载",
	"Switch Ver": "切换版本",
	"Selected": "已选择",
	"models": "个模型",

	"Title": "标题",
	"Author": "作者",
	"Version": "版本",
	"Nodes": "节点",
	"Last Update": "最后更新",
	"Action": "操作",
	"Description": "描述",
	"Name": "名称",
	"Type": "类型",
	"Base": "基座",
	"Size": "大小",
	"Save Path": "保存路径",
	"Filename": "文件名",
	"Datetime": "日期时间",
	"Download": "下载",
	"Download file": "下载文件",
	"Refresh": "刷新",
	"Black": "黑色",
	"White": "白色",
	"Restart Required": "需要重启",
	"IMPORT FAILED ↗": "导入失败 ↗",
	"Copied": "已复制",
	"Added to Workflow": "已添加到工作流",
	"not found": "未找到",
	"Tasks done": "任务完成",
	"Queue is busy": "队列繁忙",
	"User cancelled": "用户取消",
	"Select": "选择",
	"Select Version": "选择版本",
	"Please select a version.": "请选择一个版本。",
	"Save": "保存",
	"Remove": "删除",
	"Restore": "还原",
};

// 词表按去掉首尾空白后的键查表：管理器常把 "Node: " / " can be installed." 这类
// 带空白的片段单独放进一个文本节点，翻译时 core 已被 trim，直接查原键会漏。
function trimKeys(dict) {
	const out = {};
	for (const key of Object.keys(dict)) out[key.trim()] = dict[key];
	return out;
}
const GLOBAL_T = trimKeys(GLOBAL);
const SCOPED_T = trimKeys(SCOPED);

// ────────────────────────────────────────────────────────────────
// 动态文案规则（按顺序匹配，命中即停）
// ────────────────────────────────────────────────────────────────
const RULES = [
	// 确认框
	[/^Are you sure uninstall (.+)\?$/, "确定要卸载 $1 吗？"],
	[/^Are you sure reinstall (.+)\?$/, "确定要重新安装 $1 吗？"],
	[/^Are you sure (.+)\?$/, "确定要 $1 吗？"],

	// 提示与错误
	[/^Not found custom node: (.+)$/, "未找到自定义节点：$1"],
	[/^Failed to load data: (.+)$/, "加载数据失败：$1"],
	[/^Failed to filtering group nodes: (.+)$/, "筛选组节点失败：$1"],
	[/^Invalid version string: (.+)$/, "无效的版本号：$1"],
	[/^Invalid Git url '(.+)'$/, "无效的 Git 网址：“$1”"],
	[/^Invalid PIP package enumeration: '(.+)'$/, "无效的 PIP 包列表：“$1”"],
	[/^Failed to install '(.+)'$/, "安装失败：“$1”"],
	[/^'(.+)' is installed$/, "“$1”已安装"],
	[/^Request message: (.+)$/, "请求信息：$1"],
	[/^Open '(.+)'$/, "打开“$1”"],
	[/^Example: (.+)$/, "示例：$1"],
	[/^Error message occurred while importing the '(.+)' module\.$/, "导入“$1”模块时发生错误。"],
	[/^The '(.+)' extension requires the installation of the '(.+)' extension\.$/, "“$1”扩展需要先安装“$2”扩展。"],

	// 队列与进度
	[/^\[ComfyUI-Manager\] There are already tasks in progress\. Please try again after it is completed\. ?\((.+)\)$/, "[ComfyUI 管理器] 已有任务正在进行，请等其完成后再试。（$1）"],
	[/^\[ComfyUI-Manager\] All node pack tasks in the queue have been completed\.?(.*)$/, "[ComfyUI 管理器] 队列中的节点包任务已全部完成。$1"],
	[/^\[ComfyUI-Manager\] All model downloading tasks in the queue have been completed\.?(.*)$/, "[ComfyUI 管理器] 队列中的模型下载任务已全部完成。$1"],
	[/^Install (.+) \.\.\.$/, "正在安装 $1 ..."],
	[/^Install (\d+) models? successfully$/, "已成功安装 $1 个模型"],
	[/^Load (\d+) models\.\.\.$/, "正在加载 $1 个模型..."],
	[/^(.+) custom nodes$/, "$1 个自定义节点"],
	[/^(.+) custom node\(s\) successfully$/, "已成功处理 $1 个自定义节点"],
	[/^(.+) external models$/, "$1 个外部模型"],
	[/^(\d+) nodes?$/, "$1 个节点"],
	[/^(\d+) conflicts?$/, "$1 个冲突"],
	[/^in progress\.\. \((\d+)\/(\d+)\)$/, "进行中..（$1/$2）"],

	// 加载中
	[/^Loading custom nodes \((.+)\) \.\.\.$/, "正在加载自定义节点（$1）..."],
	[/^Loading node mappings \((.+)\) \.\.\.$/, "正在加载节点映射（$1）..."],
	[/^Loading missing nodes \((.+)\) \.\.\.$/, "正在加载缺失节点（$1）..."],
	[/^Loading alternatives \((.+)\) \.\.\.$/, "正在加载替代品（$1）..."],
	[/^Loading (.+) \((.+)\) \.\.\.$/, "正在加载 $1（$2）..."],

	// ComfyUI 版本
	[/^ComfyUI version is switched to (.+)$/, "ComfyUI 版本已切换到 $1"],
	[/^ComfyUI has been updated to (.+)\.$/, "ComfyUI 已更新到 $1。"],
	[/^ComfyUI has been updated to (.+)$/, "ComfyUI 已更新到 $1"],
	[/^Channel: (.+) \(Incomplete list\)$/, "频道：$1（列表不完整）"],

	// 组件
	[/^Component '(.+)' is saved into:\s*(.*)$/, "组件“$1”已保存到：$2"],
	[/^'(.+)' Upgrade \(V(.+) -> V(.+)\)$/, "“$1”升级（V$2 → V$3）"],
	[/^'(.+)' Downgrade \(V(.+) -> V(.+)\)$/, "“$1”降级（V$2 → V$3）"],
	[/^'(.+)' Same version \(V(.+)\)$/, "“$1”版本相同（V$2）"],
	[/^'(.+)' NEW \(V(.+)\)$/, "“$1”新组件（V$2）"],

	// 快照
	[/^Restore snapshot failed: (.+) \/ (.+)$/, "还原快照失败：$1 / $2"],
	[/^Remove snapshot failed: (.+) \/ (.+)$/, "删除快照失败：$1 / $2"],
	[/^Backup snapshot failed: (.+)$/, "备份快照失败：$1"],
	[/^Restore snapshot '(.+)'$/, "还原快照“$1”"],

	// 分享
	[/^Share your workflow to (.+)$/, "将工作流分享到 $1"],

	// 安装/版本
	[/^ComfyUI[- ]Manager (.+)$/, "ComfyUI 管理器 $1"],
	[/^Installing '(.+)'$/, "正在安装“$1”"],
	[/^'(.+)' is installed$/, "“$1”已安装"],
	[/^Node: (.+)$/, "节点：$1"],
];

// ────────────────────────────────────────────────────────────────
// 作用域与属性
// ────────────────────────────────────────────────────────────────
const ATTRS = ["placeholder", "title", "tooltip", "aria-label", "action", "data-tooltip"];

// 管理器容器（各对话框根 id 与内部 class 前缀）
const SCOPE_SEL = [
	'[id^="cm-"]',
	'[id^="cn-"]',
	'[id^="cmm-"]',
	'[id^="snapshot-"]',
	'[id^="comfyui-share"]',
	'[class*="cm-ui-"]',
	'[class*="cn-manager"]',
	'[class*="cmm-manager"]',
	"[class*='snapshot-']",
	'[class*="copus-share"]',
	'[class*="openart-share"]',
	'[class*="youml-share"]',
	".nu-manager",
].join(",");

// 弹层：ComfyUI 原生对话框 / Toast（管理器消息也走这里）
const POPUP_SEL = ".comfy-modal,.comfy-toast,.p-toast-message";

// 管理器自有弹层的特征（分享面板、消息框带重启按钮等）
const MODAL_HINT = /(ComfyUI-Manager|ComfyUI Manager|comfyui-share|copus-share|openart-share|youml-share|snapshot|Snapshot|components|Components|PIP package|share your workflow|custom node|Custom node|node pack)/;

// ────────────────────────────────────────────────────────────────
// 翻译核心
// ────────────────────────────────────────────────────────────────
function applyRules(text) {
	for (const [re, rep] of RULES) {
		if (re.test(text)) return text.replace(re, rep);
	}
	return text;
}

function lookup(text, scoped) {
	if (Object.prototype.hasOwnProperty.call(GLOBAL_T, text)) return GLOBAL_T[text];
	if (scoped && Object.prototype.hasOwnProperty.call(SCOPED_T, text)) return SCOPED_T[text];
	return undefined;
}

/**
 * 翻译一段文本：保留首尾空白；整串 → 词典 → 规则 → 按行（多行合成消息）。
 * 未命中时返回原串。
 */
function tr(raw, scoped) {
	if (!raw) return raw;
	const core = raw.trim();
	if (!core) return raw;

	let out = lookup(core, scoped);
	if (out === undefined) out = applyRules(core);
	if (out === core && /[\r\n]/.test(core)) {
		out = core
			.split(/\r?\n/)
			.map((line) => tr(line, scoped))
			.join("\n");
	}
	if (out === core) return raw;

	const lead = raw.slice(0, raw.indexOf(core));
	const tail = raw.slice(raw.indexOf(core) + core.length);
	return lead + out + tail;
}

function isManagerModal(el) {
	if (!el || !el.classList || !el.classList.contains("comfy-modal")) return false;
	if (el.querySelector("#comfyui-share-container,[id^='cm-']")) return true;
	for (const cls of ["copus-share-dialog", "openart-share-dialog", "youml-share-dialog"]) {
		if (el.classList.contains(cls)) return true;
	}
	return MODAL_HINT.test(el.textContent || "");
}

/** 元素是否位于“管理器 UI”内（决定是否启用 SCOPED 短词） */
function isScoped(el) {
	let node = el;
	while (node && node !== document.body && node !== document.documentElement) {
		if (node.nodeType === 1) {
			if (node.matches && node.matches(SCOPE_SEL)) return true;
			if (node.classList && node.classList.contains("comfy-modal") && isManagerModal(node)) return true;
		}
		node = node.parentElement || (node.parentNode && node.parentNode.host) || null;
	}
	return false;
}

const SKIP_TAGS = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE|PRE|SVG)$/;

function translateNode(node, scoped) {
	if (node.nodeType === 3) {
		const next = tr(node.nodeValue, scoped);
		if (next !== node.nodeValue) node.nodeValue = next;
		return;
	}
	if (node.nodeType !== 1) return;

	for (const attr of ATTRS) {
		if (!node.getAttribute) continue;
		const value = node.getAttribute(attr);
		if (!value) continue;
		const next = tr(value, scoped);
		if (next !== value) node.setAttribute(attr, next);
	}

	const tag = (node.tagName || "").toUpperCase();
	if (SKIP_TAGS.test(tag) || node.isContentEditable) return;

	if (node.childNodes && node.childNodes.length) {
		for (const child of node.childNodes) translateNode(child, scoped);
	}
}

function translateSubtree(root) {
	if (!root || root.nodeType === 8) return;
	const host = root.nodeType === 1 ? root : root.parentElement;
	translateNode(root, host ? isScoped(host) : false);
}

// ────────────────────────────────────────────────────────────────
// 对话框外壳补丁
// ComfyUI-Manager 3.39 起，四个管理器对话框改用 PrimeVue 的
// `div.p-dialog` / `.p-dialog-header` / `.p-dialog-content` 结构，而当前前端
// （comfyui-frontend-package 1.59.15）没有提供任何 `.p-dialog` 样式，
// 于是对话框主体没有背景色，画布会直接透出来。这里补回背景、边框、
// 头部与内容区留白，只作用于管理器自己的对话框 id。
// ────────────────────────────────────────────────────────────────
const FRAME_IDS = ["#cm-manager-dialog", "#cn-manager-dialog", "#cmm-manager-dialog", "#snapshot-manager-dialog"];

// 只作用于管理器自己的对话框 id：钉死宽度与高度，让 .p-dialog-content 正常参与布局。
// 前端 1.59.x 不带 .p-dialog 样式，管理器只靠 `#cm-manager-dialog{width:1000px;height:auto}`
// 撑版式；一旦对话框被外层 flex 拉伸或内容区被算成 0 高，整块界面会塌成一条几十像素的横条。
function buildFrameCss(ids) {
	const rules = [
		`${ids.join(",")} {
	display: flex !important;
	flex-direction: column !important;
	width: 1000px !important;
	max-width: 96vw !important;
	height: auto !important;
	max-height: 88vh !important;
	flex: 0 0 auto !important;
	box-sizing: border-box !important;
	overflow: hidden !important;
	background-color: var(--comfy-menu-bg, #1e1e1e);
	color: var(--fg-color, #dddddd);
	border: 1px solid var(--border, #454545);
	border-radius: 8px;
	box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
}`,
	];
	for (const id of ids) {
		rules.push(`${id} .p-dialog-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 8px;
	flex: 0 0 auto;
	padding: 8px 12px;
	border-bottom: 1px solid var(--border, #454545);
}`);
		rules.push(`${id} .p-dialog-header h2 {
	display: flex;
	align-items: center;
	margin: 0;
	padding: 0;
	font-size: 1.15rem;
	font-weight: 600;
}`);
		rules.push(`${id} .p-dialog-content {
	display: block;
	flex: 1 1 auto;
	min-height: 0;
	padding: 10px 12px;
	overflow: auto;
}`);
		rules.push(`${id} .p-dialog-close-button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 28px;
	height: 28px;
	padding: 0;
	background: transparent;
	border: 0;
	border-radius: 6px;
	color: inherit;
	cursor: pointer;
}`);
		rules.push(`${id} .p-dialog-close-button:hover {
	background-color: var(--secondary, #3a3a3a);
}`);
	}
	return rules.join("\n");
}

const FRAME_CSS = buildFrameCss(FRAME_IDS);

function ensureFrameStyle() {
	if (document.getElementById("cn-manager-frame-fix")) return;
	const style = document.createElement("style");
	style.id = "cn-manager-frame-fix";
	style.textContent = FRAME_CSS;
	document.head.appendChild(style);
}

// ────────────────────────────────────────────────────────────────
// “重启/停止”按钮兼容层
// 管理器用 `restart_stop_button.innerText == 'Restart'` 判断点击行为，
// 直接汉化会让“重启”按钮退化成“停止队列”。这里用实例级 innerText
// 属性把“逻辑值（英文）”和“显示值（中文）”分开。
// ────────────────────────────────────────────────────────────────
const RESTART_SEL = "#cm-manager-dialog button.cm-button-red,#cm-manager-dialog .p-button.cm-button-red";
const RESTART_BACK = { "重启": "Restart", "停止": "Stop" };

function installRestartShim(btn) {
	if (!btn || btn.__cnShim) return;
	const displayed = (btn.textContent || "").trim();
	let state = RESTART_BACK[displayed] || displayed || "Restart";
	try {
		Object.defineProperty(btn, "innerText", {
			configurable: true,
			get() {
				return state;
			},
			set(value) {
				state = String(value).trim();
				btn.textContent = tr(state, true);
			},
		});
		btn.__cnShim = true;
		btn.textContent = tr(state, true);
	} catch (e) {
		console.warn("[Manager-CN] restart shim failed:", e);
	}
}

function patchRestartButtons(root) {
	const scope = root && root.querySelectorAll ? root : document;
	for (const btn of scope.querySelectorAll(RESTART_SEL)) installRestartShim(btn);
	if (root && root.nodeType === 1 && root.matches && root.matches(RESTART_SEL)) {
		installRestartShim(root);
	}
}

// ────────────────────────────────────────────────────────────────
// 定时兜底扫描 + MutationObserver
// ────────────────────────────────────────────────────────────────
function sweep() {
	const roots = document.querySelectorAll(SCOPE_SEL + "," + POPUP_SEL);
	for (const root of roots) translateSubtree(root);
	patchRestartButtons(document);
}

let scheduled = false;
function scheduleSweep(delay = 120) {
	if (scheduled) return;
	scheduled = true;
	setTimeout(() => {
		scheduled = false;
		try {
			sweep();
		} catch (e) {
			console.warn("[Manager-CN] sweep failed:", e);
		}
	}, delay);
}

const observer = new MutationObserver((mutations) => {
	for (const m of mutations) {
		if (m.type === "childList") {
			for (const added of m.addedNodes) {
				translateSubtree(added);
				if (added.nodeType === 1) patchRestartButtons(added);
			}
		} else if (m.type === "attributes" && m.attributeName && ATTRS.includes(m.attributeName)) {
			translateSubtree(m.target);
		}
	}
	scheduleSweep();
});

function boot() {
	ensureFrameStyle();
	// 顶部菜单等不在管理器容器内的文案：只走全局词表
	try {
		translateNode(document.body, false);
	} catch (e) {
		console.warn("[Manager-CN] initial pass failed:", e);
	}
	observer.observe(document.body, {
		childList: true,
		subtree: true,
		attributes: true,
		attributeFilter: ATTRS,
	});
	scheduleSweep(0);
	scheduleSweep(600);
	setInterval(() => scheduleSweep(0), 2000);
}

app.registerExtension({
	name: "Comfy.Manager.CN",
	async setup() {
		boot();
	},
});
