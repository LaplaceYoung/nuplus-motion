---
format: nuplus.video
version: 1
slug: moss-motion-teaser
title: "MOSS Motion · Release Teaser"
reference:
  publisher: Kimi
  post: "https://x.com/Kimi_Moonshot/status/2113445757185606062"
  sha256: "1a1fc212bc0a82b5455f56ce63e666b28b6f35de3f07aaa631f58e7cd0e0b2c3"
  width: 1920
  height: 1080
  fps: 30
  frames: 721
  video_duration_seconds: 24.033333
  audio_duration_seconds: 24.085000
  audio_measured_lufs_i: -17.8
  audio_measured_dbtp: -1.1
  difference_probe:
    tool: ffmpeg-scene
    thresholds: [0.25, 0.34, 0.45]
    # Major visual changes, not certified shot cuts. Do not force every frame into the edit.
    anchors_reference_frames: [68, 195, 225, 326, 360, 556, 567, 630]
    windows_at_0_25:
      - {range: [0, 68], changes: 0, median_gap_frames: null}
      - {range: [68, 195], changes: 43, median_gap_frames: 3}
      - {range: [195, 225], changes: 1, median_gap_frames: null}
      - {range: [225, 326], changes: 34, median_gap_frames: 3}
      - {range: [326, 360], changes: 1, median_gap_frames: null}
      - {range: [360, 460], changes: 50, median_gap_frames: 2}
      - {range: [460, 556], changes: 17, median_gap_frames: 4.5}
      - {range: [556, 567], changes: 1, median_gap_frames: null}
      - {range: [567, 630], changes: 1, median_gap_frames: null}
      - {range: [630, 721], changes: 0, median_gap_frames: null}
target:
  width: 1920
  height: 1080
  fps: 30
  frames: 721
  pixel_format: yuv420p
  audio_sample_rate: 48000
  audio_channels: 2
  editorial_anchors:
    - {frame: 0, key: terminal}
    - {frame: 68, key: scan_collage}
    - {frame: 195, key: hero_material}
    - {frame: 225, key: morph_study}
    - {frame: 315, key: technical_bridge}
    - {frame: 320, key: pearl_ring}
    - {frame: 326, key: spectral_structure}
    - {frame: 360, key: momentum_peak}
    - {frame: 556, key: orbital_bridge}
    - {frame: 567, key: singular_object}
    - {frame: 630, key: brand_lockup}
tokens:
  color:
    noir: "#050707"
    paper: "#E8E9E3"
    code: "#95BCAC"
    alloy: "#A7B1B6"
    brand_ink: "#F8F9F5"
  timing:
    clean_lockup_min_frames: 90
    glitch_pulse_frames: [1, 4]
    microburst_hold_frames: [1, 4]
    late_montage_hold_frames: [5, 11]
  composition:
    anchor_center: [0.5, 0.5]
    chapter_safe_margin_pct: 6
---

# MOSS Motion · Release Teaser

**叙事：一条指令 → 不同物质共享一条运动逻辑 → 收束成 MOSS Motion。** 开头让观众看懂“代码触发影像”，中段让他们看到能力，结尾只记住名字。不是产品教程，也不做轮播式功能卡片。

本文件借鉴 [Google Stitch DESIGN.md 工程格式](https://github.com/google-labs-code/design.md)：开头 YAML 写稳定的可读参数，正文说明这些参数为什么存在、怎么使用。这里是 Nuplus 自用的 **video.md**，不是 Google DESIGN.md 规范兼容文件。YAML 的 `reference` 是核验事实，`target` 与 `tokens` 是本片目标值；纸白、终端绿等色值是再创作建议，不冒充原片测色或官方品牌色。

## 镜头表

时间码按 **30 fps、不丢帧、左闭右开**，末尾 `00:00:24:01` 是排除端（721 帧）。`精确` 表示逐帧检查或首尾检查，`近似` 表示镜头组采样辅以视觉变化检测，不代表每个物体出现于该段第一帧。

| 帧区间 | 时间码 | 原片观察 | MOSS 迁移规则 | 证据 |
| --- | --- | --- | --- | --- |
| 0–67 | 00:00:00:00 → 00:00:02:08 | 米白 CRT，键入密集而细小的字，推近进入屏幕；前段不做强打点。 | 用虚构的生成指令和原创 CRT，保留推近的物理尺度和代码启动的因果关系。不示意真实产品控制台。 | 起点、切点精确；键入因果是设计解读 |
| 68–194 | 00:00:02:08 → 00:00:06:15 | 先图纸与机器，接材质、螺旋、相位分解、冰片；极短蒙太奇间横向终端条保持视觉关联。 | 实拍/扫描感 → 工程线稿 → 原创程序生成材质。保留轮廓和动势的匹配，不直接套原画。 | 组起止精确；事件顺序近似 |
| 195–224 | 00:00:06:15 → 00:00:07:15 | 红球形材质向右挥发，横条开始拖出画外，形成约一秒喘息。 | 保留单主体、右向速度和拖尾；用自己的流体/颗粒。 | 近似 |
| 225–314 | 00:00:07:15 → 00:00:10:15 | 海星/水母、道路、机械、点群与环、部件夹接，实物与合成对象交错。 | 可以换形体，不能丢前后切点共享的轮廓、运动轴或重心。代码条局部盖着物体，而非整屏滤镜。 | 组边界检测，内容采样 |
| 315–325 | 00:00:10:15 → 00:00:10:26 | f315 浅底轴向剖面图，f320 切成颗粒珠环。 | 两次短的形态桥接，为虹彩构件提供静态底色和轮廓锚。 | 两点逐帧实核 |
| 326–359 | 00:00:10:26 → 00:00:12:00 | 虹彩线丝构件在浅底展开；近末端横向切条重新出现。 | 以原创半透明丝束或色散物体作较长停留，积攒下一轮密度。 | f326 逐帧，段尾近似 |
| 360–555 | 00:00:12:00 → 00:00:18:16 | 全片第二个高速段：呼应环、虹膜、色块、生态与结构；后半镜头逐渐拉长，最后回到可识别的地球状圆涡。 | 用密度而非持续摇镜表达加速；后段留更长阅读时间，把分支、涡旋、圆形逐步汇向一处。 | 组边界近似，f555 画面实核 |
| 556–566 | 00:00:18:16 → 00:00:18:27 | 亮底圆涡切为暗底星系孔洞。 | 保留重心从白到黑、同一圆心；不用转场插件。 | 逐帧实核 |
| 567–629 | 00:00:18:27 → 00:00:21:00 | 月球定于暗底中心，光从左上入；临切数帧发生 RGB 分离和横向撕裂，随后复位一帧。 | 用原创中心球体；保留「稳定 → 短促错位 → 清空」；别让球体背景被普通星空动效淹没。 | 逐帧实核 |
| 630–720 | 00:00:21:00 → 00:00:24:01 | 黑底中心白色 KIMI，稳定持有，没在尾字上继续扫粒子。 | 改为 MOSS Motion；清屏后定住近三秒，不加无依据的上线日期、模型版本、价格。 | 逐帧实核 |

## 视觉与运动

**密度是可量化的。** 同一 FFmpeg `scene>0.25` 阈值，中段第一波 f68–194 检出 43 个变化，f360–459 的密度高峰在 100 帧内检出 50 个，变化间距中位数分别是 3 帧与 2 帧；最后黑底 91 帧没有大幅变化。这个数字计算的是图像变化，包含撕裂与切条，不能当成实际镜头数。用于对照密度曲线，不要把每次变化都转成一次硬切。

| 模块 | 可复用做法 | 禁用例 |
| --- | --- | --- |
| 色彩 | 中段纸白/煤黑交替支撑构图；CRT 偏有机暖灰、代码多为压低的绿青。点缀使用具体物体自身的颜色。 | 全片统一加绿色蒙版；满屏霓虹渐变。 |
| 排版 | 终端用等宽，字号只做画面纹理；片尾品牌字以投影缩略到 320px 仍可读为准。层级始终是一主一辅。 | 每个镜头加两行解释、巨大编号、营销 KPI。 |
| 形体 | 一次切换只需共享一项：轮廓、重心、方向、材质结构。用涡、环和分叉做几次可认形态呼应。 | 用相同模板换九张无关素材。 |
| 断裂 | 让条带切真实的画面局部，1–4 帧内解除，用种子决定条高、位置和位移。粒子与轴向一致。 | 每个切点都用相同 VHS 预设；持续抖屏。 |
| 编辑 | 先设帧锚，再把微镜头放进去。第一波早、最高速在 12 秒附近，随后延长观点停留。原片不是从头到尾匀速。 | 平均切成 1 秒一镜，把月球段也剪碎。 |

## 声音

- 原片 AAC 双声道 48 kHz；FFmpeg EBU R128 测得整段 **−17.8 LUFS-I / −1.1 dBTP**。不必把此次镜像编码的电平当成绝对母带标准。
- 原创音轨采用「底噪和键入 → 材质错位短音 → 密度递增 → 稳定低频 → 落版尾韵」。声音只加在叙事转折，不能让每条画面横带都响。参考片不提取、不复用，也不声称知道其分轨、BPM 或合成器。
- 导出 H.264/AAC MP4；独立留原声音轨或合成代码。对照有声与静音：没声也应读出开端、密度峰和结尾；有声时低频不吞标题落点。

## 复现与验收

对齐复测（将变量 `REFERENCE` 和 `OUTPUT` 指向本地参考/成片）：

```sh
ffprobe -v error -count_frames -select_streams v:0 \
  -show_entries stream=width,height,r_frame_rate,nb_read_frames,pix_fmt,duration "$OUTPUT"
ffmpeg -v error -xerror -i "$OUTPUT" -f null -
ffmpeg -hide_banner -i "$REFERENCE" -vf "select='gt(scene,0.25)',showinfo" -an -f null -
ffmpeg -hide_banner -i "$OUTPUT" -vn -af ebur128=peak=true -f null -
```

第三条只辅助定位变化，**不是自动验收**：例如 f630 黑底字标切换的全屏平均差异并不高，但这是片尾最准的编辑锚点。

1. 以帧运行：索引 `n`，秒值 `n/30`。帧锚是剪辑验收约束，不用把 24.085 秒音频容器尾误当视频长度。源生成、剪辑、输出、上传分开执行；绝不依赖在线预览才能重渲染。
2. 先抽 f67/68、f194/195、f359/360、f555/556/567、f629/630 和 f720 看构图与边界，再核对宽度、帧率、实际帧数和完整解码。章节点必须可定位到对应画面。
3. 以原片为节奏参考，成片保持原创替身，不将参考媒体、截图或原声音写入可公开工程或下载包；如果对照结果为风格迁移而非逐像素复刻，应在署名和交付中如实标注。
4. 全屏快速切换和 RGB 刺闪需要单独审查，不用黑白频闪模拟加速。暗部看压缩块、快段看构图断裂、片尾看清晰度和静止时间；实际下载播放后再发布。
5. 引用：[Kimi 原始帖子](https://x.com/Kimi_Moonshot/status/2113445757185606062) · [参考档案](https://claude-motion.com/motion-references/kimi-code-strips-link-machines-nature-and-3d-objects)。时间码依据实核镜像，不套用档案的概括时间线。
