## 1. App 组件（主组件）

- 状态管理：

  friendInfo: 朋友列表数据
  showAddFriend: 控制是否显示添加朋友表单
  selectedFriend: 当前选中的朋友

- 关键功能：

  handleSelection: 智能切换选中状态（点击已选中的朋友会取消选择）
  handleSplitBill: 更新朋友的欠款余额，正值表示朋友欠你钱，负值表示你欠朋友钱

## 2. FriendsList & Friend 组件

FriendsList: 渲染朋友列表的容器
Friend: 单个朋友的展示组件

并根据 balance 值显示不同的欠款状态：

balance > 0: 朋友欠你钱（绿色）
balance < 0: 你欠朋友钱（红色）
balance = 0: 两人扯平（普通）

动态按钮文字：选中时显示"Close"，未选中时显示"Select"

## 3. FormAddFriend 组件

- 添加新朋友的表单组件：

  使用 crypto.randomUUID()生成唯一 ID
  自动生成头像 URL（基于 ID）
  表单验证：只有输入姓名才能提交
  提交后自动清空表单

## 4. FormSplitBill 组件

账单分摊的核心组件：
智能计算：

自动计算朋友应付金额：friendBill = bill - myBill
输入验证：防止个人支出超过总账单
根据付款人计算最终结果：

你付款：朋友欠你 friendBill
朋友付款：你欠朋友 myBill
