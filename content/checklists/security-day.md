---
title: "安全日清单"
date: 2026-12-20T11:47:19+08:00
description: "小团队安全日的操作清单：所有人更新设备、换 passkey、加固 WhatsApp、微信和 Telegram，文员财务、产品设计运营、研发再各做自己岗位的一节。"
slug: "security-day"
weight: 3
---

> 适用：30 到 200 人的小团队；设备：手机、笔记本、公司 SaaS；用时 2 到 3 小时
>
> 用法：每人做“所有人”一节，再做自己岗位的一节。标了“必做”的当天做完，做不完的当面告诉负责人

2025 到 2026 年的几起公开大案，入口都是人：[Bybit](/research/bybit-security-investigation/) 从一台开发者电脑上运行的恶意程序开始，[币安](/research/binance-hot-wallet-incident-2026-10/)从一台 DevOps 笔记本开始，新加坡假高管案从一条 WhatsApp 消息开始。

每一条是一个操作，写了在哪里点或敲什么命令。清查只在系统里做：发现问题当场删、当场改。不把密码、管理员名单、权限分布抄到纸上、文档或群里，这类记录一旦泄露，就是一张现成的攻击地图。

菜单路径以 2026 年 11 月的 iOS、macOS、Windows 和各产品网页版为准。版本不同时，在设置里搜关键词。

## 一、所有人

### 1.1 手机和电脑

- [ ] **手机和电脑装上系统更新，打开自动更新。**（必做）\
  iPhone：`设置 → 通用 → 软件更新 → 自动更新`。Mac：`系统设置 → 通用 → 软件更新`。Windows：`设置 → Windows 更新`。
- [ ] **浏览器、WhatsApp、微信、会议软件更新到最新。**（必做）\
  手机在 App Store 或应用商店点“更新全部”。Chrome：`chrome://settings/help`。
- [ ] **自动锁屏改成 1 分钟，锁屏密码至少 6 位。**\
  iPhone：`设置 → 显示与亮度 → 自动锁定`。Mac：`系统设置 → 锁定屏幕`，“屏幕保护程序或关闭显示器后需要密码”选“立即”。
- [ ] **打开磁盘加密。**\
  Mac：`系统设置 → 隐私与安全性 → 文件保险箱`，终端 `fdesetup status` 显示 `FileVault is On`。Windows：`设置 → 隐私和安全性 → 设备加密` 或 BitLocker。
- [ ] **打开“查找”，确认能远程抹掉设备。**\
  iPhone 和 Mac：`设置 → 你的名字 → 查找`。Android：`设置 → Google → 查找我的设备`。
- [ ] **确认防病毒在运行，并自动更新。**\
  Mac：`系统设置 → 隐私与安全性 → 允许从以下位置下载的应用` 选“App Store 和被认可的开发者”，系统自带的 XProtect 随系统更新。Windows：`设置 → 隐私和安全性 → Windows 安全中心 → 病毒和威胁防护`，实时保护打开。
- [ ] **电脑和手机开自动备份，今天恢复一个文件。**\
  Mac：`系统设置 → 通用 → Time Machine`，或 iCloud 云盘“桌面与文稿”。iPhone：`设置 → 你的名字 → iCloud → iCloud 云备份`。从备份里恢复任意一个文件，打开确认能用。
- [ ] **日常用标准账号，管理员账号只用来装软件。**\
  Mac：`系统设置 → 用户与群组`，新建一个管理员账号，再把自己的账号改成“标准”。Windows：`设置 → 账户 → 其他用户`。恶意程序拿到的权限等于当前账号的权限。
- [ ] **删掉不认识的登录项和后台程序。**\
  Mac：`系统设置 → 通用 → 登录项与扩展`。Windows：`任务管理器 → 启动应用`。不认识的先搜名字，确认无用就关掉并卸载。
- [ ] **删掉不用的浏览器扩展。**\
  Chrome：`chrome://extensions`。Safari：`设置 → 扩展`。不记得为什么装的，删。
- [ ] **查屏幕录制、辅助功能、完全磁盘访问权限，去掉不认识的 App。**\
  Mac：`系统设置 → 隐私与安全性`，分别点这三项。远程控制软件和恶意程序都要这三项权限。

### 1.2 账号和登录

- [ ] **装密码管理器，把公司邮箱和公司 SaaS 的密码换成它生成的。**（必做）\
  1Password、Bitwarden，或 iPhone 和 Mac 自带的“密码”App。每个网站一个密码，密码只存在这里。
- [ ] **公司邮箱和密码管理器加 passkey 或验证器 App，删掉短信验证。**（必做）\
  Google：`myaccount.google.com → 安全性 → 通行密钥和安全密钥`。微软：`account.microsoft.com → 安全 → 高级安全选项`。开通时给的备份码打印后锁进抽屉，或存进加密的离线文件，不放进密码管理器。
- [ ] **退出不认识的登录设备。**\
  Google：`安全性 → 您的设备 → 管理所有设备`。微软：`account.microsoft.com → 设备`。Apple：`设置 → 你的名字`，往下拉看设备列表。
- [ ] **撤销不用的第三方应用授权。**\
  Google：`安全性 → 您与第三方应用和服务之间的关联`。微软：`account.microsoft.com → 隐私 → 应用和服务`。
- [ ] **恢复手机和恢复邮箱改成自己现在在用的。**\
  Google：`个人信息 → 联系信息`。删掉旧号码和旧邮箱。

### 1.3 WhatsApp、微信、Telegram

- [ ] **WhatsApp 开两步验证，填自己的邮箱。**（必做）\
  `设置 → 账户 → 两步验证 → 开启`。PIN 存进密码管理器。
- [ ] **WhatsApp 退出不认识的关联设备。**（必做）\
  `设置 → 已关联的设备`，点设备 → 退出。
- [ ] **WhatsApp 隐私改成只给联系人看。**\
  `设置 → 隐私`：个人资料照片、简介、群组 选“我的联系人”。`隐私 → 通话 → 静音未知来电者` 打开。`隐私 → 高级` 打开“保护通话中的 IP 地址”和“阻止未知账户消息”。
- [ ] **WhatsApp 备份改成端到端加密。**\
  `设置 → 聊天 → 聊天备份 → 端到端加密备份`。备份密码存进密码管理器。
- [ ] **微信退出不认识的登录设备，关掉手机号搜索。**\
  `我 → 设置 → 账号与安全 → 登录设备管理`。`设置 → 朋友权限 → 添加我的方式`：关掉“手机号”和“微信号”。
- [ ] **Telegram 开两步验证，隐藏手机号，结束陌生会话。**\
  `设置 → 隐私和安全 → 两步验证`。`隐私和安全 → 手机号码 → 没有人`。`设置 → 设备`：结束不认识的会话。
- [ ] **给手机运营商账户设密码或 PIN，防别人补办你的 SIM 卡。**\
  新加坡：在 Singtel、StarHub、M1 的 App 里设账户 PIN。中国：运营商 App 里改“服务密码”，不用默认的。号码被补卡，所有短信验证码都到别人手里。

## 二、文员和财务

### 2.1 网银和付款

- [ ] **网银登录和付款授权换成硬件令牌或银行 App 授权，不用短信。**（必做）\
  企业网银的“安全设置”或“认证方式”页。银行不支持时，打客服电话申请令牌。
- [ ] **在网银后台设置双人审批：一人发起，另一人批准。**（必做）\
  企业网银的“用户管理”或“授权规则”。发起人和审批人用两个不同的账号，金额线由老板今天定。
- [ ] **设置单笔限额和每日限额。**\
  企业网银的“限额设置”。PayNow、支付宝、微信支付的商户后台同样设一遍。
- [ ] **打开新收款人、改账户、大额付款的短信或 App 通知。**\
  企业网银的“通知设置”。通知发给发起人以外的第二个人。
- [ ] **清理网银用户：离职的人和不再付款的人删掉。**\
  企业网银的“用户管理”，逐个看最后登录时间。

### 2.2 网盘和文件

- [ ] **把桌面、下载文件夹、微信文件传输助手里的身份证、工资表、合同、对账单搬进公司网盘，本机副本删掉。**（必做）\
  Mac：Finder 搜 `.pdf`、`.xlsx`、`.jpg`，按修改日期排序。删完清空废纸篓。
- [ ] **把“任何有链接的人”共享改成指定人。**\
  Google Drive：`搜索框 → 搜索选项`，按共享状态筛选，右键 → 共享 → 常规访问 → 受限。飞书、钉钉在文件的“分享”设置里改。
- [ ] **共享文件夹里移除离职的人和外部邮箱。**\
  Google Drive：右键文件夹 → 共享，逐个看成员。
- [ ] **对外共享的链接设到期时间。**\
  Google Drive：共享 → 成员旁的下拉 → 设置有效期。飞书：分享 → 链接设置。

### 2.3 Office 和邮件

- [ ] **Office 宏设成禁用。**（必做）\
  Mac Word 和 Excel：`偏好设置 → 安全性与隐私 → 禁用所有宏，并且不通知`。Windows：`文件 → 选项 → 信任中心 → 信任中心设置 → 宏设置`。
- [ ] **邮件客户端显示完整发件地址。**\
  Mac 邮件：`设置 → 显示 → 取消勾选“使用智能地址”`。Outlook 网页版：点发件人名字看完整地址。
- [ ] **邮箱里查自动转发和过滤规则，删掉不是自己设的。**\
  Gmail：`设置 → 转发和 POP/IMAP`，以及 `过滤器和已屏蔽的地址`。Outlook：`设置 → 邮件 → 规则` 和 `转发`。盗号的人常加一条规则，把银行邮件转走。

## 三、产品、设计、运营

### 3.1 协作工具

- [ ] **Figma、Notion、飞书、Google Drive 关掉不该公开的链接。**（必做）\
  Notion：页面右上角 `分享 → 发布`，取消发布。Figma：`分享 → 有链接的任何人` 改成“仅受邀者”。
- [ ] **移除离职的人、外包结束的人。**\
  Notion：`设置 → 成员`。Figma：`Admin → Members`。飞书：管理后台 → 成员与部门。外包和实习生改成访客身份。
- [ ] **撤销不用的已连接应用。**\
  Notion：`设置 → 我的连接`。Slack：`管理 → 已安装的应用`。Figma：`设置 → 已连接的应用`。
- [ ] **协作工具开两步验证，工作区管理员减到两个人。**\
  每个工具的“安全”和“成员”页。多余的管理员降成普通成员。

### 3.2 公司社交账号

- [ ] **公众号、小红书、X、LinkedIn、TikTok 的公司账号，换绑到公司手机号和公司邮箱。**（必做）\
  各平台的“账号与安全”页。绑在个人手机号上的，今天换。
- [ ] **这些账号开两步验证，密码放进密码管理器的共享库。**\
  1Password：新建 Vault，只加需要的人。Bitwarden：Organization → Collection。人员变动时在共享库里移除。
- [ ] **移除不再需要的账号管理员和运营者。**\
  公众号：`设置与开发 → 人员设置`。LinkedIn 主页：`管理员工具 → 管理管理员`。Meta：`Business 设置 → 用户`。

### 3.3 插件和导出数据

- [ ] **Figma 插件和字体、模板只留官方商店来源的。**\
  Figma：`插件 → 管理插件`，删掉不用的。陌生网盘下载的字体和模板删掉。
- [ ] **Blender 等 3D 软件关掉自动运行脚本。**\
  Blender：`编辑 → 偏好设置 → 保存和加载 → 自动运行 Python 脚本` 取消勾选。
- [ ] **删掉后台导出的用户表。**（必做）\
  在下载文件夹和个人网盘搜 `.csv`、`.xlsx`，用完的删掉，清空废纸篓。
- [ ] **AI 工具关掉“用我的数据训练模型”。**\
  ChatGPT：`设置 → 数据控制 → 为所有人改进模型` 关掉。Claude：`设置 → 隐私`，关掉帮助改进 Claude 的选项。只用公司开通的团队版账号。

## 四、研发

### 4.1 密钥扫描和轮换

- [ ] **每个仓库跑一次密钥扫描，含历史提交。**（必做）\
  `gitleaks git -v .`（旧版本：`gitleaks detect --source . --log-opts="--all"`）。也可用 `trufflehog git file://.`。
- [ ] **GitHub 打开 Secret scanning 和 Push protection。**（必做）\
  组织：`Settings → Advanced Security → Configurations`。单个仓库：`Settings → Advanced Security`。
- [ ] **扫出来的密钥今天在服务商后台轮换。**\
  先发新密钥，改配置上线，再吊销旧的。只删提交不算，历史和 fork 里还在。
- [ ] **在 Slack、飞书、Notion 里搜密钥，搜到的轮换并删消息。**\
  搜索词：`AKIA`、`sk-`、`ghp_`、`xoxb-`、`BEGIN PRIVATE KEY`、`password=`。

### 4.2 开发电脑

- [ ] **清理本机凭证文件，删掉不用的。**（必做）\
  看 `~/.aws/credentials`、`~/.ssh/`、`~/.npmrc`、`~/.config/gh/`、`~/.docker/config.json`，以及各项目的 `.env`。AWS 长期密钥换成 `aws configure sso`。
- [ ] **npm 默认不运行安装脚本。**\
  `npm config set ignore-scripts true`。确实需要的包单独 `npm rebuild 包名`。
- [ ] **VS Code 和 Cursor 保持工作区信任检查。**\
  设置 `security.workspace.trust.enabled` 为 `true`。打开陌生项目时选“否，我不信任”，进受限模式。
- [ ] **审一遍 AI 编程助手装的 MCP、Skill、扩展，来源不明的删。**\
  Claude Code：`claude mcp list`，看 `~/.claude/skills/`。Cursor：`设置 → MCP`。在 deny 规则里加 `~/.ssh`、`~/.aws`、`.env`。
- [ ] **准备一台没有任何凭证的虚拟机或 Codespace，专门跑外部代码。**\
  面试作业、合作方仓库、Issue 里的脚本，只在这里运行。

### 4.3 GitHub 和 SSH

- [ ] **GitHub 登录加 passkey 或硬件密钥。**（必做）\
  `Settings → Password and authentication → Passkeys`。
- [ ] **Personal access token 换成 fine-grained，设 90 天过期和最小权限，旧的删掉。**\
  `Settings → Developer settings → Personal access tokens`。组织里打开 `Settings → Personal access tokens` 的审批和最长有效期。
- [ ] **SSH 私钥加 passphrase。**\
  `ssh-keygen -p -f ~/.ssh/id_ed25519`。也可用 1Password 的 SSH agent 或硬件密钥里的 key。
- [ ] **服务器上清理 `authorized_keys`，删掉离职同事和不认识的公钥。**\
  `cat ~/.ssh/authorized_keys`，看每行末尾的注释。
- [ ] **主分支开保护：必须 PR、至少一人 review、CI 通过、禁止强推。**\
  `Settings → Rules → Rulesets → New branch ruleset`。
- [ ] **组织 Owner 减到两个，移除不再合作的外部协作者和 OAuth 应用。**\
  `Organization → People` 按角色筛选；`Outside collaborators`；`Settings → Third-party access`。

### 4.4 云账号和生产环境

- [ ] **云账号 root 删掉访问密钥，加硬件密钥。**（必做）\
  AWS：右上角账户名 → `安全凭证`。阿里云、GCP、Cloudflare 的主账号同样加 MFA。
- [ ] **删掉 90 天没用的 access key 和多余的管理员。**\
  AWS：`IAM → 用户`，看“上次使用访问密钥”列。`IAM → 凭证报告` 可下载全部用户的状态，看完删掉文件。
- [ ] **每个 API 账户设消费上限和账单告警。**\
  AWS：`Billing → Budgets` 和 `Cost Anomaly Detection`。OpenAI、Anthropic 等平台在控制台的 Limits 或 Billing 页设硬上限。
- [ ] **备份开版本保护，今天真的恢复一个文件。**（必做）\
  S3：打开 Versioning 和 Object Lock。AWS Backup：开 Vault Lock。恢复一个文件到新位置，打开确认能用。同步不算备份，加密后的文件也会被同步走。
- [ ] **NAS、路由器、内网后台关掉公网直连，系统更新到最新。**\
  路由器后台改掉默认密码。群晖：`控制面板 → 外部访问`，关掉 QuickConnect 和端口转发，改走 VPN；`控制面板 → 更新和还原` 看完整构建号。
- [ ] **依赖漏洞扫一遍，高危的今天修。**\
  `npm audit`、`pip-audit`、`cargo audit`。GitHub 打开 Dependabot alerts。CI 用 `npm ci`，lockfile 提交进仓库。

## 五、安全提醒

1. 验证码、PIN 不给任何人。“熟人”说验证码发错了请转发，是盗号。
1. 只扫自己打开的 `web.whatsapp.com` 上的码。别人发来的“扫码看照片”“扫码解封”，会把他的电脑变成你的关联设备。新加坡警方 [2024 年 8 月通报](https://www.police.gov.sg/media-hub/news/2024/20240806_police_advisory_on_the_resurgence_of_social_media_impersonation_scams)过这种做法。
1. 有人催付款、改收款账户、让你保密，用公司系统里登记的号码回拨本人。对方发来的新号码、拉的视频会议、给的链接，都不算核实。据[新加坡警方 2026 年 2 月通报](https://www.police.gov.sg/Media-Hub/News/2026/02/20260226_police_advisory_on_scams_involving_impersonation_of_companies_on_whatsapp)，2025 年 1 月以来至少 10 宗假高管案，损失至少 S$13.5 million。
1. 老板也会被骗。2026 年 4 月新加坡一宗案子，CEO 本人接到假“总部主席”的电话，再让 CFO 转款 US$36.3 million（[新加坡警方 2026 年 5 月通报](https://www.police.gov.sg/Media-Hub/News/2026/05/20260520_operation_frontier_iii_joint_two_month_crackdown_on_transnational_scams)）。付款规矩对老板同样生效。
1. 付款截图不算到账，只看自己的银行后台。
1. 网页让你“按 Win + R 粘贴”“打开终端运行”来通过验证，关掉页面。真的验证码不需要运行命令。
1. 软件只从自己输入网址的官网更新。“Zoom 版本过旧，请下载补丁”是针对研发最常见的借口之一。
1. 文件弹出“启用内容”“启用编辑”，关掉。ZIP、快捷方式、`.exe`、`.apk` 附件不打开，发给 IT。熟人发来的也一样，熟人的账号可能已被盗。
1. 自称银行、政府、平台客服、IT 支持的人要你共享屏幕或装远程控制软件，挂断，从官网找号码回拨。
1. 密码、验证码、身份证照片、银行卡、客户名单不发在群里，也不写在纸上或文档里。
1. 往 AI 工具里贴内容前，删掉用户姓名、手机、邮箱和未发布的数字。
1. 离开座位锁屏。Mac：`Control + Command + Q`。Windows：`Win + L`。
1. 账号被盗：在另一台干净设备上改密码，退出所有关联设备，再通知常联系的人“收到我要钱的消息都是假的”。
1. 付了可疑的款：马上打银行电话申请拦截，然后报警。新加坡警方热线 1800-255-0000，紧急 999；中国 110 或 96110。
1. 电脑可能中毒：断网，不关机，不自己重装，交给 IT。
1. 被骗后冒出来的“追款公司”“账号恢复专家”是第二轮骗局，不交钱，不交验证码。

---

2026 年 11 月 3 日初稿，11 月 4 日、11 月 24 日、12 月 20 日修订。事实来自：[Bybit 失窃事件](/research/bybit-security-investigation/)、[币安热钱包安全事件](/research/binance-hot-wallet-incident-2026-10/)、[诱骗研发人员安装恶意软件](/research/developer-social-engineering/)、[群晖 NAS 勒索事件](/research/synology-nas-security/)，以及新加坡警方的诈骗通报。11 月 24 日对照 [CSA Cyber Essentials](/research/csa-cyber-essentials-2025/)、[NCSC 指南](/research/ncsc-small-org-phishing-2026/)和 [Lissy93 个人安全清单](/research/lissy93-personal-security-checklist/)补了六项；12 月 20 日按 Lissy93 改了备份码的存放位置。菜单路径没有在每个产品里逐一核对，网银菜单因银行而异。本清单不替代受监管行业的合规要求。
