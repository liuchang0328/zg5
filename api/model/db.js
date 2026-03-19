let { Sequelize, DataTypes } = require("sequelize")

// 创建数据库连接
let se = new Sequelize("zg5xm", "root", "root", {
    host: "localhost",
    dialect: "mysql",
    logging: false,
    dialectOptions: {
        charset: 'utf8mb4'
    }
})

// ==================== 1. 用户模块 ====================

// 用户表 - 仅用于登录
let User = se.define("User", {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true, comment: "用户ID" },
    username: { type: DataTypes.STRING(50), allowNull: false, unique: true, comment: "用户名" },
    password: { type: DataTypes.STRING(255), allowNull: false, comment: "密码" },
    nickname: { type: DataTypes.STRING(50), comment: "昵称" },
    status: { type: DataTypes.TINYINT.UNSIGNED, defaultValue: 1, comment: "状态:0-禁用,1-启用" }
}, {
    tableName: "users",
    timestamps: true,

})

// ==================== 2. 商品管理模块 ====================

// 商品分类表
let Category = se.define("Category", {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true, comment: "分类ID" },
    parentId: { type: DataTypes.BIGINT.UNSIGNED, defaultValue: 0, comment: "父级ID" },
    categoryName: { type: DataTypes.STRING(100), allowNull: false, comment: "分类名称" },
    level: { type: DataTypes.TINYINT.UNSIGNED, defaultValue: 1, comment: "层级" },
    icon: { type: DataTypes.STRING(255), comment: "图标" },
    image: { type: DataTypes.STRING(255), comment: "分类图片" },
    sortOrder: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 0, comment: "排序" },
    status: { type: DataTypes.TINYINT.UNSIGNED, defaultValue: 1, comment: "状态" }
}, {
    tableName: "categories",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at"
})

// 商品表(SPU)
let Product = se.define("Product", {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true, comment: "商品ID" },
    productCode: { type: DataTypes.STRING(50), allowNull: false, unique: true, comment: "商品编码" },
    productName: { type: DataTypes.STRING(200), allowNull: false, comment: "商品名称" },
    categoryId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, comment: "分类ID" },
    brand: { type: DataTypes.STRING(100), comment: "品牌" },
    mainImage: { type: DataTypes.STRING(255), comment: "主图" },
    images: { type: DataTypes.JSON, comment: "图片列表" },
    description: { type: DataTypes.TEXT('long'), comment: "商品详情" },
    status: { type: DataTypes.TINYINT.UNSIGNED, defaultValue: 0, comment: "状态:0-下架,1-上架" },
    isHot: { type: DataTypes.TINYINT.UNSIGNED, defaultValue: 0, comment: "是否热销" },
    isNew: { type: DataTypes.TINYINT.UNSIGNED, defaultValue: 0, comment: "是否新品" },
    isRecommend: { type: DataTypes.TINYINT.UNSIGNED, defaultValue: 0, comment: "是否推荐" },
    sortOrder: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 0, comment: "排序" },
    viewCount: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 0, comment: "浏览量" },
    salesCount: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 0, comment: "销量" }
}, {
    tableName: "products",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at"
})

// 商品SKU表
let ProductSku = se.define("ProductSku", {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true, comment: "SKU ID" },
    productId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, comment: "商品ID" },
    skuCode: { type: DataTypes.STRING(50), allowNull: false, unique: true, comment: "SKU编码" },
    skuName: { type: DataTypes.STRING(200), allowNull: false, comment: "SKU名称" },
    specifications: { type: DataTypes.JSON, allowNull: false, comment: "规格属性" },
    price: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0.00, comment: "销售价" },
    originalPrice: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0.00, comment: "原价" },
    costPrice: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0.00, comment: "成本价" },
    stock: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 0, comment: "库存" },
    stockWarning: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 10, comment: "库存预警值" },
    image: { type: DataTypes.STRING(255), comment: "SKU图片" },
    status: { type: DataTypes.TINYINT.UNSIGNED, defaultValue: 1, comment: "状态" }
}, {
    tableName: "product_skus",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at"
})

// ==================== 3. 订单管理模块 ====================

// 订单表
let Order = se.define("Order", {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true, comment: "订单ID" },
    orderNo: { type: DataTypes.STRING(32), allowNull: false, unique: true, comment: "订单编号" },
    userId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, comment: "用户ID" },
    orderStatus: { type: DataTypes.TINYINT.UNSIGNED, defaultValue: 0, comment: "订单状态:0-待发货,1-待收货,2-已完成,3-已取消" },
    totalAmount: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0.00, comment: "商品总金额" },
    discountAmount: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0.00, comment: "优惠金额" },
    freightAmount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0.00, comment: "运费" },
    finalAmount: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0.00, comment: "最终金额" },
    receiverName: { type: DataTypes.STRING(50), comment: "收货人姓名" },
    receiverPhone: { type: DataTypes.STRING(20), comment: "收货人电话" },
    receiverAddress: { type: DataTypes.STRING(255), comment: "收货地址" },
    logisticsCompany: { type: DataTypes.STRING(50), comment: "物流公司" },
    logisticsNo: { type: DataTypes.STRING(50), comment: "物流单号" },
    shipTime: { type: DataTypes.DATE, comment: "发货时间" },
    receiveTime: { type: DataTypes.DATE, comment: "收货时间" },
    remark: { type: DataTypes.STRING(500), comment: "备注" }
}, {
    tableName: "orders",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at"
})

// 订单商品明细表
let OrderItem = se.define("OrderItem", {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true, comment: "明细ID" },
    orderId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, comment: "订单ID" },
    productId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, comment: "商品ID" },
    skuId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, comment: "SKU ID" },
    productName: { type: DataTypes.STRING(200), allowNull: false, comment: "商品名称" },
    skuName: { type: DataTypes.STRING(200), allowNull: false, comment: "SKU规格" },
    productImage: { type: DataTypes.STRING(255), comment: "商品图片" },
    price: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0.00, comment: "单价" },
    quantity: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 1, comment: "数量" },
    totalAmount: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0.00, comment: "小计金额" }
}, {
    tableName: "order_items",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false
})

// 订单操作日志表
let OrderLog = se.define("OrderLog", {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true, comment: "日志ID" },
    orderId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, comment: "订单ID" },
    actionType: { type: DataTypes.STRING(50), allowNull: false, comment: "操作类型" },
    actionDesc: { type: DataTypes.STRING(255), allowNull: false, comment: "操作描述" },
    operatorId: { type: DataTypes.BIGINT.UNSIGNED, comment: "操作人ID" },
    operatorName: { type: DataTypes.STRING(50), comment: "操作人姓名" }
}, {
    tableName: "order_logs",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false
})

// 售后订单表
let AfterSale = se.define("AfterSale", {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true, comment: "售后ID" },
    afterSaleNo: { type: DataTypes.STRING(32), allowNull: false, unique: true, comment: "售后单号" },
    orderId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, comment: "订单ID" },
    orderItemId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, comment: "订单明细ID" },
    userId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, comment: "用户ID" },
    type: { type: DataTypes.TINYINT.UNSIGNED, allowNull: false, comment: "售后类型:1-退货,2-换货" },
    status: { type: DataTypes.TINYINT.UNSIGNED, defaultValue: 0, comment: "状态:0-待审核,1-审核通过,2-审核拒绝,3-已完成" },
    reason: { type: DataTypes.STRING(255), allowNull: false, comment: "售后原因" },
    description: { type: DataTypes.TEXT, comment: "问题描述" },
    images: { type: DataTypes.JSON, comment: "凭证图片" },
    auditRemark: { type: DataTypes.STRING(255), comment: "审核备注" }
}, {
    tableName: "after_sales",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at"
})

// ==================== 4. 财务与系统模块 ====================

// 收支记录表
let FinancialRecord = se.define("FinancialRecord", {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true, comment: "记录ID" },
    recordNo: { type: DataTypes.STRING(32), allowNull: false, unique: true, comment: "记录编号" },
    type: { type: DataTypes.TINYINT.UNSIGNED, allowNull: false, comment: "类型:1-收入,2-支出" },
    category: { type: DataTypes.STRING(50), allowNull: false, comment: "收支类别" },
    amount: { type: DataTypes.DECIMAL(12, 2), defaultValue: 0.00, comment: "金额" },
    relatedOrderNo: { type: DataTypes.STRING(32), comment: "关联订单号" },
    remark: { type: DataTypes.STRING(255), comment: "备注" }
}, {
    tableName: "financial_records",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: false
})

// 系统配置表
let SystemConfig = se.define("SystemConfig", {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true, comment: "配置ID" },
    configKey: { type: DataTypes.STRING(100), allowNull: false, unique: true, comment: "配置键" },
    configValue: { type: DataTypes.TEXT, comment: "配置值" },
    description: { type: DataTypes.STRING(255), comment: "配置说明" }
}, {
    tableName: "system_configs",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at"
})

// 数据字典表
let Dictionary = se.define("Dictionary", {
    id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true, comment: "字典ID" },
    dictType: { type: DataTypes.STRING(50), allowNull: false, comment: "字典类型" },
    dictCode: { type: DataTypes.STRING(50), allowNull: false, comment: "字典编码" },
    dictName: { type: DataTypes.STRING(100), allowNull: false, comment: "字典名称" },
    dictValue: { type: DataTypes.STRING(100), comment: "字典值" },
    sortOrder: { type: DataTypes.INTEGER.UNSIGNED, defaultValue: 0, comment: "排序" },
    status: { type: DataTypes.TINYINT.UNSIGNED, defaultValue: 1, comment: "状态" }
}, {
    tableName: "dictionaries",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    indexes: [{ unique: true, fields: ['dictType', 'dictCode'] }]
})

// ==================== 5. 建立关联关系 ====================

// 分类-商品 一对多
Category.hasMany(Product, { foreignKey: 'categoryId', as: 'products' })
Product.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' })

// 商品-SKU 一对多
Product.hasMany(ProductSku, { foreignKey: 'productId', as: 'skus' })
ProductSku.belongsTo(Product, { foreignKey: 'productId', as: 'product' })

// 用户-订单 一对多
User.hasMany(Order, { foreignKey: 'userId', as: 'orders' })
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' })

// 订单-订单项 一对多
Order.hasMany(OrderItem, { foreignKey: 'orderId', as: 'items' })
OrderItem.belongsTo(Order, { foreignKey: 'orderId', as: 'order' })

// 订单-订单日志 一对多
Order.hasMany(OrderLog, { foreignKey: 'orderId', as: 'logs' })
OrderLog.belongsTo(Order, { foreignKey: 'orderId', as: 'order' })

// 订单-售后 一对多
Order.hasMany(AfterSale, { foreignKey: 'orderId', as: 'afterSales' })
AfterSale.belongsTo(Order, { foreignKey: 'orderId', as: 'order' })

// ==================== 6. 同步模型 ====================
se.sync({ alter: true }).then(() => {
    console.log("数据库模型同步成功")
}).catch(err => {
    console.log("数据库模型同步失败", err)
})

// ==================== 7. 导出模型 ====================
module.exports = {
    // 用户模块
    User,
    // 商品模块
    Category, Product, ProductSku,
    // 订单模块
    Order, OrderItem, OrderLog, AfterSale,
    // 财务与系统模块
    FinancialRecord, SystemConfig, Dictionary,
    // Sequelize实例
    sequelize: se
}
