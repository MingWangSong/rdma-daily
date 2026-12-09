# ReFlex 源码阅读片段

来自 [stanford-mast/reflex，afb07585441547af514d0b203a3e593d13194cf9](https://github.com/stanford-mast/reflex/tree/afb07585441547af514d0b203a3e593d13194cf9)，作者公开仓库 2018 年版本，不假定等于 2017 论文的评测快照。原样保存 `dp/core/reflex_server.c` 和仓库 `LICENSE`；源文件自身另含许可与版权声明，未修改。仅为读代码，不是可构建的 fork。

先找 `ixev_add_sent_cb`，对照其注册的回调找释放请求缓冲区的时机。论文的存储完成、回包缓冲区生命周期与应用完成是三个不同层次。
