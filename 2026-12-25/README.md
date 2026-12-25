# RDMA 经典论文导读 33｜GreedyDual-Size：缓存要按请求数，还是按回源字节优化？

**约 25 分钟 · USITS 1997 经典回顾 · 变长对象、回源成本与淘汰**

上一课 TinyLFU 用频率判断新页是否值得留下。这个判断隐含了一个重要问题：如果对象大小不同，一次命中节省的成本也不同，单靠访问次数还能决定谁该留下吗？今天读一篇经典 Web 缓存论文，学习如何把容量与回源成本纳入同一个淘汰规则。

## 1. 先把三种指标分清楚

一个存储 Worker 接到 100 次读：99 次 4 KiB，1 次 64 MiB。假设缓存命中了所有小请求，却没有命中那次大请求。

| 指标 | 计算结果 |
|---|---|
| 请求命中率（Request hit ratio） | 99/100 = 99% |
| 字节命中率（Byte hit ratio） | 396 KiB / 65,932 KiB ≈ 0.60% |
| 后端读取字节（Origin bytes） | 理想整对象回源且无放大时：64 MiB |

这并不意味着 RDMA 的实际吞吐下降了 99%。它说明的是：用户请求大多命中，但大多数有效数据字节仍需回源。若任意一次 4 KiB 未命中会取回 1 MiB 页、后台预读、重试或验证也会读数据，真实的后端字节就不能直接由请求命中率甚至用户字节命中率推出。

**停一下想想：** 如果主要成本来自每次 GET 的固定开销而非流量，你还会只追求高字节命中率吗？

## 2. 今天怎么读（8 分钟）

- [§4 GreedyDual-Size](https://static.usenix.org/publications/library/proceedings/usits97/full_papers/cao/cao_html/node8.html)，PDF 第 8 页（印刷第 7 页）：先理解 H、L、c、s 与 Figure 5 中的淘汰规则。
- [§5.1–5.2 性能指标与实验](https://static.usenix.org/publications/library/proceedings/usits97/full_papers/cao/cao_html/node13.html)，PDF 第 9–12 页：重点看 Figure 6(a)、(c)，区分两个纵轴和实验目标。
- §4.2 的竞争比证明、§5.3–5.4 的延迟/网络路径成本实验先跳过。本课只判断变长对象的容量与成本取舍。

## 3. GreedyDual-Size 怎么决定淘汰谁？

论文定义每个缓存对象 p 的优先级：

<strong>H(p) = L + c(p) / s(p)</strong>

- s(p)：对象占用缓存的字节数。
- c(p)：未命中时把该对象取回的成本，由系统目标定义；例如每次回源的固定成本、传输量或估算延迟。
- L：全局老化基准（inflation value），初始为 0。不是时钟，也不是每秒加一。

一次访问若命中，就把该对象的 H 更新为当前 L + c/s；若未命中，需要回源并腾出空间。每次找 H 最小的对象，令 L 为它的 H，然后淘汰它，直到有足够空间。新对象安装时按最新 L 计算 H。假定对象能放入缓存；大于总容量的对象应走旁路，是工程上另需定义的边界。

**沿一次读数据的路径看：**

1. 客户端通过 RPC 或其他协议请求数据；Worker 查索引和对象版本。
2. 命中：读本地对象并刷新优先级；不必回源。
3. 未命中：向后端发请求，得到字节；缓存策略按照大小和估算成本选牺牲对象。
4. 新对象安装与向客户端返回字节是不同的过程。RDMA 只是可选的数据搬运方式：实际由哪个网卡、CPU、缓冲区参与取决于实现。缓存替换不是 RDMA completion，更不是对象已经安全持久化。
   
下面手算一个容量为 8 MiB 的缓存，成本用自定义单位（不是美元）。为方便，大小用 MiB 代替字节，统一缩放不影响排序。

| 对象 | 容量 | 回源成本 | 初始 H（L=0） |
|---|---:|---:|---:|
| A | 1 MiB | 10 | 10 |
| B | 4 MiB | 16 | 4 |
| C | 3 MiB | 3 | 1 |

新读对象 D（4 MiB，成本 20）。先淘汰 C，L=1，只腾出 3 MiB；还需空间，淘汰 B，L=4；随后 D 的 H=4+20/4=9。A 留下，D 安装，空闲 3 MiB。

如果 A 此后命中，它的 H 刷新为 4+10=14；没有被访问的旧对象不会跟着加分。这样，近期访问和单位容量成本都会影响排名。这个规则没有直接计数频率，也不是 TinyLFU 的准入比较；它在论文中是淘汰策略，不能简单等同于最大化未来收益的最优装包。

## 4. 读 Figure 6：命中更多请求，不一定命中更多字节

实验是历史 Web 访问轨迹回放（不是 RDMA、不是现代对象存储实测）。论文按 Boston University、Virginia Tech、DEC-U1、DEC-U2 四组求平均；对每组，用相同轨迹与容量比较 LRU、Size、LRV 和两种 GreedyDual-Size。容量取不同对象总大小的 0.05%、0.5%、5%、10%、20%。例如 DEC-U1 的 8/29–9/4 单段包含 633,881 次请求、512 客户端、9.21 GB；5% 容量约 461 MB。图的 DEC-U1 曲线是多段平均，不是这一段单独结果。

<figure class="paper-excerpt">
<img src="fig6c-gd-size.png" alt="论文 Figure 6(c)：四组轨迹的字节命中率随相对缓存容量变化，含五种算法的原始图例">
<figcaption>原文 Figure 6(c)，PDF 第 12 页（印刷第 11 页）。保留字节命中率面板、完整坐标及同页图例；省略重复的 (a)、(b) 面板，方便聚焦本课问题。<a href="https://www.usenix.org/legacy/publications/library/proceedings/usits97/full_papers/cao/cao.pdf#page=12">原文定位</a>。<span class="paper-excerpt-analysis">先看第三组 DEC-U1 或第二组 Virginia Tech，横轴 5% 相同容量，纵轴是字节比例（0.2 即 20%），方块虚线 GD-Size(1) 与空心三角 GD-Size(packets) 的差距才是要读的证据。</span></figcaption>
</figure>

- **GD-Size(1)**：c=1，每次未命中成本相同。基础分 c/s 更偏爱小对象；原文 §5.2 报告它的请求命中率在各组比较中领先。
- **GD-Size(packets)**：c=2+s/536，用当时 536 字节 TCP 段及固定两包估计一次未命中的网络包数。代入得 c/s=2/s+1/536，大小带来的偏向减弱。不是现代 TCP 的固定 MSS，也不是 RDMA 包数模型。
- **从图读数（近似）**：Virginia Tech 在相对容量 5% 时，GD-Size(1) 字节命中约 17%，GD-Size(packets) 约 22%。DEC-U1 大约 25% 对 27%。论文报告 packets 方案总体字节命中表现最好，Virginia Tech 的 LRV 则有优势（使用了轨迹分布的预先信息）。
- 论文说 GD-Size(1) 在 5% 容量时可实现超过最大可达请求命中率的 95%。注意分母是无限大缓存下的上限，不是所有请求的 95%。

因此同一套优先级规则，只要改变 c 的定义，就可能改变你优化的系统目标。图没有证明 packets 一定降低现代云账单、降低 P99 或提高 RDMA 带宽；它也没有测页放大、并发安装与一致性。

## 5. 放回现代分布式存储：该怎么定义成本？

当缓存对象是 4 KiB 页和 1 MiB 段，成本应先对应你要减少的真实资源。若目标是减少后端支出，可以从一个估算式出发：

<code>c = 每次回源请求的成本 + 预计后端字节 × 单位字节成本</code>

这里的大小 s 是驻留缓存的字节；后端字节可能大于 s，例如未命中引发整页或整段加载。两者不能偷换。若目标是延迟，改成可观测的回源等待指标；不要将毫秒、美元、字节不经归一化直接相加。即使都是 1 MiB，缓存从哪个数据源读取、是否经跨区域网络、部分命中、预读或重试都可能改变回源成本。

建议先做一个不改 RDMA 协议的轨迹回放：固定请求序列、容量（按字节）、一致性、预读、并发与页大小，分别比较 LRU、等请求成本、估算回源成本的策略。记录请求命中率、有用字节命中率、真实后端请求/字节、缓存占用、淘汰次数和成本估算；最后再测真实 I/O 的 P99 与 CPU。对于固定大小页，大小项可以抵消，但不同后端的回源成本仍可能不同。正在被读、注册内存仍被 DMA 使用或版本正在失效的页必须先遵守生命周期与一致性规则，不能仅凭分数回收。

## 6. 练习（不用网卡）

缓存只能容纳 4 MiB，有四个 1 MiB 对象。随后来了一个 4 MiB 新对象 X。假设 L=0，旧对象每个回源成本为 4，X 的成本为 8。

1. 旧对象、X 的初始基础分各是多少？
2. 按论文淘汰算法，X 会不会由于基础分低而被拒绝？
3. 如果真正的目标是避免新扫描对象污染热点，应再考虑什么？

<details><summary>展开参考答案</summary><p>旧对象基础分 4，X 基础分 2。论文算法并不是准入门槛：为了放入 X，四个对象都需淘汰；淘汰时 L 升为 4，X 安装后的 H 为 6。如果不想让一次性扫描替换整个缓存，应在替换之前再做独立准入决策，例如考虑 X 的近期重用、全部牺牲对象的预期损失或旁路读取。只比较 X 和任一旧对象是不够的。所有比较还须明确计量单位和读缓冲区生命周期。</p></details>

## 7. 原文与下一课

Pei Cao（University of Wisconsin, Madison）、Sandy Irani（University of California, Irvine）。*Cost-Aware WWW Proxy Caching Algorithms*，USENIX Symposium on Internet Technologies and Systems (USITS '97)，1997 年 12 月 8–11 日，Monterey, California。

[USENIX 正式出版页](https://www.usenix.org/conference/usits-97/cost-aware-www-proxy-caching-algorithms) · [原文 PDF](https://www.usenix.org/legacy/publications/library/proceedings/usits97/full_papers/cao/cao.pdf) · [HTML 全文](https://static.usenix.org/publications/library/proceedings/usits97/full_papers/cao/cao_html/cao.html)。阅读范围为 §4.1、§5.1–5.2、Table 1 与 Figure 6。未核实当年论文对第三方公开再分发全文的授权；仅引用为分析所需的 Figure 6(c) 和对应图例，标注出处，不复制全文或其余实验图。参见 [USENIX 作者版权说明](https://www.usenix.org/production-faq)。未发现本文明确授权的源码或报告备份，不宣称已归档。

下一课：如果缓存读入和后端加载是并发的，多个请求同时缺同一页，该如何合并它们的回源工作？
