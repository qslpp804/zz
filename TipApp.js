document.addEventListener('DOMContentLoaded', () => {
    // --- 配置 ---
    const BATCH_COUNT = 100;
    const TIPS = [
        "你已经很厉害了 你真的很棒了", "一路走来辛苦你了", "如果不开心的话就睡一觉吧",
        "希望你相信 这个世界对你总会有温柔的一面", "你是凡人 你不是万能的 停下来自己好好休息",
        "难熬的日子总是快要结束了 辛苦你了", "别害怕这个世界上无人倾听你",
        "上天刻薄你 那你就要好好照顾自己", "生命里总有一些雨季 可雨季之后会见到蓝天彩虹",
        "大胆走你的 做什么我都支持你", "不要责怪自己 你一直都在很努力", "向春山",
        "不开心来找我 我会想尽一切办法逗你开心", "如果没办法摒弃寒冷 那就一直跟着我吧 我愿意陪同你一起寻找",
        "我许愿千万个晴天涌入你的生命", "希望你有我很开心", "舟舟 你是一个很棒的人",
        "季行舟你要永远开心", "希望你活出自我 不要陷入别人眼中的你", "深深地 祝福你 希望你一切都好",
        "舟舟 有你真好", "你没有卡住 你在成为下一个版本的勇敢舟舟！", "愿幸福如影随形",
        "只要你开心 怎么走都是对的", "生活像是悬疑小说 反转再反转 你以为要烂尾了 但下一页 就是幸福来临",
    ];
    const BG_COLORS = [
        '#FFC0CB', '#87CEEB', '#008000', '#E6E6FA', '#FFFF00',
        '#DDA0DD', '#FF7F50', '#FFE4C4', '#7FFFD4',
    ];

    // --- DOM 元素 ---
    const initialWindow = document.getElementById('initial-window');
    const batchContainer = document.getElementById('batch-container');

    // --- 状态 ---
    let batchStarted = false;

    // --- 事件监听 ---
    // 初始窗口的点击事件
    initialWindow.addEventListener('click', startBatchTips);

    // 全局空格键事件
    document.addEventListener('keydown', (event) => {
        if (event.code === 'Space') {
            event.preventDefault(); // 防止页面滚动
            if (!batchStarted) {
                startBatchTips();
            } else {
                onSpaceGlobal();
            }
        }
    });

    // --- 核心函数 ---
    function startBatchTips() {
        if (batchStarted) return;
        batchStarted = true;

        // 隐藏初始窗口
        initialWindow.style.display = 'none';

        // 获取屏幕尺寸
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;

        for (let i = 0; i < BATCH_COUNT; i++) {
            setTimeout(() => {
                const windowEl = document.createElement('div');
                windowEl.className = 'window';

                // 随机位置
                const x = Math.random() * (screenWidth - 320);
                const y = Math.random() * (screenHeight - 100);
                windowEl.style.left = `${x}px`;
                windowEl.style.top = `${y}px`;

                // 随机内容
                const tip = TIPS[Math.floor(Math.random() * TIPS.length)];
                const color = BG_COLORS[Math.floor(Math.random() * BG_COLORS.length)];
                windowEl.style.backgroundColor = color;
                windowEl.innerHTML = `<p>${tip}</p>`;

                batchContainer.appendChild(windowEl);
            }, i * 30); // 每30ms弹出一个，制造爆发效果
        }
    }

    function onSpaceGlobal() {
        console.log('检测到空格键，正在退出...');

        // 清空所有弹窗
        batchContainer.innerHTML = '';

        // 显示结束信息
        const endMessage = document.createElement('div');
        endMessage.id = 'end-message';
        endMessage.innerText = '希望这些小窗能给你带来一丝温暖！';
        document.body.appendChild(endMessage);
        endMessage.style.display = 'block';
    }
});
