# Personal website maintenance

Work from the repository root. The local preview runs with `python3 backend/server.py` on port 8062.

## Content

- Keep project order and stable IDs in `frontend/projects.json`. Both the résumé and gallery use this catalog.
- Keep Chinese and English descriptions equivalent. Use verified facts and distinguish individual work from team contributions.
- Use public GitHub links for public repositories. Keep credentials, private URLs, internal reports and unpublished performance data out of the public tree.

## Implementation

- The Python server exposes an explicit list of assets. Update that list when adding files served by the backend.
- Preserve the static HTTP fallback, keyboard access, responsive layouts and print styles.
- Render catalog strings with DOM text nodes. Reserve inline SVG templates for repository-owned artwork.
- Use [the skill index](skill.md) to choose the project maintenance or Apple design skill. Run the checks in [README.md](README.md) and review staged changes before committing.

## 可复用的提示词

以下是按用途整理的提示词。运行前先核对本次任务涉及的文件和发布范围。

### 人像与微调

- **职业照**　以正面照片为主要参考，另一张用于核对侧脸和皮肤细节。保留五官比例、肤色、痣和自然纹理。眼睛看向镜头，肩膀稍微转动，用柔和的窗光拍摄。输出方形半身照，头顶留白，适合圆形裁切。去掉截图界面、文字和水印。
- **研究员风格**　以最近的照片为准，保留短发和半透明灰框眼镜，减弱镜片反光。深蓝色运动拉链外套搭白色 T 恤，背景是自然光下轻微虚化的研究空间。表情放松，像同事在工作间隙拍下的照片。
- **脸型**　以运动装照片为底图，只参考西装照的脸部轮廓。脸颊和下颌略微收窄，保留下巴的圆润度。保持眼距、发型、眼镜、服装、光线和构图。
- **嘴部**　只微调嘴唇和嘴角附近的肌肉。双唇轻轻合拢，放松两端向上牵拉的痕迹，保留轻微的不对称和真实唇纹。神态平静、亲切，不露齿。维持其他五官和上一版的脸型。

### 网站与内容

- **个人标志**　用 Edward Li 的首字母 EL 设计紧凑的几何字标。沿用网站蓝色，保持笔画清晰。使用同一份 SVG 作为全站导航标志和 favicon，在 16、32 和 40 像素下检查辨识度。
- **首页与项目**　首页保留个人介绍和五个精选项目。每个项目有可直接打开的独立网址，说明实际功能、技术栈、架构和数据流。根据仓库文档核实已实现的功能，区分个人贡献和团队成果。仅为公开仓库添加外链。
- **简历**　从用户提供的 PDF 核对教育背景、实习时间和技术项目。保留预计毕业日期，去掉可能过期的年级。分别撰写自然的中文和英文，检查打印版。未经确认不展示个人电话和邮箱。
- **本地验收**　先备份当前头像。用本机后端预览首页、项目详情和简历，检查语言切换、链接、窄屏布局和实际加载的头像。确认 Git 忽略本地人像和简历资料。本次仅在本地预览，等用户明确要求发布后再同步公开仓库。
