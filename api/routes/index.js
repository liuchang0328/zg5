var express = require('express');
var multiparty = require('multiparty');
let { Op } = require("sequelize")
var { User, Category, Product, ProductSku, Order, OrderItem, OrderLog, AfterSale, FinancialRecord, SystemConfig, Dictionary } = require("../model/db")
var jwt = require("jsonwebtoken");
var router = express.Router();

// 中间件：验证token
function verifyToken(req, res, next) {
    let token = req.headers.authorization;
    if (!token) {
        return res.send({ code: 401, msg: "未授权访问" });
    }
    try {
        jwt.verify(token, "123456");
        next();
    } catch (error) {
        res.send({ code: 401, msg: "token无效" });
    }
}

// 登录
router.post('/login', async function (req, res, next) {
    let login = req.body
    let { username, password } = login
    let userinfo = await User.findOne({
        where: {
            username,
            password
        }
    })
    if (userinfo) {
        let token = jwt.sign({
            username
        }, "123456", {
            expiresIn: "1h"
        })
        res.send({
            code: 200,
            msg: "登录成功",
            token
        })
    } else {
        res.send({
            code: 400,
            msg: "登录失败"
        })
    }
});

// ==================== 商品管理模块 ====================

/* 商品分类列表 */
router.post('/categories/list', verifyToken, async function(req, res, next) {
    let { parentId, status } = req.body;
    let arr = [];
    if (parentId) {
        arr.push({ parentId });
    }
    if (status !== undefined) {
        arr.push({ status });
    }
    let { rows, count } = await Category.findAndCountAll({
        where: {
            [Op.and]: arr
        },
        order: [['sortOrder', 'ASC']]
    });
    res.send({
        code: 200,
        msg: "请求成功",
        rows,
        total: count
    });
});

/* 商品分类详情 */
router.post('/categories/detail', verifyToken, async function(req, res, next) {
    let { id } = req.body;
    let category = await Category.findByPk(id);
    if (category) {
        res.send({
            code: 200,
            msg: "请求成功",
            data: category
        });
    } else {
        res.send({
            code: 404,
            msg: "分类不存在"
        });
    }
});

/* 新增商品分类 */
router.post('/categories/add', verifyToken, async function(req, res, next) {
    let data = req.body;
    let category = await Category.create(data);
    res.send({
        code: 200,
        msg: "分类创建成功",
        data: category
    });
});

/* 修改商品分类 */
router.post('/categories/update', verifyToken, async function(req, res, next) {
    await Category.update(req.body, {
        where: {
            id: req.body.id
        }
    });
    res.send({
        code: 200,
        msg: "分类修改成功"
    });
});

/* 删除商品分类 */
router.post('/categories/delete', verifyToken, async function(req, res, next) {
    let { id } = req.body;
    await Category.destroy({
        where: {
            id
        }
    });
    res.send({
        code: 200,
        msg: "分类删除成功"
    });
});

/* 商品列表 */
router.post('/products/list', verifyToken, async function(req, res, next) {
    let { page = 1, pageSize = 10, categoryId, status, keyword } = req.body;
    let arr = [];
    if (categoryId) {
        arr.push({ categoryId });
    }
    if (status !== undefined) {
        arr.push({ status });
    }
    if (keyword) {
        arr.push({
            [Op.or]: [
                { productName: { [Op.like]: `%${keyword}%` } },
                { productCode: { [Op.like]: `%${keyword}%` } }
            ]
        });
    }
    let { rows, count } = await Product.findAndCountAll({
        where: {
            [Op.and]: arr
        },
        include: [{ model: Category, as: 'category' }],
        limit: parseInt(pageSize),
        offset: (parseInt(page) - 1) * parseInt(pageSize),
        order: [['created_at', 'DESC']]
    });
    res.send({
        code: 200,
        msg: "请求成功",
        rows,
        total: count,
        page,
        pageSize
    });
});

/* 商品详情 */
router.post('/products/detail', verifyToken, async function(req, res, next) {
    let { id } = req.body;
    let product = await Product.findByPk(id, {
        include: [
            { model: Category, as: 'category' },
            { model: ProductSku, as: 'skus' }
        ]
    });
    if (product) {
        res.send({
            code: 200,
            msg: "请求成功",
            data: product
        });
    } else {
        res.send({
            code: 404,
            msg: "商品不存在"
        });
    }
});

/* 新增商品 */
router.post('/products/add', verifyToken, async function(req, res, next) {
    let data = req.body;
    let product = await Product.create(data);
    res.send({
        code: 200,
        msg: "商品创建成功",
        data: product
    });
});

/* 修改商品 */
router.post('/products/update', verifyToken, async function(req, res, next) {
    await Product.update(req.body, {
        where: {
            id: req.body.id
        }
    });
    res.send({
        code: 200,
        msg: "商品修改成功"
    });
});

/* 删除商品 */
router.post('/products/delete', verifyToken, async function(req, res, next) {
    let { id } = req.body;
    await Product.destroy({
        where: {
            id
        }
    });
    res.send({
        code: 200,
        msg: "商品删除成功"
    });
});

/* 商品SKU列表 */
router.post('/product-skus/list', verifyToken, async function(req, res, next) {
    let { productId } = req.body;
    let arr = [];
    if (productId) {
        arr.push({ productId });
    }
    let { rows } = await ProductSku.findAndCountAll({
        where: {
            [Op.and]: arr
        },
        include: [{ model: Product, as: 'product' }]
    });
    res.send({
        code: 200,
        msg: "请求成功",
        rows
    });
});

/* 新增商品SKU */
router.post('/product-skus/add', verifyToken, async function(req, res, next) {
    let data = req.body;
    let sku = await ProductSku.create(data);
    res.send({
        code: 200,
        msg: "SKU创建成功",
        data: sku
    });
});

/* 修改商品SKU */
router.post('/product-skus/update', verifyToken, async function(req, res, next) {
    await ProductSku.update(req.body, {
        where: {
            id: req.body.id
        }
    });
    res.send({
        code: 200,
        msg: "SKU修改成功"
    });
});

/* 删除商品SKU */
router.post('/product-skus/delete', verifyToken, async function(req, res, next) {
    let { id } = req.body;
    await ProductSku.destroy({
        where: {
            id
        }
    });
    res.send({
        code: 200,
        msg: "SKU删除成功"
    });
});

// ==================== 订单管理模块 ====================

/* 订单列表 */
router.post('/orders/list', verifyToken, async function(req, res, next) {
    let { page = 1, pageSize = 10, orderNo, orderStatus, userId } = req.body;
    let arr = [];
    if (orderNo) {
        arr.push({ orderNo });
    }
    if (orderStatus !== undefined) {
        arr.push({ orderStatus });
    }
    if (userId) {
        arr.push({ userId });
    }
    let { rows, count } = await Order.findAndCountAll({
        where: {
            [Op.and]: arr
        },
        include: [
            { model: User, as: 'user' },
            { model: OrderItem, as: 'items' }
        ],
        limit: parseInt(pageSize),
        offset: (parseInt(page) - 1) * parseInt(pageSize),
        order: [['created_at', 'DESC']]
    });
    res.send({
        code: 200,
        msg: "请求成功",
        rows,
        total: count,
        page,
        pageSize
    });
});

/* 订单详情 */
router.post('/orders/detail', verifyToken, async function(req, res, next) {
    let { id } = req.body;
    let order = await Order.findByPk(id, {
        include: [
            { model: User, as: 'user' },
            { model: OrderItem, as: 'items' },
            { model: OrderLog, as: 'logs' }
        ]
    });
    if (order) {
        res.send({
            code: 200,
            msg: "请求成功",
            data: order
        });
    } else {
        res.send({
            code: 404,
            msg: "订单不存在"
        });
    }
});

/* 新增订单 */
router.post('/orders/add', verifyToken, async function(req, res, next) {
    let data = req.body;
    // 生成订单编号
    data.orderNo = 'ORD' + Date.now() + Math.floor(Math.random() * 1000);
    let order = await Order.create(data);
    res.send({
        code: 200,
        msg: "订单创建成功",
        data: order
    });
});

/* 订单发货 */
router.post('/orders/ship', verifyToken, async function(req, res, next) {
    let { id, logisticsCompany, logisticsNo } = req.body;
    await Order.update({
        orderStatus: 1, // 待收货
        logisticsCompany,
        logisticsNo,
        shipTime: new Date()
    }, {
        where: {
            id
        }
    });
    // 记录操作日志
    await OrderLog.create({
        orderId: id,
        actionType: 'ship',
        actionDesc: '订单发货',
        operatorId: 1, // 这里应该从token中获取用户ID
        operatorName: '系统'
    });
    res.send({
        code: 200,
        msg: "订单发货成功"
    });
});

/* 订单收货 */
router.post('/orders/receive', verifyToken, async function(req, res, next) {
    let { id } = req.body;
    await Order.update({
        orderStatus: 2, // 已完成
        receiveTime: new Date()
    }, {
        where: {
            id
        }
    });
    // 记录操作日志
    await OrderLog.create({
        orderId: id,
        actionType: 'receive',
        actionDesc: '订单收货',
        operatorId: 1,
        operatorName: '系统'
    });
    res.send({
        code: 200,
        msg: "订单收货成功"
    });
});

/* 取消订单 */
router.post('/orders/cancel', verifyToken, async function(req, res, next) {
    let { id } = req.body;
    await Order.update({
        orderStatus: 3 // 已取消
    }, {
        where: {
            id
        }
    });
    // 记录操作日志
    await OrderLog.create({
        orderId: id,
        actionType: 'cancel',
        actionDesc: '订单取消',
        operatorId: 1,
        operatorName: '系统'
    });
    res.send({
        code: 200,
        msg: "订单取消成功"
    });
});

/* 售后列表 */
router.post('/after-sales/list', verifyToken, async function(req, res, next) {
    let { page = 1, pageSize = 10, afterSaleNo, status, userId } = req.body;
    let arr = [];
    if (afterSaleNo) {
        arr.push({ afterSaleNo });
    }
    if (status !== undefined) {
        arr.push({ status });
    }
    if (userId) {
        arr.push({ userId });
    }
    let { rows, count } = await AfterSale.findAndCountAll({
        where: {
            [Op.and]: arr
        },
        include: [{ model: Order, as: 'order' }],
        limit: parseInt(pageSize),
        offset: (parseInt(page) - 1) * parseInt(pageSize),
        order: [['created_at', 'DESC']]
    });
    res.send({
        code: 200,
        msg: "请求成功",
        rows,
        total: count,
        page,
        pageSize
    });
});

/* 新增售后 */
router.post('/after-sales/add', verifyToken, async function(req, res, next) {
    let data = req.body;
    // 生成售后单号
    data.afterSaleNo = 'AS' + Date.now() + Math.floor(Math.random() * 1000);
    let afterSale = await AfterSale.create(data);
    res.send({
        code: 200,
        msg: "售后申请成功",
        data: afterSale
    });
});

/* 审核售后 */
router.post('/after-sales/audit', verifyToken, async function(req, res, next) {
    let { id, status, auditRemark } = req.body;
    await AfterSale.update({
        status,
        auditRemark
    }, {
        where: {
            id
        }
    });
    res.send({
        code: 200,
        msg: "售后审核成功"
    });
});

// ==================== 财务与系统模块 ====================

/* 系统配置列表 */
router.post('/system-configs/list', verifyToken, async function(req, res, next) {
    let { rows } = await SystemConfig.findAndCountAll();
    res.send({
        code: 200,
        msg: "请求成功",
        rows
    });
});

/* 新增/更新系统配置 */
router.post('/system-configs/save', verifyToken, async function(req, res, next) {
    let { configKey, configValue, description } = req.body;
    let config = await SystemConfig.findOne({ where: { configKey } });
    if (config) {
        await config.update({ configValue, description });
        res.send({
            code: 200,
            msg: "配置更新成功",
            data: config
        });
    } else {
        config = await SystemConfig.create({ configKey, configValue, description });
        res.send({
            code: 200,
            msg: "配置创建成功",
            data: config
        });
    }
});

/* 数据字典列表 */
router.post('/dictionaries/list', verifyToken, async function(req, res, next) {
    let { dictType } = req.body;
    let arr = [];
    if (dictType) {
        arr.push({ dictType });
    }
    let { rows } = await Dictionary.findAndCountAll({
        where: {
            [Op.and]: arr
        },
        order: [['sortOrder', 'ASC']]
    });
    res.send({
        code: 200,
        msg: "请求成功",
        rows
    });
});

/* 新增数据字典 */
router.post('/dictionaries/add', verifyToken, async function(req, res, next) {
    let data = req.body;
    let dictionary = await Dictionary.create(data);
    res.send({
        code: 200,
        msg: "字典创建成功",
        data: dictionary
    });
});

/* 修改数据字典 */
router.post('/dictionaries/update', verifyToken, async function(req, res, next) {
    await Dictionary.update(req.body, {
        where: {
            id: req.body.id
        }
    });
    res.send({
        code: 200,
        msg: "字典修改成功"
    });
});

/* 删除数据字典 */
router.post('/dictionaries/delete', verifyToken, async function(req, res, next) {
    let { id } = req.body;
    await Dictionary.destroy({
        where: {
            id
        }
    });
    res.send({
        code: 200,
        msg: "字典删除成功"
    });
});

/* 收支记录列表 */
router.post('/financial-records/list', verifyToken, async function(req, res, next) {
    let { page = 1, pageSize = 10, type, startDate, endDate } = req.body;
    let arr = [];
    if (type) {
        arr.push({ type });
    }
    if (startDate && endDate) {
        arr.push({
            created_at: {
                [Op.between]: [new Date(startDate), new Date(endDate)]
            }
        });
    }
    let { rows, count } = await FinancialRecord.findAndCountAll({
        where: {
            [Op.and]: arr
        },
        limit: parseInt(pageSize),
        offset: (parseInt(page) - 1) * parseInt(pageSize),
        order: [['created_at', 'DESC']]
    });
    res.send({
        code: 200,
        msg: "请求成功",
        rows,
        total: count,
        page,
        pageSize
    });
});

/* 新增收支记录 */
router.post('/financial-records/add', verifyToken, async function(req, res, next) {
    let data = req.body;
    // 生成记录编号
    data.recordNo = 'FR' + Date.now() + Math.floor(Math.random() * 1000);
    let record = await FinancialRecord.create(data);
    res.send({
        code: 200,
        msg: "记录创建成功",
        data: record
    });
});

module.exports = router;
