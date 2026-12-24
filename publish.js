// Huangguo Games address publishing page
// Latest addresses use a random prefix with a fixed domain suffix.
var domain = 'pmnupfpdj.cc';

var subdomains = [
    'thu', 'pku', 'fdu', 'sjtu', 'zju', 'nju', 'xmu', 'sysu', 'whu',
    'jlu', 'scu', 'ruc', 'bnu', 'nku', 'tju', 'sdu', 'hust', 'xjtu', 'hit'
];

function getRandomSubdomain() {
    var index = Math.floor(Math.random() * subdomains.length);
    return subdomains[index];
}

function getNewestUrls(count) {
    // Shuffle a copy so the three displayed prefixes are random and unique.
    var pool = subdomains.slice();
    for (var i = pool.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var temp = pool[i];
        pool[i] = pool[j];
        pool[j] = temp;
    }
    return pool.slice(0, count).map(function (prefix) {
        return 'https://' + prefix + '.' + domain + '/';
    });
}

var newestUrls = getNewestUrls(3);
var backupUrls = [
    'https://huangguogames.github.io/',
    'https://huangguogames.pages.dev/'
];
var officialEmail = 'huangguogame@gmail.com';
var foreverUrls = [
    'https://huangguo.games/',
    'https://hggame1.com/'
];
var notices = [
    '我们推荐 PC 和 Android 用户使用 Chrome 浏览器访问；iPhone 用户建议使用 Safari 浏览器访问。',
    '请通过本页面提供的最新地址或备用入口访问黄果游戏，并留意网址是否正确。',
    '建议收藏本页面，方便以后快速找到黄果游戏的最新地址。'
];

function createFieldElem(option) {
    var fieldElem = document.createElement('section');
    fieldElem.className = 'field' + (option.classStr ? ' ' + option.classStr : '');

    var titleElem = document.createElement('h4');
    titleElem.className = 'title';
    titleElem.textContent = option.title;
    fieldElem.appendChild(titleElem);

    var ulElem = document.createElement('ul');
    (option.items || []).forEach(function (item) {
        var liElem = document.createElement('li');
        if (option.plainText) {
            liElem.textContent = item;
        } else {
            var linkElem = document.createElement('a');
            linkElem.href = item;
            linkElem.textContent = item;
            linkElem.target = '_blank';
            linkElem.rel = 'noopener noreferrer';
            liElem.appendChild(linkElem);
        }
        ulElem.appendChild(liElem);
    });

    if (option.text) {
        var textElem = document.createElement('li');
        textElem.className = 'text';
        textElem.textContent = option.text;
        ulElem.appendChild(textElem);
    }

    fieldElem.appendChild(ulElem);
    return fieldElem;
}

window.addEventListener('DOMContentLoaded', function () {
    var mainElem = document.getElementById('main');

    var logoElem = document.createElement('div');
    logoElem.className = 'brand';
    logoElem.id = 'logo';
    var logoImg = document.createElement('img');
    logoImg.src = 'logo.png?v=5';
    logoImg.alt = '黄果游戏 HUANGGUO GAMES';
    logoImg.width = 180;
    logoElem.appendChild(logoImg);
    mainElem.appendChild(logoElem);

    // Keep the original page structure: logo + six information cards.
    mainElem.appendChild(createFieldElem({
        title: 'Ctrl+D 收藏此页，永不迷路',
        items: [],
        text: '建议收藏黄果游戏地址发布页'
    }));

    mainElem.appendChild(createFieldElem({
        title: '最新地址',
        items: newestUrls,
        text: '请使用 https:// 协议访问黄果游戏'
    }));

    mainElem.appendChild(createFieldElem({
        title: '由于风控原因，网址可能无法访问\n务必保存下面所有地址发布页',
        items: backupUrls,
        text: '主入口无法访问时，可尝试以上备用入口'
    }));

    mainElem.appendChild(createFieldElem({
        title: '发送邮件获得最新地址',
        items: [officialEmail],
        plainText: true
    }));

    mainElem.appendChild(createFieldElem({
        title: '永久地址',
        items: foreverUrls
    }));

    mainElem.appendChild(createFieldElem({
        title: '注意事项',
        items: notices,
        plainText: true,
        classStr: 'desc'
    }));
});
