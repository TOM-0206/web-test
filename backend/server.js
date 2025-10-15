// 导入必要的模块
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

// 创建Express应用
const app = express();
const PORT = process.env.PORT || 3001;

// 配置中间件
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// 设置CORS以允许前端请求
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
});

// 处理表单提交的API端点
app.post('/submit-form', (req, res) => {
    try {
        // 获取表单数据
        const { name, email, message } = req.body;
        
        // 简单的验证
        if (!name || !email || !message) {
            return res.status(400).json({ success: false, message: '请填写完整的信息' });
        }
        
        // 在实际应用中，这里应该将数据保存到数据库
        // 例如使用MongoDB、MySQL等
        
        // 模拟数据保存
        console.log('收到表单提交：');
        console.log('姓名:', name);
        console.log('邮箱:', email);
        console.log('留言:', message);
        
        // 返回成功响应
        res.status(200).json({
            success: true,
            message: '感谢您的留言！我们会尽快回复您。',
            data: { name, email, message }
        });
    } catch (error) {
        console.error('处理表单提交时出错:', error);
        res.status(500).json({ success: false, message: '服务器内部错误，请稍后重试' });
    }
});

// 提供静态文件服务（如果需要）
app.use(express.static(path.join(__dirname, '../')));

// 启动服务器
app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
    console.log('表单提交API: POST http://localhost:${PORT}/submit-form');
});