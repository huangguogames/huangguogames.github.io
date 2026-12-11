// Huangguo Games official address page
var officialUrl = 'https://huangguo.games/';
var backupUrls = [
    'https://huangguogames.github.io/',
    'https://huangguogames.pages.dev/'
];
var officialEmail = 'huangguogame@gmail.com';

var notices = [
    '请认准黄果游戏官方域名 huangguo.games，谨防仿冒网站。',
    '建议将本页面加入浏览器收藏夹，方便以后快速找到官方入口。',
    '访问网站时请确认使用 https:// 安全连接。'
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
    logoImg.src = 'logo.png?v=4';
    logoImg.alt = '黄果游戏 HUANGGUO GAMES';
    logoImg.width = 180;
    logoElem.appendChild(logoImg);
    mainElem.appendChild(logoElem);

    mainElem.appendChild(createFieldElem({
        title: 'Ctrl+D 收藏此页，方便下次访问',
        items: [],
        text: '建议收藏黄果游戏官方地址发布页'
    }));

    mainElem.appendChild(createFieldElem({
        title: '官方主站',
        items: [officialUrl],
        text: '黄果游戏官方网站，请认准官方域名'
    }));

    mainElem.appendChild(createFieldElem({
        title: '备用访问入口',
        items: backupUrls,
        text: '主站无法访问时，可尝试以上备用入口'
    }));

    mainElem.appendChild(createFieldElem({
        title: '官方联系邮箱',
        items: [officialEmail],
        plainText: true,
        text: '如需联系黄果游戏，请发送邮件至以上地址'
    }));

    mainElem.appendChild(createFieldElem({
        title: '永久地址',
        items: [officialUrl]
    }));

    mainElem.appendChild(createFieldElem({
        title: '注意事项',
        items: notices,
        plainText: true,
        classStr: 'desc'
    }));
});
