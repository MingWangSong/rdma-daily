# 基准代码阅读备份

源：[Infiniswap/frdma_benchmark @ a4e9bad0a71b22c190c42e7861d5b144fd84e588](https://github.com/Infiniswap/frdma_benchmark/tree/a4e9bad0a71b22c190c42e7861d5b144fd84e588)。论文链接对应的仓库快照，未确认与 2017 年所有实验完全一致。这里只保存带文件级许可声明的三个 C/头文件，原始字节、版权头与声明均保留，按各文件列出的 OpenIB BSD 选项再分发。未发现 README/Makefile 的仓库级授权，未复制。不是独立可构建项目，构建说明看原仓库。

阅读入口：在 `write_bw.c` 找 `use_event`、`ibv_get_cq_event` 和 `ibv_poll_cq`，比较“怎么等到有事”和“怎么取完成”。示例测量与当前生产环境并不等同。
