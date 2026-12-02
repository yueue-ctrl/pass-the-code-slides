# Pass the Code Slides

原生 HTML / CSS / JavaScript 幻灯片，无需安装依赖。

运行 `python3 -m http.server 8000`，然后打开 http://localhost:8000。

- 页面始终保持 16:9；右侧短杠支持点击，当前页加粗。
- 空格、右箭头、下箭头到下一页；左箭头、上箭头到上一页。
- 输入框、按钮、链接、可编辑区域不触发翻页。自定义交互区域可添加 `data-slide-interactive`。
- 每页使用独立的 sandbox iframe。切页销毁旧文档，清理其事件、动画及定时器；返回时重新初始化，页内状态不会保留。
- 新增页面：在 `slides/` 创建 HTML，引入 `shared.css` 和 `bridge.js`，并加入 `app.js` 的 `slides` 数组。
- 页内按键逻辑如需阻止翻页，应在 `bridge.js` 之前注册，并调用 `event.preventDefault()`。
- URL 的 `#2` 可直接定位第二页。
