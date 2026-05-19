-- ============================================
-- 数据库测试数据
-- ============================================

-- ----------------------------
-- 1. 用户表
-- ----------------------------
INSERT INTO `users` (`id`, `username`, `password`, `nickname`, `status`, `created_at`, `updated_at`) VALUES
(1, 'admin', '$2a$10$X8Yz1qBv1H5vT5jK5hK5z.9xYZqYZqYZqYZqYZqYZqYZqYZqYZqYZq', '管理员', 1, NOW(), NOW()),
(2, 'user001', '$2a$10$X8Yz1qBv1H5vT5jK5hK5z.9xYZqYZqYZqYZqYZqYZqYZqYZqYZqYZq', '张三', 1, NOW(), NOW()),
(3, 'user002', '$2a$10$X8Yz1qBv1H5vT5jK5hK5z.9xYZqYZqYZqYZqYZqYZqYZqYZqYZqYZq', '李四', 1, NOW(), NOW()),
(4, 'user003', '$2a$10$X8Yz1qBv1H5vT5jK5hK5z.9xYZqYZqYZqYZqYZqYZqYZqYZqYZqYZq', '王五', 1, NOW(), NOW());

-- ----------------------------
-- 2. 商品分类表
-- ----------------------------
INSERT INTO `categories` (`id`, `parentId`, `categoryName`, `level`, `icon`, `image`, `sortOrder`, `status`, `created_at`, `updated_at`) VALUES
(1, 0, '手机数码', 1, 'phone.png', 'category_phone.jpg', 1, 1, NOW(), NOW()),
(2, 0, '电脑办公', 1, 'computer.png', 'category_computer.jpg', 2, 1, NOW(), NOW()),
(3, 0, '服装鞋帽', 1, 'clothes.png', 'category_clothes.jpg', 3, 1, NOW(), NOW()),
(4, 0, '食品生鲜', 1, 'food.png', 'category_food.jpg', 4, 1, NOW(), NOW()),
(5, 1, '智能手机', 2, NULL, NULL, 1, 1, NOW(), NOW()),
(6, 1, '耳机音响', 2, NULL, NULL, 2, 1, NOW(), NOW()),
(7, 2, '笔记本电脑', 2, NULL, NULL, 1, 1, NOW(), NOW()),
(8, 2, '办公设备', 2, NULL, NULL, 2, 1, NOW(), NOW());

-- ----------------------------
-- 3. 商品表(SPU)
-- ----------------------------
INSERT INTO `products` (`id`, `productCode`, `productName`, `categoryId`, `brand`, `mainImage`, `images`, `description`, `status`, `isHot`, `isNew`, `isRecommend`, `sortOrder`, `viewCount`, `salesCount`, `created_at`, `updated_at`) VALUES
(1, 'P001', 'iPhone 15 Pro Max 256GB', 5, 'Apple', '/uploads/iphone15.jpg', '["/uploads/iphone15_1.jpg","/uploads/iphone15_2.jpg"]', 'iPhone 15 Pro Max，钛金属设计，A17 Pro芯片，4800万像素主摄', 1, 1, 0, 1, 1, 1580, 256, NOW(), NOW()),
(2, 'P002', '小米14 Ultra', 5, '小米', '/uploads/xiaomi14.jpg', '["/uploads/xiaomi14_1.jpg"]', '小米14 Ultra，徕卡光学镜头，骁龙8 Gen3处理器', 1, 1, 1, 1, 2, 980, 128, NOW(), NOW()),
(3, 'P003', '华为Mate 60 Pro', 5, '华为', '/uploads/huawei60.jpg', '["/uploads/huawei60_1.jpg"]', '华为Mate 60 Pro，麒麟9000S芯片，XMAGE影像', 1, 0, 1, 0, 3, 756, 89, NOW(), NOW()),
(4, 'P004', 'MacBook Pro 14英寸', 7, 'Apple', '/uploads/macbook14.jpg', '["/uploads/macbook14_1.jpg"]', 'MacBook Pro 14英寸，M3 Pro芯片，视网膜显示屏', 1, 1, 0, 1, 1, 650, 78, NOW(), NOW()),
(5, 'P005', '联想ThinkPad X1 Carbon', 7, '联想', '/uploads/thinkpad.jpg', '["/uploads/thinkpad_1.jpg"]', 'ThinkPad X1 Carbon，轻薄商务本，碳纤维机身', 1, 0, 0, 0, 2, 320, 45, NOW(), NOW()),
(6, 'P006', 'AirPods Pro 2', 6, 'Apple', '/uploads/airpods.jpg', '["/uploads/airpods_1.jpg"]', 'AirPods Pro 2，主动降噪，空间音频', 1, 1, 0, 1, 1, 890, 234, NOW(), NOW());

-- ----------------------------
-- 4. 商品SKU表
-- ----------------------------
INSERT INTO `product_skus` (`id`, `productId`, `skuCode`, `skuName`, `specifications`, `price`, `originalPrice`, `costPrice`, `stock`, `stockWarning`, `image`, `status`, `created_at`, `updated_at`) VALUES
(1, 1, 'SKU-IP15PM-BLK-256', 'iPhone 15 Pro Max 黑色 256GB', '{"颜色": "黑色", "内存": "256GB"}', 9999.00, 10999.00, 8500.00, 100, 10, '/uploads/iphone15_black.jpg', 1, NOW(), NOW()),
(2, 1, 'SKU-IP15PM-WHT-256', 'iPhone 15 Pro Max 白色 256GB', '{"颜色": "白色", "内存": "256GB"}', 9999.00, 10999.00, 8500.00, 80, 10, '/uploads/iphone15_white.jpg', 1, NOW(), NOW()),
(3, 1, 'SKU-IP15PM-BLK-512', 'iPhone 15 Pro Max 黑色 512GB', '{"颜色": "黑色", "内存": "512GB"}', 11999.00, 12999.00, 10200.00, 50, 10, '/uploads/iphone15_black.jpg', 1, NOW(), NOW()),
(4, 2, 'SKU-XM14-12-256', '小米14 Ultra 黑色 12+256GB', '{"颜色": "黑色", "内存": "12+256GB"}', 6499.00, 6999.00, 5500.00, 200, 20, '/uploads/xiaomi14_black.jpg', 1, NOW(), NOW()),
(5, 2, 'SKU-XM14-16-512', '小米14 Ultra 白色 16+512GB', '{"颜色": "白色", "内存": "16+512GB"}', 6999.00, 7499.00, 5900.00, 150, 15, '/uploads/xiaomi14_white.jpg', 1, NOW(), NOW()),
(6, 3, 'SKU-HW60-BLK-256', '华为Mate 60 Pro 黑色 256GB', '{"颜色": "黑色", "内存": "256GB"}', 6999.00, 7999.00, 5800.00, 60, 10, '/uploads/huawei60_black.jpg', 1, NOW(), NOW()),
(7, 4, 'SKU-MBP14-SPC-18-512', 'MacBook Pro 14英寸 深空黑 18+512GB', '{"颜色": "深空黑", "配置": "18+512GB"}', 16999.00, 17999.00, 14500.00, 40, 5, '/uploads/macbook14_spaceblack.jpg', 1, NOW(), NOW()),
(8, 4, 'SKU-MBP14-SLV-18-512', 'MacBook Pro 14英寸 银色 18+512GB', '{"颜色": "银色", "配置": "18+512GB"}', 16999.00, 17999.00, 14500.00, 35, 5, '/uploads/macbook14_silver.jpg', 1, NOW(), NOW()),
(9, 5, 'SKU-TPX1-BLK-16-512', 'ThinkPad X1 Carbon 黑色 16+512GB', '{"颜色": "黑色", "配置": "16+512GB"}', 12999.00, 13999.00, 11000.00, 25, 5, '/uploads/thinkpad_black.jpg', 1, NOW(), NOW()),
(10, 6, 'SKU-APP2-WHT', 'AirPods Pro 2 白色', '{"颜色": "白色"}', 1899.00, 1999.00, 1500.00, 300, 30, '/uploads/airpods_white.jpg', 1, NOW(), NOW());

-- ----------------------------
-- 5. 订单表
-- ----------------------------
INSERT INTO `orders` (`id`, `orderNo`, `userId`, `orderStatus`, `totalAmount`, `discountAmount`, `freightAmount`, `finalAmount`, `receiverName`, `receiverPhone`, `receiverAddress`, `logisticsCompany`, `logisticsNo`, `shipTime`, `receiveTime`, `remark`, `created_at`, `updated_at`) VALUES
(1, 'ORD202403010001', 2, 2, 11898.00, 500.00, 0.00, 11398.00, '张三', '13800138001', '北京市朝阳区建国路88号', '顺丰快递', 'SF1234567890', '2024-03-02 10:00:00', '2024-03-04 15:30:00', '请轻拿轻放', NOW(), NOW()),
(2, 'ORD202403020001', 2, 1, 6999.00, 0.00, 10.00, 7009.00, '张三', '13800138001', '北京市朝阳区建国路88号', '中通快递', 'ZTO9876543210', '2024-03-03 14:00:00', NULL, '', NOW(), NOW()),
(3, 'ORD202403030001', 3, 0, 1899.00, 100.00, 0.00, 1799.00, '李四', '13900139002', '上海市浦东新区世纪大道100号', NULL, NULL, NULL, NULL, '生日礼物', NOW(), NOW()),
(4, 'ORD202403040001', 4, 2, 33998.00, 1000.00, 0.00, 32998.00, '王五', '13700137003', '广州市天河区天河路123号', '顺丰快递', 'SF2468013579', '2024-03-05 09:00:00', '2024-03-07 11:20:00', '', NOW(), NOW()),
(5, 'ORD202403050001', 3, 3, 9999.00, 0.00, 10.00, 10009.00, '李四', '13900139002', '上海市浦东新区世纪大道100号', NULL, NULL, NULL, NULL, '订单取消', NOW(), NOW());

-- ----------------------------
-- 6. 订单商品明细表
-- ----------------------------
INSERT INTO `order_items` (`id`, `orderId`, `productId`, `skuId`, `productName`, `skuName`, `productImage`, `price`, `quantity`, `totalAmount`, `created_at`) VALUES
(1, 1, 1, 1, 'iPhone 15 Pro Max 256GB', 'iPhone 15 Pro Max 黑色 256GB', '/uploads/iphone15_black.jpg', 9999.00, 1, 9999.00, NOW()),
(2, 1, 6, 10, 'AirPods Pro 2', 'AirPods Pro 2 白色', '/uploads/airpods_white.jpg', 1899.00, 1, 1899.00, NOW()),
(3, 2, 2, 5, '小米14 Ultra', '小米14 Ultra 白色 16+512GB', '/uploads/xiaomi14_white.jpg', 6999.00, 1, 6999.00, NOW()),
(4, 3, 6, 10, 'AirPods Pro 2', 'AirPods Pro 2 白色', '/uploads/airpods_white.jpg', 1899.00, 1, 1899.00, NOW()),
(5, 4, 1, 3, 'iPhone 15 Pro Max 256GB', 'iPhone 15 Pro Max 黑色 512GB', '/uploads/iphone15_black.jpg', 11999.00, 1, 11999.00, NOW()),
(6, 4, 4, 7, 'MacBook Pro 14英寸', 'MacBook Pro 14英寸 深空黑 18+512GB', '/uploads/macbook14_spaceblack.jpg', 16999.00, 1, 16999.00, NOW()),
(7, 5, 1, 1, 'iPhone 15 Pro Max 256GB', 'iPhone 15 Pro Max 黑色 256GB', '/uploads/iphone15_black.jpg', 9999.00, 1, 9999.00, NOW());

-- ----------------------------
-- 7. 订单操作日志表
-- ----------------------------
INSERT INTO `order_logs` (`id`, `orderId`, `actionType`, `actionDesc`, `operatorId`, `operatorName`, `created_at`) VALUES
(1, 1, 'create', '订单创建', 2, '张三', NOW()),
(2, 1, 'pay', '订单支付', 2, '张三', NOW()),
(3, 1, 'ship', '订单发货', 1, '管理员', NOW()),
(4, 1, 'receive', '确认收货', 2, '张三', NOW()),
(5, 2, 'create', '订单创建', 2, '张三', NOW()),
(6, 2, 'pay', '订单支付', 2, '张三', NOW()),
(7, 2, 'ship', '订单发货', 1, '管理员', NOW()),
(8, 3, 'create', '订单创建', 3, '李四', NOW()),
(9, 3, 'pay', '订单支付', 3, '李四', NOW()),
(10, 4, 'create', '订单创建', 4, '王五', NOW()),
(11, 4, 'pay', '订单支付', 4, '王五', NOW()),
(12, 4, 'ship', '订单发货', 1, '管理员', NOW()),
(13, 4, 'receive', '确认收货', 4, '王五', NOW()),
(14, 5, 'create', '订单创建', 3, '李四', NOW()),
(15, 5, 'pay', '订单支付', 3, '李四', NOW()),
(16, 5, 'cancel', '订单取消', 3, '李四', NOW());

-- ----------------------------
-- 8. 售后订单表
-- ----------------------------
INSERT INTO `after_sales` (`id`, `afterSaleNo`, `orderId`, `orderItemId`, `userId`, `type`, `status`, `reason`, `description`, `images`, `auditRemark`, `created_at`, `updated_at`) VALUES
(1, 'AS202403010001', 1, 2, 2, 1, 3, '商品损坏', '收到商品时外包装破损，耳机盒有划痕', '["/uploads/aftersale_1.jpg"]', '已退款', NOW(), NOW()),
(2, 'AS202403020001', 4, 6, 4, 2, 1, '想要换内存', '512GB不够用，想换成1TB版本', NULL, '审核通过，请寄回商品', NOW(), NOW());

-- ----------------------------
-- 9. 收支记录表
-- ----------------------------
INSERT INTO `financial_records` (`id`, `recordNo`, `type`, `category`, `amount`, `relatedOrderNo`, `remark`, `created_at`) VALUES
(1, 'FIN202403010001', 1, '商品销售', 11398.00, 'ORD202403010001', 'iPhone 15 Pro Max + AirPods Pro 2', NOW()),
(2, 'FIN202403020001', 1, '商品销售', 7009.00, 'ORD202403020001', '小米14 Ultra', NOW()),
(3, 'FIN202403030001', 1, '商品销售', 1799.00, 'ORD202403030001', 'AirPods Pro 2', NOW()),
(4, 'FIN202403040001', 1, '商品销售', 32998.00, 'ORD202403040001', 'iPhone 15 Pro Max + MacBook Pro', NOW()),
(5, 'FIN202403050001', 2, '售后退款', 1899.00, 'ORD202403010001', 'AirPods Pro 2 退款', NOW());

-- ----------------------------
-- 10. 系统配置表
-- ----------------------------
INSERT INTO `system_configs` (`id`, `configKey`, `configValue`, `description`, `created_at`, `updated_at`) VALUES
(1, 'site_name', '智谷电商平台', '网站名称', NOW(), NOW()),
(2, 'site_logo', '/uploads/logo.png', '网站Logo', NOW(), NOW()),
(3, 'contact_phone', '400-888-8888', '联系电话', NOW(), NOW()),
(4, 'freight_template', '{"first": 10, "firstWeight": 1, "continue": 5, "continueWeight": 1}', '运费模板配置', NOW(), NOW()),
(5, 'order_timeout', '30', '订单超时时间（分钟）', NOW(), NOW());

-- ----------------------------
-- 11. 数据字典表
-- ----------------------------
INSERT INTO `dictionaries` (`id`, `dictType`, `dictCode`, `dictName`, `dictValue`, `sortOrder`, `status`, `created_at`, `updated_at`) VALUES
(1, 'order_status', '0', '待发货', '0', 1, 1, NOW(), NOW()),
(2, 'order_status', '1', '待收货', '1', 2, 1, NOW(), NOW()),
(3, 'order_status', '2', '已完成', '2', 3, 1, NOW(), NOW()),
(4, 'order_status', '3', '已取消', '3', 4, 1, NOW(), NOW()),
(5, 'aftersale_type', '1', '退货', '1', 1, 1, NOW(), NOW()),
(6, 'aftersale_type', '2', '换货', '2', 2, 1, NOW(), NOW()),
(7, 'aftersale_status', '0', '待审核', '0', 1, 1, NOW(), NOW()),
(8, 'aftersale_status', '1', '审核通过', '1', 2, 1, NOW(), NOW()),
(9, 'aftersale_status', '2', '审核拒绝', '2', 3, 1, NOW(), NOW()),
(10, 'aftersale_status', '3', '已完成', '3', 4, 1, NOW(), NOW()),
(11, 'product_status', '0', '下架', '0', 1, 1, NOW(), NOW()),
(12, 'product_status', '1', '上架', '1', 2, 1, NOW(), NOW()),
(13, 'financial_type', '1', '收入', '1', 1, 1, NOW(), NOW()),
(14, 'financial_type', '2', '支出', '2', 2, 1, NOW(), NOW());
