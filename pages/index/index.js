Page({
  onLoad(query) {
    // 页面加载
    console.info(`Page onLoad with query: ${JSON.stringify(query)}`);
  },
  onReady() {
    // 页面加载完成
  },
  onShow() {
    // 页面显示
  },
  onHide() {
    // 页面隐藏
  },
  onUnload() {
    // 页面被关闭
  },
  onTitleClick() {
    // 标题被点击
  },
  onPullDownRefresh() {
    // 页面被下拉
  },
  onReachBottom() {
    // 页面被拉到底部
  },
  onShareAppMessage() {
    // 返回自定义分享信息
    return {
      title: 'My App',
      desc: 'My App description',
      path: 'pages/index/index',
    };
  },
  handleConnect() {
    // 示例：调用蓝牙 API
    if (my.canIUse('getBluetoothPairs')) {
      my.getBluetoothPairs({
        success: (res) => {
          console.log('已配对设备列表:', res);
        },
        fail: (err) => {
          console.error('获取失败:', err);
        }
      });
    } else {
      my.alert({ title: '当前客户端不支持该功能' });
    }
  }
});
