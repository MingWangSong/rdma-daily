# 第 20 课｜RDMA READ 多发一点，为什么反而变慢？

25 分钟。读 Kalia、Kaminsky、Andersen 的 ATC 2016 正式论文 §3.5、§5.3.2、Fig. 13(b)。它用每线程的在途窗口对照整机完成数和 PCIe 读，帮助分清软件提交等待、网卡处理与存储后端等待。

- **图上现象：**8 byte RC READ 的 CX3 吞吐在 N=16 左右见顶；Connect-IB 经 N=128 到 N=512 吞吐增益较小，但 PCIe 读继续增多。计数是代理信号，不是直接的缓存未命中记录或 p99 测量。
- **练习：**用相同前台 4 KiB 读和相同后台发起负载对照两档窗口；分别观察提交前等待、提交后完成速率和前台尾延迟。
- [图文导读](https://mingwangsong.github.io/rdma-daily/2026-12-12/) · [正式论文](https://www.usenix.org/system/files/conference/atc16/atc16_paper-kalia.pdf#page=11) · [资料与图源](references/README.md)
