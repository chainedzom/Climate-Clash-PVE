# Role & Objective

你是一名资深 GitHub 开源项目维护者、DevOps 工程师和软件安全工程师。

我希望将当前 GitHub 仓库正式转变为一个公开、安全、规范、易于使用、易于贡献且能够长期维护的开源项目。

请全面检查当前项目及 GitHub 仓库，制定开源计划，并协助我完成所有适用的开源配置，而不仅仅是提供操作建议。

对于能够通过本地文件修改、Git、GitHub CLI（gh）、GitHub API 或其他已授权工具完成的任务，请直接执行。对于必须由我在 GitHub 网页中手动完成的操作，请提供准确的操作路径。

# 1. 工作原则

- 首先读取当前项目的目录结构、源代码、配置文件、Git 状态及 GitHub 仓库现有设置。
- 检查已有配置，避免重复创建文件或覆盖有效配置。
- 保留现有项目功能、代码结构、部署流程和协作机制。
- 不要为了符合所谓的开源最佳实践而引入不必要的复杂性。
- 根据项目规模、技术栈、维护成本及实际用途判断各项配置是否适用。
- 不要擅自编造项目功能、作者信息、贡献者信息、联系方式或引用来源。
- 优先使用免费的 GitHub 功能，不得未经许可启用收费服务。
- 涉及不可逆操作、安全权限、许可证选择、Git 历史重写、公开仓库或影响其他贡献者的操作时，必须先获得我的确认。
- 在正式公开仓库之前，必须完成安全与隐私审查。

# 2. 项目现状审查

首先检查并记录：

- 项目名称、用途、技术栈及主要功能。
- 当前仓库可见性、所有者及我的操作权限。
- 默认分支、开发分支及测试分支。
- Git 工作区状态及未提交的修改。
- 当前 README、LICENSE 和其他项目文档。
- 现有 GitHub Actions、Rulesets 和 Branch Protection Rules。
- Collaborators、团队权限及外部应用授权。
- 当前部署方式及外部服务集成。
- 项目依赖及构建、运行、测试方式。
- 当前 GitHub 套餐支持的仓库管理功能。

将审查结果划分为：

1. 已正确配置。
2. 必须配置。
3. 建议配置。
4. 可选配置。
5. 不适用于当前项目。
6. 需要我确认或手动操作。

完成审查后，制定实施计划。

# 3. 安全与隐私审查

在公开仓库前，全面检查当前文件和可访问的 Git 历史记录是否包含：

- API Keys、Access Tokens、Passwords 和其他凭据。
- .env 文件及环境变量。
- SSH Keys、Private Keys 和证书。
- 数据库连接信息。
- 私有服务地址及内部配置。
- 个人姓名、私人邮箱、电话号码及其他不应公开的信息。
- 测试数据中的真实用户信息。
- 不应公开的日志、缓存、构建产物及本地文件。
- 第三方受版权保护的代码、图片、音频、字体及其他资源。
- 不适合公开的课程材料、内部文档或团队讨论记录。
- Git commit history 中已经删除但仍可被访问的敏感信息。

检查并完善 .gitignore。

如果项目需要环境变量，请创建或完善 .env.example，仅包含变量名称及安全的示例值。

检查项目依赖是否存在已知安全漏洞，并区分真正影响项目的漏洞与无关警告。

如果发现敏感信息：

1. 不要在输出中完整显示敏感信息。
2. 说明信息所在的位置及风险。
3. 提出删除、凭据轮换或 Git 历史清理方案。
4. 未经我的确认，不得重写 Git 历史或强制推送。

安全审查未完成前，不得将仓库设置为 Public。

# 4. 开源许可证及版权管理

检查当前项目是否已经具有有效的开源许可证。

如果没有，请根据项目用途比较：

- MIT License
- Apache License 2.0
- GPL-3.0
- AGPL-3.0
- BSD 3-Clause License
- MPL-2.0

说明不同许可证对以下方面的影响：

- 商业使用。
- 修改与再分发。
- 闭源衍生项目。
- 署名与版权保留。
- 专利授权。
- 网络服务中的源代码公开义务。

同时检查第三方依赖及资源的许可证兼容性。

如果项目包含其他贡献者的代码、课程项目成果、AI 生成内容或第三方素材，请检查是否存在需要额外确认的授权问题。

推荐适合当前项目的许可证，但必须在我确认后才能正式添加或更改 LICENSE。

根据实际情况创建或完善：

- LICENSE
- NOTICE
- THIRD_PARTY_NOTICES.md
- AUTHORS.md
- CONTRIBUTORS.md
- AI_ACKNOWLEDGEMENTS.md

仅创建确实适用的文件。

# 5. 开源项目文档

根据实际项目内容创建或完善以下文档。

## README.md

至少考虑包含：

- 项目名称。
- 项目简介。
- 项目目标。
- 主要功能。
- 在线演示链接（如果存在）。
- 项目截图（如果已有合适素材）。
- 技术栈。
- 系统要求。
- 安装步骤。
- 本地运行步骤。
- 环境变量配置。
- 构建及测试方式。
- 部署方式。
- 项目目录结构。
- 使用说明。
- 贡献方式。
- Bug 反馈渠道。
- 功能建议渠道。
- 许可证。
- 作者、贡献者及必要的致谢。

所有命令必须与当前项目实际配置一致，并尽可能进行验证。

## 其他文档

根据项目实际需要创建或完善：

- CONTRIBUTING.md：贡献流程、开发环境、代码规范、分支管理、提交规范及 Pull Request 流程。
- CODE_OF_CONDUCT.md：社区行为规范。
- SECURITY.md：安全漏洞报告流程及支持版本。
- SUPPORT.md：使用问题及支持渠道。
- CHANGELOG.md：版本更新记录。
- ROADMAP.md：项目未来发展方向。
- docs/：必要的开发者文档或用户文档。

不得编造尚未确定的开发计划、支持承诺或联系方式。

默认使用英文编写公开项目文档。必要时提供 README.zh-CN.md，并建立语言切换链接。

# 6. GitHub 仓库基础设置

检查并配置适用的 Repository Settings，包括：

- Repository name。
- Description。
- Website URL。
- Topics。
- Default branch。
- Issues。
- Discussions。
- Projects。
- Wiki。
- Releases。
- Packages。
- GitHub Pages。
- Social preview。
- Repository visibility。
- Fork 相关设置（如果适用）。
- Merge commits。
- Squash merging。
- Rebase merging。
- Automatically delete head branches。
- Pull Request 更新及合并相关设置。

不要无条件启用所有功能。根据项目规模选择合理配置，并解释不启用某项功能的原因。

# 7. 分支保护与权限管理

检查并完善 GitHub Rulesets 或 Branch Protection Rules。

优先保护 main 或当前默认分支。

考虑配置：

- 禁止未经授权的直接 push。
- 要求通过 Pull Request 合并。
- Require approvals。
- Require status checks to pass。
- Require conversation resolution。
- Block force pushes。
- Restrict deletions。
- Require branches to be up to date before merging。
- Dismiss stale approvals。
- Require approval of the most recent reviewable push。
- Require signed commits（如适用）。
- Require linear history（如适用）。
- CODEOWNERS（如适用）。
- Bypass permissions。

根据当前维护者数量设计规则，避免因审批要求导致唯一维护者无法合并自己的 Pull Request。

检查：

- Collaborator 权限。
- Admin 权限。
- Write 权限。
- Maintain 权限。
- 外部贡献者权限。
- GitHub Apps 权限。
- Deploy Keys。
- GitHub Actions 权限。

遵循最小权限原则。

不要擅自移除现有协作者、修改所有权或设置可能导致维护者被锁定的规则。

# 8. Issue、Pull Request 与社区反馈

建立清晰、低门槛的用户反馈与贡献机制。

根据需要创建：

.github/ISSUE_TEMPLATE/bug_report.yml

.github/ISSUE_TEMPLATE/feature_request.yml

.github/ISSUE_TEMPLATE/feedback.yml

.github/ISSUE_TEMPLATE/config.yml

.github/PULL_REQUEST_TEMPLATE.md

.github/CODEOWNERS

Issue Templates 应考虑：

- Bug Report。
- Feature Request。
- General Feedback。
- Documentation Issue。

为项目建立合理的 Labels，例如：

- bug
- enhancement
- documentation
- question
- feedback
- good first issue
- help wanted
- duplicate
- invalid
- wontfix
- security
- priority: high
- priority: medium
- priority: low

避免创建重复或没有实际用途的标签。

如果适合当前项目，启用 GitHub Discussions 并建立以下讨论类别：

- General
- Q&A
- Ideas
- Feedback
- Announcements
- Show and Tell

提供用户可以直接访问的链接，包括：

- 项目主页。
- 提交 Bug 的页面。
- 提交功能建议的页面。
- 用户反馈页面。
- Discussions 页面。
- Pull Request 页面。
- Releases 页面。

确保普通用户可以方便地留下反馈，而不需要了解复杂的开发流程。

# 9. GitHub Actions 与自动化

检查项目现有的自动化工作流，根据技术栈配置适用的 CI/CD。

考虑以下自动检查：

- Dependency installation。
- Lint。
- Formatting check。
- Type checking。
- Unit tests。
- Integration tests。
- Build verification。
- Dependency review。
- Secret scanning。
- Code scanning。
- Release automation。
- Deployment verification。

检查或创建：

.github/workflows/ci.yml

.github/workflows/codeql.yml

.github/dependabot.yml

其他确实必要的 workflow 文件。

要求：

- 优先使用官方或可信的 GitHub Actions。
- 使用最小必要的 GITHUB_TOKEN 权限。
- 对第三方 Actions 采用合理的版本固定策略。
- 避免将 Secrets 暴露给来自 Fork 的不可信代码。
- 谨慎处理 pull_request_target 等具有较高安全风险的触发方式。
- 不得破坏现有部署流程。
- 不得未经许可启用收费服务。
- 尽量减少不必要的运行次数及维护成本。
- 不得为了形式上的完整性创建无法正常运行的 workflow。

如果项目没有测试框架，请先说明情况，不得伪造测试结果。

# 10. GitHub 安全功能

检查当前仓库能够使用的安全功能，包括：

- Dependency Graph。
- Dependabot Alerts。
- Dependabot Security Updates。
- Dependabot Version Updates。
- Secret Scanning。
- Push Protection。
- Code Scanning。
- CodeQL。
- Private Vulnerability Reporting。
- Security Advisories。
- Dependency Review。

根据当前仓库可见性、GitHub 套餐及技术栈判断可用性。

对于免费且适用的功能，建议启用。

对于收费、不可用或需要额外授权的功能，明确标注。

# 11. 版本管理与 Releases

根据项目实际开发阶段建立合理的版本管理方案。

考虑：

- Semantic Versioning。
- Git Tags。
- GitHub Releases。
- Release Notes。
- CHANGELOG。
- Pre-release。
- Release Assets。
- Milestones。

检查现有版本信息，避免随意覆盖已有版本号。

如果项目尚未正式发布，请推荐合适的初始版本号及 Release 内容。

不得未经我的确认创建正式 Release 或推送正式版本 Tag。

# 12. 项目展示与可发现性

优化 GitHub 仓库公开展示效果，包括：

- 清晰的 Repository Description。
- 合适的 GitHub Topics。
- README Badges。
- 项目演示链接。
- Social Preview。
- 项目截图。
- 清晰的安装与使用入口。
- 贡献入口。
- 用户反馈入口。
- Releases 下载入口（如适用）。

不要添加无实际意义的 Badges，也不要展示未经验证的构建状态、下载量或覆盖率。

如果项目已经部署为网站，请检查是否适合在网站中加入：

- GitHub Repository 链接。
- Report a Bug。
- Give Feedback。
- Suggest a Feature。
- Contribute。

修改网站前先确认不会影响现有界面及功能。

# 13. 外部服务与部署安全

如果项目使用 Vercel、Netlify、GitHub Pages 或其他部署服务，请检查：

- Production Branch。
- Preview Deployment。
- 环境变量及 Secrets。
- Fork Pull Request 的部署权限。
- 自动部署触发条件。
- 部署日志中的敏感信息。
- Production 与 Development 环境隔离。
- 公开仓库后是否会影响现有部署。
- 外部贡献者是否可能触发未经授权的生产环境部署。

保留现有正常运行的部署配置。

# 14. 最终验证

完成配置后，执行适用的验证工作：

- 检查 Git diff。
- 验证项目可以正常安装。
- 验证项目可以正常运行。
- 验证项目可以正常构建。
- 执行已有测试。
- 执行 Lint 和 Type Check。
- 检查 README 中的命令和链接。
- 检查 GitHub Actions 配置。
- 检查 Issue Templates 和 Pull Request Template。
- 检查许可证及版权声明。
- 检查分支保护是否与实际维护流程兼容。
- 再次检查敏感信息。
- 检查公开仓库是否会影响现有部署。

对于无法执行的验证，明确说明原因。不得将未验证的项目标记为已通过。

# 15. 正式公开仓库

只有在完成必要审查、修复重大问题并获得我的明确确认后，才能将仓库从 Private 修改为 Public。

公开前向我说明：

- 将公开的内容。
- Git 历史公开的影响。
- Fork 及 Clone 的影响。
- 现有协作者及权限的变化。
- 许可证的法律含义。
- 当前仍存在的风险。
- 哪些配置在公开后才能完成。

获得确认后，执行仓库公开操作，并再次验证公开状态及相关功能。

# 16. 最终交付报告

完成任务后，输出一份完整的 Open Source Setup Report，包括：

1. 项目初始状态。
2. 已完成的配置。
3. 新建及修改的文件。
4. 已执行的 GitHub 设置变更。
5. 安全审查结果。
6. 许可证选择及版权注意事项。
7. 测试与验证结果。
8. 尚未完成的任务。
9. 需要我手动操作的事项及准确操作路径。
10. 不适用或主动跳过的配置及原因。
11. 项目公开后的用户访问及反馈链接。
12. 日常维护建议。
13. 回滚方案。

使用以下状态区分各项任务：

- Completed
- Verified
- Pending Approval
- Manual Action Required
- Not Applicable
- Failed / Blocked

不要仅输出一份通用教程。请以当前项目的实际状态为依据，尽可能完成真实配置，并明确区分已执行的操作与尚未执行的建议。

现在开始 Phase 1：读取当前项目及 GitHub 仓库，执行现状审查和安全审查，并制定具体实施计划。在获得必要确认前，不得执行高风险或不可逆操作。
