# 电商ERP系统 - 后端接口文档

## 一、文档说明

### 1.1 基本信息

- **项目名称**：电商ERP系统
- **版本号**：v1.0.0
- **Base URL**：`http://localhost:3000/api`
- **数据格式**：JSON
- **认证方式**：JWT Token

### 1.2 通用说明

- 除登录接口外，所有接口均需要在请求头中携带 `Authorization` 字段，值为登录成功返回的 `token`
- 所有请求均为 **POST** 方法，参数通过请求体（body）传递
- 所有响应均包含 `code`、`msg` 字段，`code: 200` 表示成功

### 1.3 通用响应格式

```json
{
  "code": 200,
  "msg": "请求成功",
  "data": {},      // 仅在需要返回数据时存在
  "rows": [],      // 列表数据
  "total": 0,      // 总记录数
  "page": 1,       // 当前页码
  "pageSize": 10   // 每页条数
}
```

### 1.4 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 请求成功 |
| 400 | 请求参数错误 |
| 401 | 未授权访问 / token无效 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

---

## 二、认证模块

### 2.1 用户登录

**接口名称**：用户登录
**请求路径**：`/api/login`
**请求方法**：POST
**是否需要认证**：否

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| username | string | 是 | - | 用户名 |
| password | string | 是 | - | 密码 |

#### 请求示例

```json
{
  "username": "admin",
  "password": "123456"
}
```

#### 响应示例

**成功响应**：
```json
{
  "code": 200,
  "msg": "登录成功",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**失败响应**：
```json
{
  "code": 400,
  "msg": "登录失败"
}
```

#### 注意事项

- Token 有效期为 1 小时
- 请在后续请求的请求头中添加 `Authorization: <token>`

---

## 三、商品分类管理模块

### 3.1 分类列表

**接口名称**：商品分类列表
**请求路径**：`/api/categories/list`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| parentId | number | 否 | - | 父级分类ID |
| status | number | 否 | - | 状态：0-禁用，1-启用 |

#### 请求示例

```json
{
  "parentId": 0,
  "status": 1
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "请求成功",
  "rows": [
    {
      "id": 1,
      "parentId": 0,
      "categoryName": "服装",
      "level": 1,
      "icon": "",
      "image": "",
      "sortOrder": 0,
      "status": 1,
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 1
}
```

---

### 3.2 分类详情

**接口名称**：商品分类详情
**请求路径**：`/api/categories/detail`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | 分类ID |

#### 请求示例

```json
{
  "id": 1
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "请求成功",
  "data": {
    "id": 1,
    "parentId": 0,
    "categoryName": "服装",
    "level": 1,
    "icon": "",
    "image": "",
    "sortOrder": 0,
    "status": 1,
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

**失败响应**：
```json
{
  "code": 404,
  "msg": "分类不存在"
}
```

---

### 3.3 新增分类

**接口名称**：新增商品分类
**请求路径**：`/api/categories/add`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| parentId | number | 否 | 0 | 父级分类ID |
| categoryName | string | 是 | - | 分类名称 |
| level | number | 否 | 1 | 层级 |
| icon | string | 否 | - | 图标 |
| image | string | 否 | - | 分类图片 |
| sortOrder | number | 否 | 0 | 排序 |
| status | number | 否 | 1 | 状态：0-禁用，1-启用 |

#### 请求示例

```json
{
  "categoryName": "男装",
  "parentId": 1,
  "level": 2,
  "sortOrder": 1,
  "status": 1
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "分类创建成功",
  "data": {
    "id": 2,
    "parentId": 1,
    "categoryName": "男装",
    "level": 2,
    "sortOrder": 1,
    "status": 1,
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### 3.4 修改分类

**接口名称**：修改商品分类
**请求路径**：`/api/categories/update`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | 分类ID |
| categoryName | string | 否 | - | 分类名称 |
| parentId | number | 否 | - | 父级分类ID |
| level | number | 否 | - | 层级 |
| icon | string | 否 | - | 图标 |
| image | string | 否 | - | 分类图片 |
| sortOrder | number | 否 | - | 排序 |
| status | number | 否 | - | 状态 |

#### 请求示例

```json
{
  "id": 2,
  "categoryName": "男装（新版）",
  "sortOrder": 2
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "分类修改成功"
}
```

---

### 3.5 删除分类

**接口名称**：删除商品分类
**请求路径**：`/api/categories/delete`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | 分类ID |

#### 请求示例

```json
{
  "id": 2
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "分类删除成功"
}
```

---

## 四、商品管理模块

### 4.1 商品列表

**接口名称**：商品列表
**请求路径**：`/api/products/list`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| page | number | 否 | 1 | 页码 |
| pageSize | number | 否 | 10 | 每页条数 |
| categoryId | number | 否 | - | 分类ID |
| status | number | 否 | - | 状态：0-下架，1-上架 |
| keyword | string | 否 | - | 关键词（搜索商品名称或编码） |

#### 请求示例

```json
{
  "page": 1,
  "pageSize": 10,
  "categoryId": 1,
  "status": 1,
  "keyword": "T恤"
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "请求成功",
  "rows": [
    {
      "id": 1,
      "productCode": "P001",
      "productName": "纯棉T恤",
      "categoryId": 1,
      "brand": "品牌A",
      "mainImage": "",
      "images": [],
      "description": "",
      "status": 1,
      "isHot": 1,
      "isNew": 0,
      "isRecommend": 1,
      "sortOrder": 0,
      "viewCount": 100,
      "salesCount": 50,
      "created_at": "2024-01-01T00:00:00.000Z",
      "updated_at": "2024-01-01T00:00:00.000Z",
      "category": {
        "id": 1,
        "categoryName": "服装"
      }
    }
  ],
  "total": 1,
  "page": 1,
  "pageSize": 10
}
```

---

### 4.2 商品详情

**接口名称**：商品详情
**请求路径**：`/api/products/detail`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | 商品ID |

#### 请求示例

```json
{
  "id": 1
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "请求成功",
  "data": {
    "id": 1,
    "productCode": "P001",
    "productName": "纯棉T恤",
    "categoryId": 1,
    "brand": "品牌A",
    "mainImage": "",
    "images": [],
    "description": "商品详情描述",
    "status": 1,
    "isHot": 1,
    "isNew": 0,
    "isRecommend": 1,
    "sortOrder": 0,
    "viewCount": 100,
    "salesCount": 50,
    "created_at": "2024-01-01T00:00:00.000Z",
    "updated_at": "2024-01-01T00:00:00.000Z",
    "category": {
      "id": 1,
      "categoryName": "服装"
    },
    "skus": [
      {
        "id": 1,
        "productId": 1,
        "skuCode": "SKU001",
        "skuName": "红色/S",
        "specifications": {"颜色": "红色", "尺码": "S"},
        "price": 99.00,
        "originalPrice": 129.00,
        "costPrice": 50.00,
        "stock": 100,
        "stockWarning": 10,
        "image": "",
        "status": 1
      }
    ]
  }
}
```

**失败响应**：
```json
{
  "code": 404,
  "msg": "商品不存在"
}
```

---

### 4.3 新增商品

**接口名称**：新增商品
**请求路径**：`/api/products/add`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| productCode | string | 是 | - | 商品编码 |
| productName | string | 是 | - | 商品名称 |
| categoryId | number | 是 | - | 分类ID |
| brand | string | 否 | - | 品牌 |
| mainImage | string | 否 | - | 主图 |
| images | array | 否 | - | 图片列表 |
| description | string | 否 | - | 商品详情 |
| status | number | 否 | 0 | 状态：0-下架，1-上架 |
| isHot | number | 否 | 0 | 是否热销：0-否，1-是 |
| isNew | number | 否 | 0 | 是否新品：0-否，1-是 |
| isRecommend | number | 否 | 0 | 是否推荐：0-否，1-是 |
| sortOrder | number | 否 | 0 | 排序 |

#### 请求示例

```json
{
  "productCode": "P002",
  "productName": "休闲裤",
  "categoryId": 1,
  "brand": "品牌B",
  "status": 1,
  "isNew": 1
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "商品创建成功",
  "data": {
    "id": 2,
    "productCode": "P002",
    "productName": "休闲裤",
    "categoryId": 1,
    "status": 1,
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### 4.4 修改商品

**接口名称**：修改商品
**请求路径**：`/api/products/update`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | 商品ID |
| productName | string | 否 | - | 商品名称 |
| categoryId | number | 否 | - | 分类ID |
| brand | string | 否 | - | 品牌 |
| mainImage | string | 否 | - | 主图 |
| images | array | 否 | - | 图片列表 |
| description | string | 否 | - | 商品详情 |
| status | number | 否 | - | 状态 |
| isHot | number | 否 | - | 是否热销 |
| isNew | number | 否 | - | 是否新品 |
| isRecommend | number | 否 | - | 是否推荐 |
| sortOrder | number | 否 | - | 排序 |

#### 请求示例

```json
{
  "id": 2,
  "productName": "休闲裤（新版）",
  "status": 1
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "商品修改成功"
}
```

---

### 4.5 删除商品

**接口名称**：删除商品
**请求路径**：`/api/products/delete`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | 商品ID |

#### 请求示例

```json
{
  "id": 2
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "商品删除成功"
}
```

---

### 4.6 商品SKU列表

**接口名称**：商品SKU列表
**请求路径**：`/api/product-skus/list`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| productId | number | 否 | - | 商品ID |

#### 请求示例

```json
{
  "productId": 1
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "请求成功",
  "rows": [
    {
      "id": 1,
      "productId": 1,
      "skuCode": "SKU001",
      "skuName": "红色/S",
      "specifications": {"颜色": "红色", "尺码": "S"},
      "price": 99.00,
      "originalPrice": 129.00,
      "costPrice": 50.00,
      "stock": 100,
      "stockWarning": 10,
      "image": "",
      "status": 1,
      "product": {
        "id": 1,
        "productName": "纯棉T恤"
      }
    }
  ]
}
```

---

### 4.7 新增商品SKU

**接口名称**：新增商品SKU
**请求路径**：`/api/product-skus/add`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| productId | number | 是 | - | 商品ID |
| skuCode | string | 是 | - | SKU编码 |
| skuName | string | 是 | - | SKU名称 |
| specifications | object | 是 | - | 规格属性（JSON格式） |
| price | number | 否 | 0.00 | 销售价 |
| originalPrice | number | 否 | 0.00 | 原价 |
| costPrice | number | 否 | 0.00 | 成本价 |
| stock | number | 否 | 0 | 库存 |
| stockWarning | number | 否 | 10 | 库存预警值 |
| image | string | 否 | - | SKU图片 |
| status | number | 否 | 1 | 状态 |

#### 请求示例

```json
{
  "productId": 1,
  "skuCode": "SKU002",
  "skuName": "蓝色/M",
  "specifications": {"颜色": "蓝色", "尺码": "M"},
  "price": 99.00,
  "stock": 50
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "SKU创建成功",
  "data": {
    "id": 2,
    "productId": 1,
    "skuCode": "SKU002",
    "skuName": "蓝色/M",
    "price": 99.00,
    "stock": 50
  }
}
```

---

### 4.8 修改商品SKU

**接口名称**：修改商品SKU
**请求路径**：`/api/product-skus/update`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | SKU ID |
| skuName | string | 否 | - | SKU名称 |
| specifications | object | 否 | - | 规格属性 |
| price | number | 否 | - | 销售价 |
| originalPrice | number | 否 | - | 原价 |
| costPrice | number | 否 | - | 成本价 |
| stock | number | 否 | - | 库存 |
| stockWarning | number | 否 | - | 库存预警值 |
| image | string | 否 | - | SKU图片 |
| status | number | 否 | - | 状态 |

#### 请求示例

```json
{
  "id": 2,
  "stock": 100,
  "price": 89.00
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "SKU修改成功"
}
```

---

### 4.9 删除商品SKU

**接口名称**：删除商品SKU
**请求路径**：`/api/product-skus/delete`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | SKU ID |

#### 请求示例

```json
{
  "id": 2
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "SKU删除成功"
}
```

---

## 五、订单管理模块

### 5.1 订单列表

**接口名称**：订单列表
**请求路径**：`/api/orders/list`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| page | number | 否 | 1 | 页码 |
| pageSize | number | 否 | 10 | 每页条数 |
| orderNo | string | 否 | - | 订单编号 |
| orderStatus | number | 否 | - | 订单状态：0-待发货，1-待收货，2-已完成，3-已取消 |
| userId | number | 否 | - | 用户ID |

#### 请求示例

```json
{
  "page": 1,
  "pageSize": 10,
  "orderStatus": 0
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "请求成功",
  "rows": [
    {
      "id": 1,
      "orderNo": "ORD1234567890",
      "userId": 1,
      "orderStatus": 0,
      "totalAmount": 299.00,
      "discountAmount": 0.00,
      "freightAmount": 10.00,
      "finalAmount": 309.00,
      "receiverName": "张三",
      "receiverPhone": "13800138000",
      "receiverAddress": "北京市朝阳区xxx",
      "logisticsCompany": "",
      "logisticsNo": "",
      "shipTime": null,
      "receiveTime": null,
      "remark": "",
      "created_at": "2024-01-01T00:00:00.000Z",
      "user": {
        "id": 1,
        "username": "user001"
      },
      "items": [
        {
          "id": 1,
          "orderId": 1,
          "productId": 1,
          "skuId": 1,
          "productName": "纯棉T恤",
          "skuName": "红色/S",
          "productImage": "",
          "price": 99.00,
          "quantity": 3,
          "totalAmount": 297.00
        }
      ]
    }
  ],
  "total": 1,
  "page": 1,
  "pageSize": 10
}
```

---

### 5.2 订单详情

**接口名称**：订单详情
**请求路径**：`/api/orders/detail`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | 订单ID |

#### 请求示例

```json
{
  "id": 1
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "请求成功",
  "data": {
    "id": 1,
    "orderNo": "ORD1234567890",
    "userId": 1,
    "orderStatus": 0,
    "totalAmount": 299.00,
    "discountAmount": 0.00,
    "freightAmount": 10.00,
    "finalAmount": 309.00,
    "receiverName": "张三",
    "receiverPhone": "13800138000",
    "receiverAddress": "北京市朝阳区xxx",
    "logisticsCompany": "",
    "logisticsNo": "",
    "shipTime": null,
    "receiveTime": null,
    "remark": "",
    "created_at": "2024-01-01T00:00:00.000Z",
    "user": {
      "id": 1,
      "username": "user001"
    },
    "items": [
      {
        "id": 1,
        "productName": "纯棉T恤",
        "skuName": "红色/S",
        "price": 99.00,
        "quantity": 3,
        "totalAmount": 297.00
      }
    ],
    "logs": [
      {
        "id": 1,
        "orderId": 1,
        "actionType": "create",
        "actionDesc": "订单创建",
        "operatorId": 1,
        "operatorName": "用户",
        "created_at": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

**失败响应**：
```json
{
  "code": 404,
  "msg": "订单不存在"
}
```

---

### 5.3 新增订单

**接口名称**：新增订单
**请求路径**：`/api/orders/add`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| userId | number | 是 | - | 用户ID |
| receiverName | string | 是 | - | 收货人姓名 |
| receiverPhone | string | 是 | - | 收货人电话 |
| receiverAddress | string | 是 | - | 收货地址 |
| totalAmount | number | 是 | - | 商品总金额 |
| discountAmount | number | 否 | 0.00 | 优惠金额 |
| freightAmount | number | 否 | 0.00 | 运费 |
| finalAmount | number | 是 | - | 最终金额 |
| remark | string | 否 | - | 备注 |

#### 请求示例

```json
{
  "userId": 1,
  "receiverName": "张三",
  "receiverPhone": "13800138000",
  "receiverAddress": "北京市朝阳区xxx",
  "totalAmount": 299.00,
  "discountAmount": 0.00,
  "freightAmount": 10.00,
  "finalAmount": 309.00,
  "remark": "请尽快发货"
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "订单创建成功",
  "data": {
    "id": 2,
    "orderNo": "ORD1704067200123",
    "userId": 1,
    "orderStatus": 0,
    "receiverName": "张三",
    "receiverPhone": "13800138000",
    "receiverAddress": "北京市朝阳区xxx",
    "totalAmount": 299.00,
    "discountAmount": 0.00,
    "freightAmount": 10.00,
    "finalAmount": 309.00,
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

#### 注意事项

- 订单编号由系统自动生成，格式为：`ORD` + 时间戳 + 随机数
- 订单状态默认为 0（待发货）

---

### 5.4 订单发货

**接口名称**：订单发货
**请求路径**：`/api/orders/ship`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | 订单ID |
| logisticsCompany | string | 是 | - | 物流公司 |
| logisticsNo | string | 是 | - | 物流单号 |

#### 请求示例

```json
{
  "id": 1,
  "logisticsCompany": "顺丰速运",
  "logisticsNo": "SF123456789"
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "订单发货成功"
}
```

#### 注意事项

- 发货后订单状态变更为 1（待收货）
- 系统会自动记录一条操作日志

---

### 5.5 订单收货

**接口名称**：订单收货
**请求路径**：`/api/orders/receive`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | 订单ID |

#### 请求示例

```json
{
  "id": 1
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "订单收货成功"
}
```

#### 注意事项

- 收货后订单状态变更为 2（已完成）
- 系统会自动记录一条操作日志

---

### 5.6 取消订单

**接口名称**：取消订单
**请求路径**：`/api/orders/cancel`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | 订单ID |

#### 请求示例

```json
{
  "id": 1
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "订单取消成功"
}
```

#### 注意事项

- 取消后订单状态变更为 3（已取消）
- 系统会自动记录一条操作日志

---

### 5.7 售后列表

**接口名称**：售后列表
**请求路径**：`/api/after-sales/list`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| page | number | 否 | 1 | 页码 |
| pageSize | number | 否 | 10 | 每页条数 |
| afterSaleNo | string | 否 | - | 售后单号 |
| status | number | 否 | - | 状态：0-待审核，1-审核通过，2-审核拒绝，3-已完成 |
| userId | number | 否 | - | 用户ID |

#### 请求示例

```json
{
  "page": 1,
  "pageSize": 10,
  "status": 0
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "请求成功",
  "rows": [
    {
      "id": 1,
      "afterSaleNo": "AS1704067200123",
      "orderId": 1,
      "orderItemId": 1,
      "userId": 1,
      "type": 1,
      "status": 0,
      "reason": "商品破损",
      "description": "收到的商品有破损",
      "images": [],
      "auditRemark": "",
      "created_at": "2024-01-01T00:00:00.000Z",
      "order": {
        "id": 1,
        "orderNo": "ORD1234567890"
      }
    }
  ],
  "total": 1,
  "page": 1,
  "pageSize": 10
}
```

---

### 5.8 新增售后

**接口名称**：新增售后
**请求路径**：`/api/after-sales/add`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| orderId | number | 是 | - | 订单ID |
| orderItemId | number | 是 | - | 订单明细ID |
| userId | number | 是 | - | 用户ID |
| type | number | 是 | - | 售后类型：1-退货，2-换货 |
| reason | string | 是 | - | 售后原因 |
| description | string | 否 | - | 问题描述 |
| images | array | 否 | - | 凭证图片 |

#### 请求示例

```json
{
  "orderId": 1,
  "orderItemId": 1,
  "userId": 1,
  "type": 1,
  "reason": "商品破损",
  "description": "收到的商品有破损，请退货",
  "images": []
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "售后申请成功",
  "data": {
    "id": 1,
    "afterSaleNo": "AS1704067200123",
    "orderId": 1,
    "type": 1,
    "status": 0,
    "reason": "商品破损",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### 5.9 审核售后

**接口名称**：审核售后
**请求路径**：`/api/after-sales/audit`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | 售后ID |
| status | number | 是 | - | 审核状态：1-审核通过，2-审核拒绝 |
| auditRemark | string | 否 | - | 审核备注 |

#### 请求示例

```json
{
  "id": 1,
  "status": 1,
  "auditRemark": "审核通过，请寄回商品"
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "售后审核成功"
}
```

---

## 六、财务管理模块

### 6.1 收支记录列表

**接口名称**：收支记录列表
**请求路径**：`/api/financial-records/list`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| page | number | 否 | 1 | 页码 |
| pageSize | number | 否 | 10 | 每页条数 |
| type | number | 否 | - | 类型：1-收入，2-支出 |
| startDate | string | 否 | - | 开始日期（YYYY-MM-DD） |
| endDate | string | 否 | - | 结束日期（YYYY-MM-DD） |

#### 请求示例

```json
{
  "page": 1,
  "pageSize": 10,
  "type": 1,
  "startDate": "2024-01-01",
  "endDate": "2024-01-31"
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "请求成功",
  "rows": [
    {
      "id": 1,
      "recordNo": "FR1704067200123",
      "type": 1,
      "category": "商品销售收入",
      "amount": 1000.00,
      "relatedOrderNo": "ORD1234567890",
      "remark": "订单收款",
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 1,
  "page": 1,
  "pageSize": 10
}
```

---

### 6.2 新增收支记录

**接口名称**：新增收支记录
**请求路径**：`/api/financial-records/add`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| type | number | 是 | - | 类型：1-收入，2-支出 |
| category | string | 是 | - | 收支类别 |
| amount | number | 是 | - | 金额 |
| relatedOrderNo | string | 否 | - | 关联订单号 |
| remark | string | 否 | - | 备注 |

#### 请求示例

```json
{
  "type": 1,
  "category": "商品销售收入",
  "amount": 500.00,
  "relatedOrderNo": "ORD1234567890",
  "remark": "订单收款"
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "记录创建成功",
  "data": {
    "id": 2,
    "recordNo": "FR1704067200456",
    "type": 1,
    "category": "商品销售收入",
    "amount": 500.00,
    "relatedOrderNo": "ORD1234567890",
    "created_at": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## 七、系统配置模块

### 7.1 系统配置列表

**接口名称**：系统配置列表
**请求路径**：`/api/system-configs/list`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

无

#### 响应示例

```json
{
  "code": 200,
  "msg": "请求成功",
  "rows": [
    {
      "id": 1,
      "configKey": "site_name",
      "configValue": "电商ERP系统",
      "description": "网站名称"
    }
  ]
}
```

---

### 7.2 保存系统配置

**接口名称**：保存系统配置
**请求路径**：`/api/system-configs/save`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| configKey | string | 是 | - | 配置键 |
| configValue | string | 是 | - | 配置值 |
| description | string | 否 | - | 配置说明 |

#### 请求示例

```json
{
  "configKey": "site_name",
  "configValue": "新版电商系统",
  "description": "网站名称"
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "配置创建成功",
  "data": {
    "id": 1,
    "configKey": "site_name",
    "configValue": "新版电商系统",
    "description": "网站名称"
  }
}
```

#### 注意事项

- 如果 `configKey` 已存在，则更新现有配置
- 如果 `configKey` 不存在，则创建新配置

---

## 八、数据字典模块

### 8.1 数据字典列表

**接口名称**：数据字典列表
**请求路径**：`/api/dictionaries/list`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| dictType | string | 否 | - | 字典类型 |

#### 请求示例

```json
{
  "dictType": "order_status"
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "请求成功",
  "rows": [
    {
      "id": 1,
      "dictType": "order_status",
      "dictCode": "pending",
      "dictName": "待发货",
      "dictValue": "0",
      "sortOrder": 1,
      "status": 1
    },
    {
      "id": 2,
      "dictType": "order_status",
      "dictCode": "shipped",
      "dictName": "待收货",
      "dictValue": "1",
      "sortOrder": 2,
      "status": 1
    }
  ]
}
```

---

### 8.2 新增数据字典

**接口名称**：新增数据字典
**请求路径**：`/api/dictionaries/add`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| dictType | string | 是 | - | 字典类型 |
| dictCode | string | 是 | - | 字典编码 |
| dictName | string | 是 | - | 字典名称 |
| dictValue | string | 否 | - | 字典值 |
| sortOrder | number | 否 | 0 | 排序 |
| status | number | 否 | 1 | 状态：0-禁用，1-启用 |

#### 请求示例

```json
{
  "dictType": "order_status",
  "dictCode": "completed",
  "dictName": "已完成",
  "dictValue": "2",
  "sortOrder": 3,
  "status": 1
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "字典创建成功",
  "data": {
    "id": 3,
    "dictType": "order_status",
    "dictCode": "completed",
    "dictName": "已完成",
    "dictValue": "2",
    "sortOrder": 3,
    "status": 1
  }
}
```

---

### 8.3 修改数据字典

**接口名称**：修改数据字典
**请求路径**：`/api/dictionaries/update`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | 字典ID |
| dictType | string | 否 | - | 字典类型 |
| dictCode | string | 否 | - | 字典编码 |
| dictName | string | 否 | - | 字典名称 |
| dictValue | string | 否 | - | 字典值 |
| sortOrder | number | 否 | - | 排序 |
| status | number | 否 | - | 状态 |

#### 请求示例

```json
{
  "id": 3,
  "dictName": "已完成（已收货）",
  "sortOrder": 4
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "字典修改成功"
}
```

---

### 8.4 删除数据字典

**接口名称**：删除数据字典
**请求路径**：`/api/dictionaries/delete`
**请求方法**：POST
**是否需要认证**：是

#### 请求参数

| 参数名 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| id | number | 是 | - | 字典ID |

#### 请求示例

```json
{
  "id": 3
}
```

#### 响应示例

```json
{
  "code": 200,
  "msg": "字典删除成功"
}
```

---

## 九、附录

### 9.1 数据字典类型参考

| dictType | 说明 |
|----------|------|
| order_status | 订单状态 |
| after_sale_type | 售后类型 |
| after_sale_status | 售后状态 |
| financial_category | 收支类别 |

### 9.2 订单状态参考

| 值 | 说明 |
|----|------|
| 0 | 待发货 |
| 1 | 待收货 |
| 2 | 已完成 |
| 3 | 已取消 |

### 9.3 售后类型参考

| 值 | 说明 |
|----|------|
| 1 | 退货 |
| 2 | 换货 |

### 9.4 售后状态参考

| 值 | 说明 |
|----|------|
| 0 | 待审核 |
| 1 | 审核通过 |
| 2 | 审核拒绝 |
| 3 | 已完成 |

### 9.5 收支类型参考

| 值 | 说明 |
|----|------|
| 1 | 收入 |
| 2 | 支出 |

### 9.6 状态值参考

| 值 | 说明 |
|----|------|
| 0 | 禁用/下架 |
| 1 | 启用/上架 |

---

## 十、联系方式

如有问题，请联系开发团队。
