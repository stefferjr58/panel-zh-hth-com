// public/site-helper.js
// 页面提示卡片、关键词徽章和访问说明工具

(function () {
  'use strict';

  // ----- 配置数据 -----
  const SITE_INFO = {
    url: 'https://panel-zh-hth.com',
    keywords: ['hth', 'hth平台', 'hth登录', 'hth官网', 'hth注册', 'hth下载', 'hth备用网址'],
    tip: '请确保使用官方最新入口访问，避免钓鱼站点。如无法打开，请尝试更换网络环境或联系客服获取最新访问地址。'
  };

  const BADGE_COLORS = [
    '#3498db',
    '#e74c3c',
    '#2ecc71',
    '#f39c12',
    '#9b59b6',
    '#1abc9c',
    '#e67e22',
    '#34495e'
  ];

  // 预设卡片数据
  const CARD_DATA = [
    {
      title: '安全访问提醒',
      content: '请通过浏览器直接打开 ' + SITE_INFO.url + ' ，如遇拦截请尝试切换网络或使用备用域名。不要从陌生链接进入。'
    },
    {
      title: '常用功能导航',
      content: '新用户请先完成注册实名，再登录使用完整服务。老用户可直接登录或找回密码。'
    },
    {
      title: '客服与帮助',
      content: '如遇到任何问题，可在页面右下角点击在线客服图标，或发送邮件至 support@' + SITE_INFO.url.replace('https://', '') + ' 。'
    }
  ];

  // ----- 工具函数 -----
  function createElement(tag, attrs, children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [key, value] of Object.entries(attrs)) {
        if (key === 'style' && typeof value === 'object') {
          Object.assign(el.style, value);
        } else if (key === 'class') {
          el.className = value;
        } else {
          el.setAttribute(key, value);
        }
      }
    }
    if (children) {
      if (typeof children === 'string') {
        el.textContent = children;
      } else if (Array.isArray(children)) {
        children.forEach(child => {
          if (typeof child === 'string') {
            el.appendChild(document.createTextNode(child));
          } else if (child instanceof HTMLElement) {
            el.appendChild(child);
          }
        });
      } else if (children instanceof HTMLElement) {
        el.appendChild(children);
      }
    }
    return el;
  }

  // ----- 生成关键词徽章 -----
  function buildBadge(keyword, index) {
    const color = BADGE_COLORS[index % BADGE_COLORS.length];
    return createElement('span', {
      style: {
        display: 'inline-block',
        padding: '4px 10px',
        margin: '4px 6px',
        borderRadius: '12px',
        backgroundColor: color,
        color: '#fff',
        fontSize: '13px',
        fontWeight: 'bold',
        letterSpacing: '0.5px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }
    }, keyword);
  }

  // ----- 生成提示卡片 -----
  function buildCard(title, content) {
    const card = createElement('div', {
      style: {
        backgroundColor: '#ffffff',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '16px 20px',
        marginBottom: '14px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        transition: 'box-shadow 0.2s'
      }
    });

    // 标题
    const titleEl = createElement('h3', {
      style: {
        margin: '0 0 8px 0',
        fontSize: '16px',
        color: '#2c3e50',
        borderLeft: '4px solid #3498db',
        paddingLeft: '10px'
      }
    }, title);
    card.appendChild(titleEl);

    // 内容段落
    const contentEl = createElement('p', {
      style: {
        margin: '0',
        fontSize: '14px',
        lineHeight: '1.6',
        color: '#555'
      }
    }, content);
    card.appendChild(contentEl);

    return card;
  }

  // ----- 生成访问说明区域 -----
  function buildAccessNotice() {
    const container = createElement('div', {
      style: {
        backgroundColor: '#f9f9f9',
        borderRadius: '10px',
        padding: '18px 22px',
        marginTop: '20px',
        border: '1px dashed #aaa'
      }
    });

    const heading = createElement('p', {
      style: {
        margin: '0 0 10px 0',
        fontWeight: 'bold',
        fontSize: '15px',
        color: '#e74c3c'
      }
    }, '⚠ 访问须知');
    container.appendChild(heading);

    const noticeText = createElement('p', {
      style: {
        margin: '0',
        fontSize: '13px',
        color: '#444',
        lineHeight: '1.7'
      }
    }, SITE_INFO.tip);
    container.appendChild(noticeText);

    return container;
  }

  // ----- 组装并插入页面 -----
  function init() {
    // 查找挂载点：优先使用 class="site-helper-container"，否则在 body 末尾追加
    let mount = document.querySelector('.site-helper-container');
    if (!mount) {
      mount = createElement('div', {
        class: 'site-helper-container',
        style: {
          maxWidth: '720px',
          margin: '30px auto',
          padding: '0 16px',
          fontFamily: 'Arial, sans-serif'
        }
      });
      document.body.appendChild(mount);
    }

    // 标题
    const title = createElement('h2', {
      style: {
        fontSize: '22px',
        color: '#2c3e50',
        marginBottom: '16px',
        textAlign: 'center'
      }
    }, '🔍 平台引导');
    mount.appendChild(title);

    // 关键词徽章
    const badgeWrapper = createElement('div', {
      style: {
        textAlign: 'center',
        marginBottom: '20px'
      }
    });
    SITE_INFO.keywords.forEach((kw, idx) => {
      badgeWrapper.appendChild(buildBadge(kw, idx));
    });
    mount.appendChild(badgeWrapper);

    // 提示卡片
    CARD_DATA.forEach(card => {
      mount.appendChild(buildCard(card.title, card.content));
    });

    // 访问说明
    mount.appendChild(buildAccessNotice());

    // 页脚提示
    const footer = createElement('p', {
      style: {
        marginTop: '24px',
        fontSize: '12px',
        color: '#aaa',
        textAlign: 'center'
      }
    }, '提示：以上内容仅为示例参考，请以实际页面信息为准。');
    mount.appendChild(footer);
  }

  // 等待 DOM 加载完成
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();