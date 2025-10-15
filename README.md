# 内容展示网站

这是一个基于HTML、CSS和JavaScript的简单内容展示网站框架。您可以使用这个框架来快速搭建一个用于展示各种内容的网站。

## 网站结构

- `index.html` - 网站的主要HTML结构
- `style.css` - 网站的样式文件
- `script.js` - 网站的交互功能
- `README.md` - 网站说明文档

## 主要功能

1. 响应式设计，适配不同屏幕尺寸
2. 导航菜单和页面滚动功能
3. 内容卡片展示布局
4. 联系表单（带前端验证和用户反馈）
5. 回到顶部按钮
6. 平滑滚动效果

## 如何使用

1. 将所有文件下载到您的本地计算机
2. 使用文本编辑器打开文件进行编辑
3. 替换示例内容为您自己的内容
4. 您可以直接双击`index.html`在浏览器中查看网站效果

## 自定义内容

### 表单提交功能说明

当前网站是一个纯前端静态网站，联系表单目前只实现了前端验证和模拟提交效果。要实现真实的表单提交功能，您需要：

1. 设置一个后端服务器（如Node.js、PHP、Python等）
2. 创建一个API端点来接收表单数据
3. 修改`script.js`文件中的表单提交逻辑，使用fetch或XMLHttpRequest将数据发送到您的后端API

以下是一个简单的fetch提交示例：

```javascript
// 在表单验证通过后替换模拟提交代码
fetch('https://your-backend-api.com/submit-form', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, message }),
})
.then(response => response.json())
.then(data => {
    alert('感谢您的留言！我们会尽快回复您。');
    this.reset();
    // 恢复按钮状态
    if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = '发送';
    }
})
.catch(error => {
    alert('提交失败，请稍后重试。');
    // 恢复按钮状态
    if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = '发送';
    }
});
```

### 修改文本内容

- 打开`index.html`文件
- 找到您想要修改的文本部分并替换为您自己的内容
- 特别注意修改以下部分：
  - 网站标题（在`<title>`标签中）
  - 导航菜单链接文本
  - 各部分的标题和段落文本
  - 内容卡片的标题和描述

### 修改图片

- 当前网站使用了占位图片服务`https://via.placeholder.com/`
- 您可以将这些图片URL替换为您自己的图片URL
- 建议保持相同的图片尺寸比例以确保最佳显示效果

### 修改样式

- 打开`style.css`文件
- 您可以修改颜色、字体、间距等样式属性
- 颜色变量集中在文件顶部，方便整体调整

### 添加更多内容

- 您可以在`index.html`中的`.content-grid`部分添加更多的内容卡片
- 只需复制现有的`.content-card`结构并修改其中的内容即可

## 开发建议

- 推荐使用专业的代码编辑器（如VS Code、Sublime Text等）进行编辑
- 如果您需要更强大的功能，可以考虑集成后端服务或使用框架（如React、Vue等）
- 对于生产环境，建议压缩CSS和JavaScript文件以提高加载速度

## 浏览器兼容性

该网站在以下主流浏览器中测试通过：
- Google Chrome
- Mozilla Firefox
- Apple Safari
- Microsoft Edge

## License

此项目为开源项目，您可以自由使用和修改。