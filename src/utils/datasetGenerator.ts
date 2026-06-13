export interface DatasetParams {
  seed: number;
  nUsers: number;
  nOrders: number;
  nGoods: number;
}

export const generateAllDatasets = (params: DatasetParams): Record<string, string> => {
  const { seed, nUsers, nOrders, nGoods } = params;
  
  // Set random seed (simple deterministic randomization)
  let currentSeed = seed;
  const random = () => {
    currentSeed = (currentSeed * 9301 + 49297) % 233280;
    return currentSeed / 233280;
  };
  
  const randInt = (min: number, max: number) => Math.floor(random() * (max - min + 1)) + min;
  const randFloat = (min: number, max: number) => random() * (max - min) + min;
  const randChoice = <T>(arr: T[]) => arr[Math.floor(random() * arr.length)];
  const randNormal = (mean: number, std: number) => {
    let u = 0, v = 0;
    while (u === 0) u = random();
    while (v === 0) v = random();
    return mean + std * Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  };
  const randLogNormal = (mean: number, sigma: number) => Math.exp(mean + sigma * randNormal(0, 1));

  const datasets: Record<string, string> = {};
  
  // 1. User behavior data
  const userIds = Array.from({ length: nUsers }, (_, i) => `U${String(i + 1).padStart(4, '0')}`);
  
  const userData: string[] = ['用户ID,消费金额,消费频次,最近消费天数,性别,地区,注册时间,浏览时长'];
  
  for (let i = 0; i < nUsers; i++) {
    const userId = userIds[i];
    const consumptionAmount = Math.round(randLogNormal(5, 1.2) * 100) / 100;
    const consumptionFrequency = Math.floor(random() * 20) + 1;
    const recencyDays = randInt(1, 365);
    const gender = random() < 0.48 ? '男' : random() < 0.95 ? '女' : '';
    const regions = ['北京', '上海', '广州', '深圳', '杭州', '成都', '武汉', ''];
    const regionProbs = [0.15, 0.15, 0.12, 0.12, 0.1, 0.1, 0.1, 0.16];
    let region = '';
    let r = random();
    let cumProb = 0;
    for (let j = 0; j < regions.length; j++) {
      cumProb += regionProbs[j];
      if (r < cumProb) {
        region = regions[j];
        break;
      }
    }
    const regDate = new Date(2023, 0, 1);
    regDate.setDate(regDate.getDate() + Math.floor(random() * 835));
    const regTime = regDate.toISOString().split('T')[0];
    const browseTime = Math.round(random() * 100 * 10) / 10;
    
    userData.push(`${userId},${consumptionAmount},${consumptionFrequency},${recencyDays},${gender},${region},${regTime},${browseTime}`);
  }
  
  // Add missing values, outliers, duplicates
  const modifiedUserData = [...userData];
  const dataRows = modifiedUserData.slice(1);
  
  for (let i = 0; i < 30; i++) {
    const idx = randInt(0, dataRows.length - 1);
    const parts = dataRows[idx].split(',');
    parts[1] = '';
    dataRows[idx] = parts.join(',');
  }
  
  for (let i = 0; i < 20; i++) {
    const idx = randInt(0, dataRows.length - 1);
    const parts = dataRows[idx].split(',');
    parts[2] = '';
    dataRows[idx] = parts.join(',');
  }
  
  for (let i = 0; i < 15; i++) {
    const idx = randInt(0, dataRows.length - 1);
    const parts = dataRows[idx].split(',');
    parts[6] = '';
    dataRows[idx] = parts.join(',');
  }
  
  for (let i = 0; i < 10; i++) {
    const idx = randInt(0, dataRows.length - 1);
    const parts = dataRows[idx].split(',');
    parts[1] = String(randInt(10000, 50000));
    dataRows[idx] = parts.join(',');
  }
  
  for (let i = 0; i < 8; i++) {
    const idx = randInt(0, dataRows.length - 1);
    const parts = dataRows[idx].split(',');
    parts[7] = String(Math.round(randFloat(100, 500) * 10) / 10);
    dataRows[idx] = parts.join(',');
  }
  
  for (let i = 0; i < 5; i++) {
    const idx = randInt(0, dataRows.length - 1);
    dataRows.push(dataRows[idx]);
  }
  
  modifiedUserData.splice(1, modifiedUserData.length - 1, ...dataRows);
  datasets['user_behavior'] = modifiedUserData.join('\n');

  // 2. Cart data
  const orderIds = Array.from({ length: nOrders }, (_, i) => `ORD${String(i + 1).padStart(6, '0')}`);
  const products = [
    '手机', '耳机', '充电器', '手机壳', '钢化膜',
    '笔记本电脑', '鼠标', '键盘', '电脑包', '散热器',
    '牛奶', '面包', '鸡蛋', '黄油', '奶酪',
    '洗发水', '护发素', '沐浴露', '牙膏', '牙刷',
    'T恤', '牛仔裤', '运动鞋', '袜子', '帽子'
  ];
  const phoneAccessories = ['手机', '耳机', '充电器', '手机壳', '钢化膜'];
  const groceries = ['牛奶', '面包', '鸡蛋', '黄油'];
  
  const cartData: string[] = ['订单ID,商品名称'];
  for (let i = 0; i < nOrders; i++) {
    const orderId = orderIds[i];
    let items: string[];
    
    if (random() < 0.3) {
      const pool = random() < 0.5 ? phoneAccessories : groceries;
      const numItems = randInt(2, 4);
      const shuffled = [...pool].sort(() => random() - 0.5);
      items = shuffled.slice(0, numItems);
    } else {
      const numItems = randInt(1, 5);
      const shuffled = [...products].sort(() => random() - 0.5);
      items = shuffled.slice(0, numItems);
    }
    
    for (const item of items) {
      cartData.push(`${orderId},${item}`);
    }
  }
  datasets['cart_data'] = cartData.join('\n');

  // 3. Goods data
  const goodsIds = Array.from({ length: nGoods }, (_, i) => `G${String(i + 1).padStart(4, '0')}`);
  const goodsData: string[] = ['商品ID,销量,客单价,好评率,库存'];
  for (let i = 0; i < nGoods; i++) {
    const goodsId = goodsIds[i];
    const salesVolume = randInt(10, 500);
    const unitPrice = Math.round(randLogNormal(4, 1) * 100) / 100;
    const positiveRate = Math.round(randFloat(0.7, 0.99) * 100) / 100;
    const inventory = randInt(10, 1000);
    
    goodsData.push(`${goodsId},${salesVolume},${unitPrice},${positiveRate},${inventory}`);
  }
  
  const modifiedGoodsData = [...goodsData];
  const goodsRows = modifiedGoodsData.slice(1);
  for (let i = 0; i < 5; i++) {
    const idx = randInt(0, goodsRows.length - 1);
    const parts = goodsRows[idx].split(',');
    parts[1] = String(randInt(1000, 5000));
    goodsRows[idx] = parts.join(',');
  }
  for (let i = 0; i < 3; i++) {
    const idx = randInt(0, goodsRows.length - 1);
    const parts = goodsRows[idx].split(',');
    parts[3] = '0.999';
    goodsRows[idx] = parts.join(',');
  }
  modifiedGoodsData.splice(1, modifiedGoodsData.length - 1, ...goodsRows);
  datasets['goods_data'] = modifiedGoodsData.join('\n');

  // 4. User RFM data
  const rfmData: string[] = ['用户ID,最近消费天数,消费频次,消费金额'];
  for (let i = 1; i < modifiedUserData.length; i++) {
    const parts = modifiedUserData[i].split(',');
    if (parts[1] && parts[2] && parts[3]) {
      rfmData.push(`${parts[0]},${parts[3]},${parts[2]},${parts[1]}`);
    }
  }
  datasets['user_rfm'] = rfmData.join('\n');

  // 5. Sales data
  const startDate = new Date(2024, 0, 1);
  const endDate = new Date(2024, 11, 31);
  const salesData: string[] = ['日期,销量,广告费,活动次数,客单价,竞品价格'];
  const date = new Date(startDate);
  while (date <= endDate) {
    const dateStr = date.toISOString().split('T')[0];
    const advertising = Math.round(randFloat(100, 1000) * 100) / 100;
    const activities = randInt(0, 5);
    const unitPrice = Math.round(randFloat(50, 150) * 100) / 100;
    const competitorPrice = Math.round(randFloat(40, 160) * 100) / 100;
    let sales = Math.round(
      100 +
      0.5 * advertising +
      20 * activities -
      0.8 * unitPrice +
      0.3 * competitorPrice +
      randNormal(0, 50)
    );
    sales = Math.max(0, sales);
    
    salesData.push(`${dateStr},${sales},${advertising},${activities},${unitPrice},${competitorPrice}`);
    date.setDate(date.getDate() + 1);
  }
  datasets['sales_data'] = salesData.join('\n');

  // 6. Time series sales
  const tsStartDate = new Date(2023, 0, 1);
  const tsEndDate = new Date(2024, 11, 31);
  const tsData: string[] = ['日期,销量'];
  let dayIndex = 0;
  const tsDate = new Date(tsStartDate);
  const totalDays = Math.ceil((tsEndDate.getTime() - tsStartDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  
  while (tsDate <= tsEndDate) {
    const dateStr = tsDate.toISOString().split('T')[0];
    const trend = 200 + (300 / totalDays) * dayIndex;
    const seasonal = 100 * Math.sin(2 * Math.PI * (dayIndex / 365)) + 50 * Math.sin(2 * Math.PI * (dayIndex / 30));
    let holiday = 0;
    const month = tsDate.getMonth() + 1;
    const day = tsDate.getDate();
    if (month === 6 && day >= 18 && day <= 20) holiday = 200;
    if (month === 11 && day >= 10 && day <= 12) holiday = 300;
    const noise = randNormal(0, 30);
    
    let tsSales = Math.round(trend + seasonal + holiday + noise);
    tsSales = Math.max(0, tsSales);
    
    tsData.push(`${dateStr},${tsSales}`);
    tsDate.setDate(tsDate.getDate() + 1);
    dayIndex++;
  }
  datasets['time_series_sales'] = tsData.join('\n');

  // 7. Order data
  const nOrdersOrder = 5000;
  const orderIdsOrder = Array.from({ length: nOrdersOrder }, (_, i) => `ORD${String(i + 1).padStart(6, '0')}`);
  const orderData: string[] = ['订单ID,用户ID,订单金额,下单时间,支付状态,收货地址,下单频次,支付时长'];
  const userOrderCount: Record<string, number> = {};
  
  for (let i = 0; i < nOrdersOrder; i++) {
    const orderId = orderIdsOrder[i];
    const userId = randChoice(userIds);
    userOrderCount[userId] = (userOrderCount[userId] || 0) + 1;
  }
  
  for (let i = 0; i < nOrdersOrder; i++) {
    const orderId = orderIdsOrder[i];
    const userId = randChoice(userIds);
    const orderAmount = Math.round(randLogNormal(4, 1) * 100) / 100;
    const orderDate = new Date(2024, 0, 1);
    orderDate.setDate(orderDate.getDate() + Math.floor(random() * 365));
    const orderTime = orderDate.toISOString().split('T')[0];
    const paymentStatus = random() < 0.8 ? '已支付' : random() < 0.95 ? '未支付' : '已取消';
    const addresses = ['北京市朝阳区', '上海市浦东新区', '广州市天河区', '深圳市南山区', '杭州市西湖区'];
    const address = randChoice(addresses);
    const orderFrequency = userOrderCount[userId] || 1;
    let paymentTime = '';
    if (paymentStatus === '已支付') {
      paymentTime = String(Math.round(random() * 10 * 10) / 10);
    }
    
    orderData.push(`${orderId},${userId},${orderAmount},${orderTime},${paymentStatus},${address},${orderFrequency},${paymentTime}`);
  }
  
  const modifiedOrderData = [...orderData];
  const orderRows = modifiedOrderData.slice(1);
  for (let i = 0; i < 20; i++) {
    const idx = randInt(0, orderRows.length - 1);
    const parts = orderRows[idx].split(',');
    parts[2] = String(Math.round(randFloat(10000, 100000) * 100) / 100);
    orderRows[idx] = parts.join(',');
  }
  for (let i = 0; i < 15; i++) {
    const idx = randInt(0, orderRows.length - 1);
    const parts = orderRows[idx].split(',');
    parts[6] = String(randInt(50, 200));
    orderRows[idx] = parts.join(',');
  }
  modifiedOrderData.splice(1, modifiedOrderData.length - 1, ...orderRows);
  datasets['order_data'] = modifiedOrderData.join('\n');

  return datasets;
};
