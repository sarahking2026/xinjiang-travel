const itineraryData = [
    {
        day: 1,
        date: "6月4日",
        theme: "逐疆山海 · 团队集结",
        travel: "深圳直飞乌鲁木齐 (10:00-15:30)，接机后领取自驾SUV，办理入驻。",
        stay: "乌鲁木齐希尔顿酒店 (或万达文华)",
        eat: "欢迎晚宴：新疆特色美食，体验西域第一餐。",
        play: "大巴扎自由行：感受浓郁民族风情，拍摄地标建筑。",
        cloth_m: "上衣：纯色短袖 + 轻薄防晒外套；下装：直筒休闲长裤；鞋子：休闲运动鞋。备注：机场通勤风，舒适简约。",
        cloth_f: "上衣：修身短袖 + 薄开衫/透气防晒衣；下装：高腰阔腿裤/轻薄半身裙；鞋子：小白鞋。备注：简约气质好拍照。",
        img: "assets/day1.png",
        tips: "初到新疆注意补充水分，海拔不高无需担心高反。"
    },
    {
        day: 2,
        date: "6月5日",
        theme: "湖光山色 · 奔赴库尔勒",
        travel: "乌鲁木齐 - 库尔勒 (470km, 约6小时)。途经干沟，感受大漠苍茫。",
        stay: "库尔勒希尔顿欢朋酒店",
        eat: "库尔勒香梨、当地特色烤鱼。",
        play: "博斯腾湖 · 大河口：尽享戈壁中的海洋，感受湖风微醺。",
        cloth_m: "上衣：速干短袖 + 薄款冲锋衣；下装：工装休闲长裤；鞋子：防滑运动徒步鞋。备注：戈壁多风沙，防风优先。",
        cloth_f: "上衣：纯色打底 + 浅色系防风冲锋衣；下装：休闲直筒裤/半身长裙；鞋子：徒步鞋。备注：浅色系最出片。",
        img: "assets/day2.png",
        tips: "长途驾驶注意轮换，进入戈壁区域注意防晒。"
    },
    {
        day: 3,
        date: "6月6日",
        theme: "龟兹古韵 · 漫步库车",
        travel: "库尔勒 - 库车 (280km, 约4小时)。",
        stay: "西悦宿集 · 库车店 (高端精品)",
        eat: "库车大馕、烤包子、老城手工酸奶。",
        play: "库车老城徒步：打卡库车王府、库车大寺，感受千年古城韵味。",
        cloth_m: "上衣：纯色Polo衫/简约长袖衬衫；下装：休闲九分长裤；鞋子：软底休闲平底鞋。备注：干净文艺。",
        cloth_f: "上衣：棉麻衬衫/温柔针织短袖；下装：棉麻阔腿裤/复古碎花长裙；鞋子：软底平底单鞋。备注：复古温柔风。",
        img: "assets/day3.png",
        tips: "老城人文底蕴深厚，适合慢跑/漫步拍摄。"
    },
    {
        day: 4,
        date: "6月7日",
        theme: "独库南段 · 峡谷探秘",
        travel: "库车 - 巴音布鲁克。07:30出发，避开高峰进入独库公路南段。",
        stay: "博雅丽景酒店 · 巴音布鲁克店",
        eat: "黑头羊肉汤、特色手抓饭。",
        play: "克孜尔尕哈烽燧、天山神秘大峡谷（自驾深入）、大小龙池。",
        cloth_m: "上衣：速干短袖 + 加厚防风冲锋衣；下装：耐磨工装长裤；鞋子：防滑登山运动鞋。备注：耐脏实用。",
        cloth_f: "上衣：修身速干短袖 + 防风冲锋衣；下装：束脚工装长裤；鞋子：防滑徒步鞋。备注：利落不拖沓。",
        img: "assets/day4.png",
        tips: "天山神秘大峡谷部分路段需涉水，建议穿防水鞋。"
    },
    {
        day: 5,
        date: "6月8日",
        theme: "天山草原 · 九曲日落",
        travel: "巴音布鲁克核心区游玩，今日不赶路，深度体验。",
        stay: "博雅丽景酒店 (连住)",
        eat: "蒙古族风味餐、新鲜牦牛奶。",
        play: "九曲十八弯落日：看九个太阳的奇迹；天鹅湖生态观察。",
        cloth_m: "上衣：长袖打底 + 加绒卫衣 + 防风冲锋衣；下装：厚款休闲长裤；鞋子：保暖运动鞋。备注：三层叠穿防冻。",
        cloth_f: "上衣：贴身打底 + 软糯针织衫 + 加厚冲锋衣；下装：加厚休闲裤/长裙+保暖袜；鞋子：加厚徒步鞋. 备注：傍晚极冷。",
        img: "assets/day5.png",
        tips: "日落时间较晚（约22:00），建议备好充足能量零食。"
    },
    {
        day: 6,
        date: "6月9日",
        theme: "独库中段 · 幕野轻奢",
        travel: "巴音布鲁克 - 那拉提 (160km, 约3.5小时)。穿越独库中段。",
        stay: "那拉提幕野轻奢民宿 (或柏栎靛青)",
        eat: "哈萨克特色奶茶、马肠子。",
        play: "纵贯天山中段，体验从荒漠到森林草原的垂直自然景观。",
        cloth_m: "上衣：纯色短袖 + 薄款宽松卫衣；下装：休闲直筒长裤；鞋子：日常舒适运动鞋. 备注：松弛户外风。",
        cloth_f: "上衣：简约T恤 + 轻薄针织小外套；下装：高腰休闲裤/森系文艺长裙；鞋子：休闲板鞋. 备注：森林草甸清新感。",
        img: "assets/day6.png",
        tips: "中段盘山路较多，注意控制车速，保持车距。"
    },
    {
        day: 7,
        date: "6月10日",
        theme: "空中草原 · 游牧生活",
        travel: "那拉提景区深度游。体验哈萨克民俗。",
        stay: "那拉提胡白 · 又见阿纳苏民宿",
        eat: "草原下午茶、包尔萨克、野蘑菇。",
        play: "那拉提空中草原：“游牧人家”民俗体验，在雪山下喝下午茶。",
        cloth_m: "上衣：极简纯色T恤 + 宽松衬衫外搭；下装：浅色系休闲长裤；鞋子：舒适休闲鞋. 备注：干净高级。",
        cloth_f: "上衣：碎花温柔小衫/仙气简约短袖；下装：飘逸半身长裙/慵懒阔腿裤；鞋子：浅色系平底鞋. 备注：仙气主打拍照。",
        img: "assets/day7.png",
        tips: "紫外线极强，即便多云也要做好全面防晒。"
    },
    {
        day: 8,
        date: "6月11日",
        theme: "盘龙深处 · 森林漫步",
        travel: "那拉提景区内自驾，探索河谷草原。",
        stay: "那拉提胡白 · 又见阿纳苏 (连住)",
        eat: "当地特色土鸡、野菜宴。",
        play: "盘龙谷道自驾：在原始森林中穿梭；河谷草原徒步。",
        cloth_m: "上衣：纯色短袖 + 随身薄防晒外套；下装：百搭休闲长裤；鞋子：轻便运动鞋. 备注：舒适第一。",
        cloth_f: "上衣：仙气长款连衣裙 + 轻薄防晒外搭；下装：连衣裙一体式；鞋子：软底平底鞋. 备注：花海晨雾最上镜。",
        img: "assets/day8.png",
        tips: "盘龙谷道弯道极多，驾驶员请勿疲劳驾驶。"
    },
    {
        day: 9,
        date: "6月12日",
        theme: "独库北段 · 终极穿越",
        travel: "那拉提 - 独山子 - 乌鲁木齐 (500km)。07:00出发。",
        stay: "乌鲁木齐希尔顿酒店",
        eat: "告别晚宴：新疆海陆空烧烤汇总。",
        play: "哈希勒根达坂：打卡雪墙、隧道；体验“一日历四季”。",
        cloth_m: "上衣：长袖打底 + 厚卫衣 + 加厚冲锋衣；下装：加厚保暖休闲长裤；鞋子：保暖运动鞋. 备注：全程御寒。",
        cloth_f: "上衣：贴身保暖打底 + 厚针织衫 + 防风冲锋衣；下装：加厚长裤/加绒打底裙；鞋子：保暖运动鞋. 备注：高海拔低温。",
        img: "assets/day9.png",
        tips: "独库北段最险峻，如遇限行请保持耐心。"
    },
    {
        day: 10,
        date: "6月13日",
        theme: "天山告别 · 归家旅程",
        travel: "09:00退房还车. 18:00 乌鲁木齐直飞深圳。",
        stay: "温暖的家",
        eat: "市区最后顿地道抓饭，带上干果特产。",
        play: "自由采购：买好熏马肠、果干等特产. 随后前往机场。",
        cloth_m: "上衣：简约宽松卫衣/舒适短袖；下装：宽松休闲长裤；鞋子：百搭运动鞋. 备注：主打轻松舒适。",
        cloth_f: "上衣：宽松简约卫衣/温柔宽松上衣；下装：休闲长裤/简约半身裙；鞋子：小白鞋. 备注：轻松优雅收尾。",
        img: "assets/day10.png",
        tips: "提前2.5小时到机场，预留充足安检时间。"
    }
];

function showSection(sectionId) {
    document.querySelectorAll('section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    window.scrollTo(0, 0);
}

function initDailyItinerary() {
    const switcher = document.getElementById('daySwitcher');
    itineraryData.forEach((item, index) => {
        const btn = document.createElement('div');
        btn.className = `day-btn ${index === 0 ? 'active' : ''}`;
        btn.innerText = `Day ${item.day}`;
        btn.onclick = () => switchDay(index);
        switcher.appendChild(btn);
    });
    renderDay(0);
}

function switchDay(index) {
    const btns = document.querySelectorAll('.day-btn');
    btns.forEach((btn, i) => {
        btn.classList.toggle('active', i === index);
    });
    renderDay(index);
    const activeBtn = btns[index];
    activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

function renderDay(index) {
    const data = itineraryData[index];
    const container = document.getElementById('dayContent');
    
    // Check if image exists, else use hero_bg as fallback
    const imgPath = data.img ? data.img : 'assets/hero_bg.png';
    const bgStyle = `style="background-image: url('${imgPath}')"`;

    container.innerHTML = `
        <div class="day-header-img" ${bgStyle}>
            <div class="day-header-overlay"></div>
        </div>

        <div class="day-info" style="margin-top: 40px; margin-bottom: 20px;">
            <h2 style="font-size: 1.4rem;">${data.date} · ${data.theme}</h2>
        </div>
        
        <div class="card">
            <h3>【行】交通路况</h3>
            <p>${data.travel}</p>
        </div>
        
        <div class="card">
            <h3>【住】酒店参考</h3>
            <p>${data.stay}</p>
        </div>
        
        <div class="card">
            <h3>【吃】当地美食</h3>
            <p>${data.eat}</p>
        </div>
        
        <div class="card">
            <h3>【玩】精华打卡</h3>
            <p>${data.play}</p>
        </div>
        
        <div class="card">
            <h3>【衣】穿搭建议</h3>
            <div style="margin-bottom: 12px; border-bottom: 1px dashed #eee; padding-bottom: 10px;">
                <p class="bold" style="color: var(--accent-gold); margin-bottom: 4px;">♂ 男生穿搭</p>
                <p class="text-small" style="line-height: 1.5;">${data.cloth_m}</p>
            </div>
            <div>
                <p class="bold" style="color: var(--accent-gold); margin-bottom: 4px;">♀ 女生穿搭</p>
                <p class="text-small" style="line-height: 1.5;">${data.cloth_f}</p>
            </div>
        </div>
        
        <div class="card" style="background: var(--primary-blue); border: none;">
            <p class="text-small"><span class="bold">温馨提示：</span>${data.tips}</p>
        </div>
    `;
}

function populateSpecialtySections() {
    // 【住】清单
    const stayContainer = document.querySelector('#spec-stay .content-body');
    stayContainer.innerHTML = `
        <div class="card">
            <h3>酒店汇总清单</h3>
            ${itineraryData.map(d => `<div class="list-item" style="border-bottom: 1px solid #f0f0f0; padding-bottom: 8px;">
                <span class="bold">Day ${d.day}:</span> <span>${d.stay}</span>
            </div>`).join('')}
        </div>
        <div class="card">
            <h3>入住注意事项</h3>
            <div class="list-item"><i>•</i> <span>新疆酒店通常14:00后办理入住，20:00后才算入夜。</span></div>
            <div class="list-item"><i>•</i> <span>多数酒店提供加湿器，建议全程开启。</span></div>
        </div>
    `;

    // 【吃】美食
    const eatContainer = document.querySelector('#spec-eat .content-body');
    eatContainer.innerHTML = `
        <div class="card">
            <h3>新疆必吃合集</h3>
            <div class="list-item"><i>•</i> <span><span class="bold">硬菜：</span>羊肉串、大盘鸡、椒麻鸡、馕坑肉、手抓饭</span></div>
            <div class="list-item"><i>•</i> <span><span class="bold">主食：</span>各式烤馕、拉条子（拌面）、丁丁炒面</span></div>
            <div class="list-item"><i>•</i> <span><span class="bold">甜品：</span>手工冰淇淋、切糕、各类干果、酸奶</span></div>
        </div>
        <div class="card" style="border-left: 4px solid #ff4d4f;">
            <h3>避坑 & 禁忌</h3>
            <p class="text-small">尊重当地习俗，不带非清真食品进入穆斯林餐厅。吃肉后不建议立即喝冰水，易引起腹泻。</p>
        </div>
    `;

    // 【行】路线
    const travelContainer = document.querySelector('#spec-travel .content-body');
    travelContainer.innerHTML = `
        <div class="card">
            <h3>全程总路线</h3>
            <p>乌鲁木齐 → 库尔勒 → 库车 → 巴音布鲁克 → 那拉提 → 独山子 → 乌鲁木齐</p>
        </div>
        <div class="card">
            <h3>行车里程表</h3>
            ${itineraryData.map(d => `<div class="list-item">
                <span class="bold">D${d.day}:</span> <span>${d.travel.split('。')[0]}</span>
            </div>`).join('')}
        </div>
        <div class="card">
            <h3>车队行车规则</h3>
            <div class="list-item"><i>•</i> <span>保持对讲机畅通，编号1-3依次行驶</span></div>
            <div class="list-item"><i>•</i> <span>弯道严禁超车，独库公路保持车距</span></div>
        </div>
    `;

    // 【玩】景点
    const playContainer = document.querySelector('#spec-play .content-body');
    playContainer.innerHTML = `
        <div class="card">
            <h3>全程精华合集</h3>
            <div class="list-item"><i>•</i> <span><span class="bold">博斯腾湖 · 大河口：</span>戈壁中的明珠，尽享湖光山色。</span></div>
            <div class="list-item"><i>•</i> <span><span class="bold">库车老城：</span>穿越千年，感受龟兹古韵与巴扎烟火。</span></div>
            <div class="list-item"><i>•</i> <span><span class="bold">天山神秘大峡谷：</span>红褐色巨大山体，自驾深入探索地表奇观。</span></div>
            <div class="list-item"><i>•</i> <span><span class="bold">巴音布鲁克：</span>九曲十八弯落日，寻找“九个太阳”的瞬间。</span></div>
            <div class="list-item"><i>•</i> <span><span class="bold">那拉提草原：</span>空中草原、盘龙谷道自驾，穿梭林间草甸。</span></div>
            <div class="list-item"><i>•</i> <span><span class="bold">独库公路：</span>穿越一日历四季，打卡哈希勒根达坂雪墙。</span></div>
        </div>
        <div class="card">
            <h3>打卡机位 & 须知</h3>
            <div class="list-item"><i>📸</i> <span><span class="bold">大峡谷：</span>适合低角度仰拍或航拍峡谷纵深感。</span></div>
            <div class="list-item"><i>📸</i> <span><span class="bold">九曲十八弯：</span>落日前1小时到达，需带长焦镜头。</span></div>
            <div class="list-item"><i>⚠️</i> <span>新疆景区较大，建议备好舒适徒步鞋；高海拔区域风大，注意防风。</span></div>
        </div>
    `;

    // 【衣】穿搭
    const clothContainer = document.querySelector('#spec-cloth .content-body');
    clothContainer.innerHTML = `
        <div class="card">
            <h3>男女通用基础物品</h3>
            <div class="list-item"><i>✅</i> <span><span class="bold">防晒：</span>高倍防晒、遮阳帽、墨镜、魔术头巾</span></div>
            <div class="list-item"><i>✅</i> <span><span class="bold">外套：</span>防晒衣1件、加厚冲锋衣1件</span></div>
            <div class="list-item"><i>✅</i> <span><span class="bold">鞋履：</span>防滑运动鞋、软底休闲鞋</span></div>
            <div class="list-item"><i>✅</i> <span><span class="bold">基础：</span>短袖x4、长袖x2、休闲裤x3</span></div>
        </div>
        <div class="card">
            <h3>专属加分配饰</h3>
            <p class="bold">男生：</p>
            <div class="list-item"><i>•</i> <span>简约皮带、防风魔术头巾</span></div>
            <p class="bold" style="margin-top:10px;">女生：</p>
            <div class="list-item"><i>•</i> <span>百搭丝巾、耳饰、发带、保暖打底裤</span></div>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    initDailyItinerary();
    populateSpecialtySections();
});
